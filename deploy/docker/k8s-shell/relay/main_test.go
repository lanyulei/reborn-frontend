package main

import (
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
)

// 转发把会话令牌带给平台、拼上代理前缀；调用方自带的认证与身份冒充头不外传。
func TestRelay(t *testing.T) {
	var got *http.Request
	up := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		got = r.Clone(r.Context())
		_, _ = io.WriteString(w, "ok")
	}))
	defer up.Close()
	target, _ := url.Parse(up.URL + "/api/v1/k8s/proxy/c1")
	h, err := newRelay(&config{Server: target.String(), Token: "id.secret"}, target)
	if err != nil {
		t.Fatal(err)
	}
	req := httptest.NewRequest(http.MethodGet, "/api/v1/namespaces/a%2Fb/pods?limit=1", nil)
	req.RemoteAddr = "127.0.0.1:50000"
	req.Header.Set("Authorization", "Bearer stolen")
	req.Header.Set("Impersonate-User", "system:admin")
	req.Header.Set("X-Forwarded-For", "10.0.0.1")
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	switch {
	case rec.Code != http.StatusOK || rec.Body.String() != "ok":
		t.Fatalf("unexpected response %d %q", rec.Code, rec.Body.String())
	case got.Header.Get("Authorization") != "Bearer id.secret":
		t.Fatalf("session token not applied: %q", got.Header.Get("Authorization"))
	case got.Header.Get("Impersonate-User") != "" || got.Header.Get("X-Forwarded-For") != "":
		t.Fatalf("caller-supplied identity headers leaked: %v", got.Header)
	case got.URL.EscapedPath() != "/api/v1/k8s/proxy/c1/api/v1/namespaces/a%2Fb/pods" || got.URL.RawQuery != "limit=1":
		t.Fatalf("unexpected upstream URL %s?%s", got.URL.EscapedPath(), got.URL.RawQuery)
	}

	// 非本机的对端一律拒绝。
	req = httptest.NewRequest(http.MethodGet, "/version", nil)
	req.RemoteAddr = "10.1.2.3:50000"
	rec = httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	if rec.Code != http.StatusForbidden {
		t.Fatalf("a non-loopback peer must be refused, got %d", rec.Code)
	}

	// 平台不可达：返回 kubectl 能读懂的 Status，文本里没有令牌。
	up.Close()
	req = httptest.NewRequest(http.MethodGet, "/version", nil)
	req.RemoteAddr = "127.0.0.1:50000"
	rec = httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	if rec.Code != http.StatusServiceUnavailable || !strings.Contains(rec.Body.String(), "cannot reach the platform") || strings.Contains(rec.Body.String(), "id.secret") {
		t.Fatalf("unexpected failure response %d %s", rec.Code, rec.Body.String())
	}
}

func TestLoopbackOnly(t *testing.T) {
	for _, bad := range []string{"0.0.0.0:8001", ":8001", "10.0.0.5:8001", "localhost:8001", "nonsense"} {
		if loopbackOnly(bad) == nil {
			t.Errorf("%q must be refused", bad)
		}
	}
	for _, ok := range []string{"127.0.0.1:8001", "[::1]:8001"} {
		if err := loopbackOnly(ok); err != nil {
			t.Errorf("%q must be accepted: %v", ok, err)
		}
	}
}
