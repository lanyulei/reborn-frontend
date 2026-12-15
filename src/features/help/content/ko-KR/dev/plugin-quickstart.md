# 빠른 시작

이 문서는 가장 작은 알림 채널 플러그인을 작성하고, 빌드하고, 서명하고, 플랫폼에 설치해 그것으로 알림을 한 건 보내는 과정을 다룹니다. 리소스 수집기 플러그인의 절차는 완전히 같고 컨트랙트만 다릅니다. [리소스 수집기 플러그인](plugin-cmdb.md)을 참고하세요.

## 사전 준비 {#prerequisites}

- 플랫폼 백엔드 소스(`backend/` 디렉터리)와 이에 맞는 Go 도구 체인. 플러그인은 그 안의 `kit` 모듈에 의존하며, 아래 명령은 모두 소스 트리 안에서 실행합니다.
- 대상 환경의 알림 서비스에서 플러그인 런타임을 켰고, 그 플러그인 디렉터리에 파일을 넣을 수 있어야 합니다. [설치와 관리](plugin-manage.md#enable)를 참고하세요.
- 내 역할에 [플러그인 관리](/system/plugin) 메뉴 권한과 페이지 요소 권한 '플러그인 패키지 생성'(등록용), '플러그인 패키지 편집'(업그레이드용)이 있어야 합니다.
- 플러그인을 검증할 [알림 채널](/notify/channel)의 생성과 테스트 권한.

## 1단계: 플러그인 작성 {#write}

`backend/notify/examples/` 아래에 디렉터리 `hello-plugin`을 만들고 `main.go`를 작성합니다:

```go
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"os"

	"github.com/lanyulei/reborn/backend/kit/notifycontract"
	"github.com/lanyulei/reborn/backend/kit/plugin"
	"github.com/lanyulei/reborn/backend/kit/pluginhost/contract"
)

// version은 게시 시 빌드 인자로 주입됨: go build -ldflags "-X main.version=1.0.1"
var version = "1.0.0"

// manifest는 플러그인 번들의 매니페스트: 번들 이름, 그룹, 버전, 번들에 속한 플러그인.
var manifest = contract.Manifest{
	Bundle:  "hello_pack",
	Group:   contract.GroupNotify,
	Version: version,
	Plugins: []contract.ManifestPlugin{{Name: "hello_channel", Title: "예제 채널"}},
}

func main() {
	handlers := map[string]plugin.Handler{"hello_channel": handle}
	if err := plugin.Serve(handlers, plugin.WithMeta(manifest)); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func handle(_ context.Context, method string, body []byte) ([]byte, error) {
	if method != notifycontract.PluginMethodSend {
		return nil, &plugin.Error{Code: "unknown_method", Message: method}
	}
	var req notifycontract.PluginSendRequest
	if err := json.Unmarshal(body, &req); err != nil {
		return nil, &plugin.Error{Code: "bad_request", Message: err.Error()}
	}
	// 실제 플러그인은 여기서 req.Message를 상대에 보낸다. 여기서는 그냥 성공을 보고한다.
	return json.Marshal(notifycontract.PluginSendResponse{OK: true, ProviderMsgID: req.Message.SendKey})
}
```

세 가지 포인트:

- `plugin.Serve`는 '플러그인 이름 → 핸들러'를 등록하고 호스트가 중지를 요구할 때까지 차단합니다. 핸들러는 동시에 호출될 수 있습니다.
- `plugin.WithMeta(manifest)`는 매니페스트를 런타임 라이브러리에 전달합니다: 핸드셰이크 때 호스트에 보고되고, 매니페스트 파일 생성에도 쓰입니다. 매니페스트의 플러그인 이름은 `Serve`가 등록한 이름과 하나도 모자라지 않게 정확히 일치해야 합니다.
- 번들 이름 `hello_pack`과 플러그인 이름 `hello_channel`은 모두 전역에서 고유합니다. 환경에 같은 이름이 이미 있으면 다른 이름을 쓰세요. 이름 규칙과 예약어는 [프로토콜 참조](plugin-protocol.md#naming)를 참고하세요.
- 핸들러는 메서드 이름으로 분기합니다. 알림 채널에는 `send` 메서드 하나뿐입니다.

소스 트리에 비교해 볼 수 있는 완전한 예제가 있습니다: `backend/notify/examples/channel-plugin/main.go`는 메시지를 webhook 주소로 보내며, 시간 초과, 재시도 판단, 오류 마스킹을 보여 줍니다.

## 2단계: 빌드와 매니페스트 생성 {#build}

```bash
cd backend/notify
go build -ldflags "-X main.version=1.0.0" -o hello_pack ./examples/hello-plugin
./hello_pack -plugin-meta > hello_pack.manifest.json
```

`-plugin-meta`를 유일한 인자로 실행하면 프로그램은 매니페스트만 출력하고 종료합니다. 매니페스트 파일 이름은 '실행 파일 이름 + `.manifest.json`'으로 정해져 있습니다. 실행 파일 이름은 번들 이름과 같지 않아도 되지만 [파일 이름 규칙](plugin-protocol.md#naming)을 따라야 합니다.

> [!NOTE]
> `./hello_pack`을 직접 실행하면 오류와 함께 종료합니다. 정상입니다: 플러그인은 호스트만 띄울 수 있습니다.

> [!TIP]
> 대상 환경이 Linux인데 다른 시스템에서 빌드할 때는 교차 컴파일을 잊지 마세요(`GOOS=linux`, 그리고 대상 머신에 맞는 `GOARCH`).

## 3단계: 서명 {#sign}

먼저 게시 도구를 빌드하고 키 한 쌍을 생성합니다(한 번만 하면 됨):

```bash
cd backend/kit
go build -o pluginctl ./cmd/pluginctl
./pluginctl keygen
```

`keygen`은 공개 키(`public:` 시작)와 개인 키(`private:` 시작)를 한 줄씩 출력합니다. 개인 키 줄을 파일로 저장해 빌드 환경에만 두세요. 공개 키(콜론 뒤의 base64 문자열)는 운영에 넘겨 호스트의 `plugin.trusted_keys`에 설정합니다.

이어서 서명하고 자체 점검합니다:

```bash
./pluginctl sign -key <개인 키 파일> hello_pack
./pluginctl verify -pub <공개 키> hello_pack
```

`sign`은 실행 파일과 옆의 매니페스트를 읽어 `hello_pack.sig`를 만듭니다. 매니페스트 파일이 없으면 오류가 납니다. `verify`는 호스트와 같은 규칙으로 세 개 파일을 검사해 다이제스트, 번들 이름(그룹과 버전 포함), 플러그인 이름을 출력합니다. 마지막 줄이 `signature: ok`여야 통과입니다.

> [!NOTE]
> 개발 환경의 호스트가 공개 키를 설정하지 않고 `plugin.allow_unsigned: true`를 설정했다면 이 단계를 건너뛰고 실행 파일과 매니페스트 두 개 파일만 놓아도 됩니다.

서명은 실행 파일과 매니페스트를 모두 포함합니다: 이후 둘 중 하나라도 바뀌면 다시 서명해야 합니다. 자세한 설명은 [서명 및 게시](plugin-publish.md)를 참고하세요.

## 4단계: 플러그인 디렉터리에 넣기 {#deploy}

세 개 파일을 알림 서비스의 각 인스턴스 플러그인 디렉터리(설정 항목 `plugin.source_dir`)에 넣습니다:

```
hello_pack
hello_pack.manifest.json
hello_pack.sig
```

복사할 때는 먼저 `.tmp` 확장자를 붙인 임시 이름으로 쓰고 다 쓴 뒤 이름을 바꾸세요. 그러면 호스트가 덜 쓰인 파일을 읽지 않습니다.

## 5단계: 등록 {#register}

1. [플러그인 관리](/system/plugin)를 열고 목록 위의 '등록 대기' 버튼을 누릅니다. 파일 복사가 끝나고 두 차례 스캔에서 안정된 뒤(기본 매 10초 한 번) 서랍 목록에 나타나며, 상태는 '등록 대기'입니다.
2. 이 행을 확인합니다: '플러그인 번들 / 버전'이 `hello_pack`과 `1.0.0`, '플러그인'이 `hello_channel`, '인스턴스'의 두 숫자가 같음, '서명'이 '검증됨'.
3. '등록'을 누르고 확인합니다.
4. 플러그인 번들 목록으로 돌아와 `hello_pack`의 '상세'를 누릅니다. '인스턴스 상태'에서 각 인스턴스의 버전이 `1.0.0`, 상태가 '중지됨'이면 로드 성공입니다: 프로세스는 첫 호출 때까지 뜨지 않습니다.

맞지 않을 때:

- 목록에 이 파일이 없으면 [등록 대기 목록에 파일이 보이지 않을 때](plugin-troubleshooting.md#not-discovered)를 참고하세요.
- 상태가 '사용 불가'면 이 행을 펼쳐 이유를 보고 [파일에 '사용 불가'가 표시될 때](plugin-troubleshooting.md#discovery)에 따라 처리하세요.
- 인스턴스 상태가 '로드 실패'면 [인스턴스에 '로드 실패'가 표시될 때](plugin-troubleshooting.md#load-failed)를 참고하세요.

## 6단계: 사용 {#use}

1. [알림 채널](/notify/channel)에서 채널을 새로 만들고 유형으로 '플러그인'을 고릅니다.
2. '플러그인'에서 '예제 채널(hello_channel)'을 고르고, '플러그인 설정'에 `{}`를 넣고, '자격 증명'은 비워 두고 저장합니다.
3. 이 행의 '테스트'로 알림을 한 건 보냅니다.

이 예제는 설정을 보지도 않고 실제로 보내지도 않으므로 테스트는 바로 성공합니다. 플러그인 번들 상세를 다시 보면 인스턴스 상태가 '실행 중'으로 바뀌어 있습니다. 다음은 핸들러를 실제 발송 로직으로 바꿉니다. [알림 채널 플러그인](plugin-notify.md)을 참고하세요.

## 업그레이드 {#upgrade}

1. 코드를 고친 뒤 버전 번호를 바꿔 다시 빌드하고(`-ldflags "-X main.version=1.0.1"`), 매니페스트와 서명을 다시 만듭니다.
2. 세 개 파일을 각 인스턴스의 플러그인 디렉터리에 넣습니다. 이전 파일을 덮어써도 되고 새 파일 이름을 써도 됩니다.
3. '등록 대기'에서 이 파일이 '업그레이드 가능'으로 표시되고 '플러그인 번들 / 버전' 열은 `1.0.0 → 1.0.1`이 됩니다. '업그레이드'를 누르고 확인하면 각 인스턴스가 다음 비교 주기에 핫 스왑합니다.

> [!WARNING]
> 버전 번호는 그대로인데 내용이 바뀐 파일은 '사용 불가'로 판정됩니다.

새 파일 이름으로 게시하면 이전 파일이 디렉터리에 남아 나중에 롤백할 수 있습니다. [서명 및 게시](plugin-publish.md#rollback)를 참고하세요.

## 정리 {#cleanup}

이 예제가 더 필요 없으면 먼저 참조하는 채널을 삭제하고, 플러그인 번들 목록의 '더보기'에서 `hello_pack`을 '삭제'하고, 마지막으로 세 개 파일을 각 인스턴스의 플러그인 디렉터리에서 지웁니다. 파일을 남겨 두면 다시 '등록 대기'에 나타납니다.
