// reborn-kube-relay 集群终端工具容器里的本地转发：容器里的 kubectl 连它（127.0.0.1，明文、不带凭据，
// 与 `kubectl proxy` 的用法相同），它带上会话令牌把请求转给平台的集群代理。
//
// 为什么需要它：kubectl 只对 https 的地址发送凭据。平台访问地址是 http 时，kubeconfig 里写了令牌 kubectl
// 也不会带上，每个请求都是 401。平台访问地址是 https 时用不到它，kubectl 直接访问平台。
//
// 只用标准库。配置文件（JSON，仅属主可读）由平台在会话开始时写入：
//
//	{"server": "http://ops.example.com/api/v1/k8s/proxy/<集群>", "token": "<会话令牌>", "caCert": "<PEM，可空>"}
//
// 用法：
//
//	reborn-kube-relay -config <文件> [-listen 127.0.0.1:8001]   启动转发
//	reborn-kube-relay -check [-listen 127.0.0.1:8001]           转发已在监听则退出码 0（就绪探测）
package main

import (
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"net"
	"net/http"
	"net/http/httputil"
	"net/url"
	"os"
	"strings"
	"time"
)

type config struct {
	Server string `json:"server"`
	Token  string `json:"token"`
	CACert string `json:"caCert"`
}

func main() {
	listen := flag.String("listen", "127.0.0.1:8001", "listen address; loopback only")
	path := flag.String("config", "", "path of the JSON config written by the platform")
	check := flag.Bool("check", false, "exit 0 if a relay is accepting connections on -listen")
	flag.Parse()

	if err := loopbackOnly(*listen); err != nil {
		fatal(err)
	}
	if *check {
		c, err := net.DialTimeout("tcp", *listen, time.Second)
		if err != nil {
			os.Exit(1)
		}
		_ = c.Close()
		return
	}
	cfg, target, err := load(*path)
	if err != nil {
		fatal(err)
	}
	h, err := newRelay(cfg, target)
	if err != nil {
		fatal(err)
	}
	srv := &http.Server{
		Addr:    *listen,
		Handler: h,
		// 只限制请求头：watch、日志跟随、exec 都是长连接，不能给整体读写设时限。
		ReadHeaderTimeout: 15 * time.Second,
		MaxHeaderBytes:    64 << 10,
	}
	fatal(srv.ListenAndServe())
}

func fatal(err error) {
	fmt.Fprintln(os.Stderr, "reborn-kube-relay:", err)
	os.Exit(1)
}

// loopbackOnly 转发不做任何鉴权（鉴权由它带上的令牌在平台侧完成），所以只允许监听回环地址：
// 监听到容器组的 IP 上，集群里任何能访问到这个容器组的东西都能借用这个会话的身份。
func loopbackOnly(addr string) error {
	host, _, err := net.SplitHostPort(addr)
	if err != nil {
		return fmt.Errorf("invalid -listen %q: %w", addr, err)
	}
	if ip := net.ParseIP(host); ip == nil || !ip.IsLoopback() {
		return fmt.Errorf("-listen must be a loopback address, got %q", host)
	}
	return nil
}

func load(path string) (*config, *url.URL, error) {
	if path == "" {
		return nil, nil, errors.New("-config is required")
	}
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, nil, fmt.Errorf("read config: %w", err)
	}
	var cfg config
	if err := json.Unmarshal(raw, &cfg); err != nil {
		return nil, nil, errors.New("config is not valid JSON")
	}
	u, err := url.Parse(cfg.Server)
	switch {
	case err != nil || u.Host == "" || (u.Scheme != "http" && u.Scheme != "https"):
		return nil, nil, errors.New("config: server must be an http or https URL")
	case u.User != nil || u.RawQuery != "" || u.Fragment != "":
		return nil, nil, errors.New("config: server must not carry credentials, a query or a fragment")
	case strings.TrimSpace(cfg.Token) == "" || strings.ContainsAny(cfg.Token, " \r\n\t"):
		return nil, nil, errors.New("config: token is missing or malformed")
	}
	u.Path = strings.TrimRight(u.Path, "/")
	return &cfg, u, nil
}

func newRelay(cfg *config, target *url.URL) (http.Handler, error) {
	tr := &http.Transport{
		// 不经环境变量里的代理：令牌只发给配置里的平台地址。
		Proxy:                 nil,
		DialContext:           (&net.Dialer{Timeout: 10 * time.Second, KeepAlive: 30 * time.Second}).DialContext,
		TLSHandshakeTimeout:   10 * time.Second,
		ResponseHeaderTimeout: 0,
		MaxIdleConnsPerHost:   16,
		IdleConnTimeout:       90 * time.Second,
		TLSClientConfig:       &tls.Config{MinVersion: tls.VersionTLS12},
	}
	if strings.TrimSpace(cfg.CACert) != "" {
		pool, err := x509.SystemCertPool()
		if err != nil || pool == nil {
			pool = x509.NewCertPool()
		}
		if !pool.AppendCertsFromPEM([]byte(cfg.CACert)) {
			return nil, errors.New("config: caCert holds no certificate")
		}
		tr.TLSClientConfig.RootCAs = pool
	}
	bearer := "Bearer " + cfg.Token
	proxy := &httputil.ReverseProxy{
		// Rewrite 而不是 Director：不会自动加 X-Forwarded-*，入站请求里夹带的逐跳头也在它之前就被去掉。
		Rewrite: func(r *httputil.ProxyRequest) {
			r.Out.URL.Scheme = target.Scheme
			r.Out.URL.Host = target.Host
			r.Out.Host = target.Host
			// 平台的集群代理前缀 + kubectl 请求的集群 API 路径。路径是否允许由平台判断，这里不放宽也不解释。
			r.Out.URL.Path = target.Path + r.In.URL.Path
			r.Out.URL.RawPath = ""
			if r.In.URL.RawPath != "" {
				r.Out.URL.RawPath = target.EscapedPath() + r.In.URL.RawPath
			}
			// 凭据一律用会话令牌：容器里的调用方自带的认证头、身份冒充头、转发头都不往外传。
			for name := range r.Out.Header {
				l := strings.ToLower(name)
				if l == "authorization" || l == "cookie" || l == "forwarded" || strings.HasPrefix(l, "impersonate-") || strings.HasPrefix(l, "x-forwarded-") {
					r.Out.Header.Del(name)
				}
			}
			r.Out.Header.Set("Authorization", bearer)
		},
		Transport:     tr,
		FlushInterval: -1, // watch 与日志跟随要逐块送达
		ErrorHandler: func(w http.ResponseWriter, _ *http.Request, err error) {
			// 以集群 API 的 Status 形式返回，kubectl 会把 message 原样打印出来。错误里只有地址，没有令牌。
			msg := fmt.Sprintf("cannot reach the platform at %s://%s: %v", target.Scheme, target.Host, err)
			body, _ := json.Marshal(map[string]any{
				"kind": "Status", "apiVersion": "v1", "status": "Failure",
				"reason": "ServiceUnavailable", "code": http.StatusServiceUnavailable, "message": msg,
			})
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusServiceUnavailable)
			_, _ = w.Write(body)
		},
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// 只接受本机发来的、路径规整的请求。监听地址已经限定在回环上，这里再核一遍对端，防的是配置被改坏。
		host, _, _ := net.SplitHostPort(r.RemoteAddr)
		if ip := net.ParseIP(host); ip == nil || !ip.IsLoopback() || !strings.HasPrefix(r.URL.Path, "/") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		proxy.ServeHTTP(w, r)
	}), nil
}
