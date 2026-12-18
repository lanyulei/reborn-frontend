<!-- 譯自 zh-CN 版（該檔同步自 deploy/docs/configuration.md）；來源檔案變更後譯文需一併更新 -->

# 設定參考

維運可以設定的環境變數，按服務分組。出處：`backend/.env.example`、`deploy/compose/.env.example`、`deploy/systemd/reborn.env.example`、
`backend/kit/bootstrap/shared.yaml`、各服務的 `configs/config.yaml` 與 `internal/conf/conf.proto`、`deploy/compose/docker-compose.yml`。

## 1. 設定是怎麼生效的 {#how}

- 載入順序，後者覆蓋前者：`kit/bootstrap/shared.yaml`（編進二進位的共享基線）→ 服務自己的 `configs/config.yaml` → 環境變數。
- 環境變數只透過佔位符生效：`REBORN_FOO_BAR` 去掉前綴後填給設定檔裡的 `${FOO_BAR}`。設定檔裡沒有對應佔位符的鍵，
  設定同名環境變數不起作用。下面只列確實有佔位符（或由程式直接讀取）的變數。
- 舊前綴 `KRATOS_` 過渡期仍被讀取，新前綴優先，啟動時每個舊前綴變數打一條 WARN；下一個大版本去掉。
- 設定只在啟動時讀取一次，改了要重新啟動服務。
- 不走環境變數的設定（監聽位址、逾時、保留期、對外連線策略等）要改設定檔，見第 10 節。
- 表裡「預設」一欄是服務自身的預設值（不設定這個變數時的取值）；部署腳本另外給了值的，在「compose」欄或表後的說明裡標出。

各種部署裡變數從哪來：

| 部署             | 來源                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 本機開發         | `backend/.env`（範本 `backend/.env.example`），各服務 Makefile 與 `scripts/dev-env.sh` 讀取                                          |
| compose          | `deploy/compose/.env`（範本 `compose/.env.example`），由 `compose/docker-compose.yml` 分發給各容器                                   |
| 二進位           | `/etc/reborn/reborn.env`（全部服務載入，範本 `systemd/reborn.env.example`）與 `/etc/reborn/<服務>.env`（只該服務載入，安裝腳本產生） |
| Helm             | 一個 Secret 加 `values.yaml`，見 `helm/reborn/README.md`                                                                             |
| 執行節點 / Agent | `/etc/reborn/<類型>.env`，`agent-install.sh` 產生，見 components.md（見安裝包內的 `deploy/docs/components.md`）                      |

compose 的 `.env` 有三條規矩：

- 值不加引號，不能含空格、`#`、`$`。
- 可選鍵不想設定就註解掉，不要寫成 `KEY=`（空值會蓋掉預設值）。
- compose 檔案只把它列出的變數傳進容器，`.env` 裡寫了別的變數不會到達服務，各表的「compose」欄標明了這一點。

compose 的部署腳本只認 `.env`：執行腳本時 shell 裡同名的變數（`REBORN_*`、`NATS_PASSWORD_*`、`POSTGRES_*`、`TZ` 等）會被清掉，不會蓋過 `.env` 裡的值。
例外是首次產生 `.env` 時可以從 shell 帶入的幾個非金鑰項，以及第 9 節的腳本開關。

二進位部署的 env 檔案是 systemd 的 EnvironmentFile 格式：值可以含空格（資料庫連線串就是），同樣不加引號，可選鍵同樣不要寫成 `KEY=`。
寫在 `reborn.env` 裡的任何變數全部服務都能看到；同一個變數在 `<服務>.env` 裡再寫一次，對該服務以後者為準。改完要重新啟動對應的服務（`systemctl restart reborn@<服務>`）。

## 2. 全部服務 {#common}

| 變數                          | 預設          | 必填                       | 作用                                                                                                                                                                                                                                  |
| ----------------------------- | ------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REBORN_DATA_DATABASE_SOURCE` | 空            | 是                         | PostgreSQL 連線串（key=value 形式），全部服務同庫。compose 裡由 `POSTGRES_PASSWORD` 與 `TZ` 拼出，不單獨設定；二進位部署由 `--db` 寫進 `reborn.env`                                                                                   |
| `REBORN_NOTIFY_MASTER_KEY`    | 空            | 是（compose / 二進位強制） | 憑據加密主金鑰，全部服務必須相同。啟動時按庫裡 `system_key_check` 登記的指紋核對，不一致啟動失敗。支援 `新,舊` 寫法做輪替。留空時服務能啟動，但儲存或讀取加密憑據會報錯                                                               |
| `REBORN_BUS_URL`              | 空            | 否                         | 事件匯流排 NATS 位址。空 = 未接入，相關鏈路退回資料表輪詢。compose 固定為 `nats://nats:4222`（core / monitor / job / cicd）。core 的 `/healthz` 在未接入時多一行 `bus: not configured`、連不上時多一行 `bus: unavailable`，仍回傳 200 |
| `SERVER_ROLES`                | 空 = 全部角色 | 否                         | 本程序啟用的角色，逗號分隔，沒有 `REBORN_` 前綴；寫了不認識的角色名啟動失敗。各服務的角色見下表。compose 與二進位安裝給 job、cicd 設了 `engine`                                                                                       |

各服務的角色：

| 服務      | 角色                                                           |
| --------- | -------------------------------------------------------------- |
| core      | `api`、`worker`                                                |
| notify    | `api`、`relay`、`router`、`sender`、`dlqworker`、`maintenance` |
| cmdb      | `scheduler`、`worker`、`webhook`                               |
| monitor   | `planner`、`evaluator`                                         |
| job       | `engine`、`runner`                                             |
| k8s       | `api`、`worker`                                                |
| ai        | `api`、`worker`                                                |
| cicd      | `engine`、`runner`                                             |
| provision | `engine`、`runner`                                             |
| telemetry | `api`、`worker`                                                |

`SERVER_ROLES` 怎麼用：

- 單機部署不用設定，一個程序跑全部角色。compose 與二進位安裝只給 job、cicd 設了 `engine`，因為執行節點（`runner`）要單獨部署在別的機器上。
- 拆開部署時，每個角色都要有程序在跑；core 至少要有一個程序帶 `worker`，否則定時任務與通知不會推進（系統狀態頁會提示「沒有實例承擔後台任務」）。
- 設定檔裡的 `server.roles` 是同一個設定，環境變數優先。

cmdb 沒有自己特有的環境變數，只用上面這一組；notify 另外只讀一個 `REBORN_TRUSTED_PROXIES`（見第 3 節）。

### 語音通知的供應商回呼 {#voice-callback}

語音電話通知要知道通話結果（接沒接、按了什麼鍵），靠雲端廠商回呼通知管道（notify）的 `POST /callback/v1/voice/<供應商>/<頻道 ID>/<回呼權杖>`。沒有這條回呼，電話照樣能打，但按鍵認領、未接重撥和通話結果都沒有。這個功能沒有新增環境變數，要做的只是讓這個路徑能從對外網路存取：

- 安裝包自帶的閘道（compose 與 Helm 的 frontend，二進位安裝寫的 `/etc/nginx/conf.d/reborn.conf`）已經把 `/callback/v1/voice/` 轉給 notify，並且對這個路徑關閉了存取日誌。回呼位址的網域就是平台對外的存取位址。二進位部署升級後要重新套用站點設定範本（`systemd/nginx-reborn.conf`），已有的站點設定不會自動多出這一段。
- 平台前面還有自己的反向代理、負載平衡或 WAF 時，放行這個路徑的 POST 請求，不要改寫路徑，並同樣對它關閉存取日誌或把路徑遮罩：位址的最後一段是回呼權杖，是這個入口唯一的憑據，記進日誌等於把憑據寫進了日誌。
- 必須用 https 對外。只想對雲端廠商開放時，可以在閘道上按雲端廠商公布的回呼來源位址做白名單。
- 不用語音通知，或不需要通話結果時，可以在外層閘道上不放行這個路徑；沒有設定回呼權杖的頻道，回呼一律被拒絕。

回呼權杖在頁面上的語音頻道裡設定和輪替，見說明文件的「簡訊與電話通知」。

## 3. core {#core}

| 變數                                                                    | 預設                            | 必填             | 作用                                                                                                                                                                                                                                                                                                                                                                                 | compose                                                               |
| ----------------------------------------------------------------------- | ------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `REBORN_SECURITY_JWT_SECRET`                                            | 空                              | 是               | JWT 簽名金鑰。未設定啟動失敗；更換後全部使用者重新登入                                                                                                                                                                                                                                                                                                                               | 傳入                                                                  |
| `REBORN_SECURITY_FORCE_PASSWORD_CHANGE`                                 | `false`                         | 否               | 見下文                                                                                                                                                                                                                                                                                                                                                                               | 傳入，預設 `true`                                                     |
| `REBORN_DATA_SCHEMA_CHECK`                                              | `warn`                          | 否               | 見下文                                                                                                                                                                                                                                                                                                                                                                               | 傳入，預設 `warn`                                                     |
| `REBORN_SECURITY_MFA_REQUIRE`                                           | `off`                           | 否               | 誰必須開啟登入二次驗證：`off` / `admin` / `all`，見下文                                                                                                                                                                                                                                                                                                                              | 可選傳入                                                              |
| `REBORN_SECURITY_MFA_ISSUER`                                            | `Reborn`                        | 否               | 動態口令在驗證器 App 裡顯示的名稱，見下文                                                                                                                                                                                                                                                                                                                                            | 可選傳入                                                              |
| `REBORN_SECURITY_MFA_RP_ID`                                             | 空                              | 用通行金鑰時是   | 通行金鑰（WebAuthn）的網站網域。空 = 不啟用通行金鑰，見下文                                                                                                                                                                                                                                                                                                                          | 可選傳入                                                              |
| `REBORN_SECURITY_MFA_RP_ORIGINS`                                        | 空                              | 設定了上一項時是 | 允許發起通行金鑰驗證的頁面來源，逗號分隔，見下文                                                                                                                                                                                                                                                                                                                                     | 可選傳入                                                              |
| `REBORN_K8S_INTERNAL_KEY`                                               | 空                              | 用容器平台時是   | core 與 k8s 之間的身分頭簽名金鑰，至少 32 位元組，兩邊一致，按指紋核對。空時叢集登記可用，資源類介面回傳 503                                                                                                                                                                                                                                                                         | 傳入（必填）                                                          |
| `REBORN_AI_ADDR`                                                        | 空                              | 否               | AI 資料面位址。空 = 未部署，助理介面回傳 503，AI 摘要跳過                                                                                                                                                                                                                                                                                                                            | 固定 `http://ai:8070`                                                 |
| `REBORN_AI_INTERNAL_KEY`                                                | 空                              | 用 AI 時是       | core 與 ai 之間的身分頭簽名金鑰，至少 32 位元組，兩邊一致，按指紋核對                                                                                                                                                                                                                                                                                                                | 傳入（必填）                                                          |
| `REBORN_CICD_ENGINE_ADDR`                                               | 空                              | 否               | 持續交付引擎位址。空時流水線調試終端回傳 409，其餘不受影響                                                                                                                                                                                                                                                                                                                           | 預設 `http://cicd:8080`，`.env` 裡寫了就用寫的                        |
| `REBORN_CICD_INTERNAL_KEY`                                              | 空                              | 用持續交付時是   | core 與 cicd 引擎之間的內部金鑰。引擎側讀的變數名是 `REBORN_SERVER_INTERNAL_KEY`，取值要相同                                                                                                                                                                                                                                                                                         | 傳入（必填）                                                          |
| `REBORN_TELEMETRY_ADDR`                                                 | 空                              | 否               | 日誌鏈路資料面位址，如 `http://127.0.0.1:8090`。空 = 未部署：日誌與鏈路的查詢介面回傳 503 `TELEMETRY_PLANE_UNAVAILABLE`，前端的日誌與鏈路選單照常顯示（只看權限），日誌檢索和鏈路檢索頁提示服務不可用，其他頁面上的「查看日誌」「查看鏈路」入口隱藏；資料來源、範圍規則等管理介面照常可用。呼叫有簽名、沒有加密，位址要填容器網路內 / 叢集內 / 回環位址，或帶 TLS 的 `https://` 位址 | 可選傳入（開啟 `telemetry` profile 時腳本寫 `http://telemetry:8090`） |
| `REBORN_TELEMETRY_INTERNAL_KEY`                                         | 空                              | 用日誌鏈路時是   | core 與日誌鏈路資料面之間的身分頭簽名金鑰，至少 32 位元組，兩邊讀同一個變數，按指紋核對。空或不足 32 位元組時 core 照常啟動，查詢介面回傳 503                                                                                                                                                                                                                                        | 可選傳入（開啟 `telemetry` profile 時腳本產生）                       |
| `REBORN_BUS_USER_CORE` / `REBORN_BUS_PASSWORD_CORE`                     | 空                              | NATS 開認證時是  | core 的 NATS 使用者與密碼                                                                                                                                                                                                                                                                                                                                                            | 使用者固定 `core`，密碼取 `NATS_PASSWORD_CORE`                        |
| `REBORN_TRUSTED_PROXIES`                                                | 空                              | 否               | 可信反向代理清單（CIDR / IP，逗號分隔）。設定後只在對端屬於清單時採信 `X-Forwarded-For`；空 = 對端是回環或私網位址時取最右一段。notify 也讀它：事件接入（`/ingress/`）按它區分來源位址，空 = 只認對端位址                                                                                                                                                                            | 可選傳入（core 與 notify）                                            |
| `REBORN_MONITOR_SITE_URL`                                               | 空                              | 否               | 站點對外位址，告警通知裡的詳情連結與持續交付的程式碼平台 webhook 回呼用它拼。空 = 站內相對路徑，通知頻道裡點不開                                                                                                                                                                                                                                                                     | 可選傳入                                                              |
| `REBORN_KNOWLEDGE_EMBEDDING_API_KEY`                                    | 空                              | 否               | 知識庫向量化服務金鑰（OpenAI 相容 `/v1/embeddings`，1024 維）。空 = 檢索只走全文。還需要資料庫裝有 pgvector                                                                                                                                                                                                                                                                          | 可選傳入                                                              |
| `REBORN_KNOWLEDGE_EMBEDDING_BASE_URL`                                   | `https://api.siliconflow.cn/v1` | 否               | 向量化服務位址                                                                                                                                                                                                                                                                                                                                                                       | 可選傳入                                                              |
| `REBORN_KNOWLEDGE_EMBEDDING_MODEL`                                      | `BAAI/bge-m3`                   | 否               | 向量化模型；換模型後要在「知識庫管理」裡重建索引                                                                                                                                                                                                                                                                                                                                     | 可選傳入                                                              |
| `REBORN_KNOWLEDGE_RERANK_API_KEY`                                       | 空                              | 否               | 知識庫檢索重排金鑰。空 = 保持融合排序。位址與模型沒有環境變數，改設定檔                                                                                                                                                                                                                                                                                                              | 可選傳入                                                              |
| `REBORN_KNOWLEDGE_HELP_SYNC_BASE_URL`                                   | 空                              | 否               | 前端站點的內網位址，core 從這裡讀內建說明文件並同步進知識庫。空 = 不同步，見下文                                                                                                                                                                                                                                                                                                     | 傳入，預設 `http://frontend:8080`                                     |
| `REBORN_DATA_UPLOAD_S3_ACCESS_KEY` / `REBORN_DATA_UPLOAD_S3_SECRET_KEY` | 空                              | 用 S3 時是       | 上傳檔案改用 S3 相容物件儲存時的憑據。驅動、endpoint、bucket 沒有環境變數，要改設定檔的 `data.upload`                                                                                                                                                                                                                                                                                | 可選傳入                                                              |
| `SERVER_LOOPS`                                                          | 空 = 全部分組                   | 否               | `worker` 角色要跑的背景循環分組，逗號分隔，沒有前綴：`oncall`、`file`、`workflow`、`ticket`、`monitor`、`k8s`、`job`、`knowledge`、`incident`、`agent`、`cicd`、`telemetry`、`cost`、`cmdb`、`bus`。寫了不認識的分組名啟動失敗。分開部署時每個分組都要有程序在跑，少一個那個域的背景工作就不發生且不報錯（只在啟動日誌裡有一條 WARN 列出沒啟用的分組）                               | 未傳入                                                                |

二進位部署的 `reborn.env` 範本已經把服務之間的位址寫成本機回環：`REBORN_AI_ADDR=http://127.0.0.1:8070`、`REBORN_AI_CORE_ADDR=http://127.0.0.1:8010`、`REBORN_CICD_ENGINE_ADDR=http://127.0.0.1:8080`。分機部署時改成對方可達的位址。
`REBORN_TELEMETRY_ADDR` 在範本裡是註解掉的，`--with-telemetry` 安裝日誌鏈路資料面時腳本才填上（`http://127.0.0.1:8090`）。

### REBORN_SECURITY_FORCE_PASSWORD_CHANGE {#force-password-change}

強制修改遷移預置的初始密碼（`admin` / `Admin123!`）。

- `false`：只在登入回應與「目前登入者」裡給提示。
- `true`：密碼仍是預設值的帳號可以登入，但除「目前登入者、修改本人密碼、登出」之外的介面一律回傳 403 `PASSWORD_CHANGE_REQUIRED`，頁面提示「目前帳號仍在使用初始密碼，請先修改密碼，修改後才能繼續使用其他功能」。改密後立即解除；改密前簽發的權杖隨密碼改變而失效，用新密碼重新登入。
- 取值只認 `true` / `false`，寫錯啟動失敗。

各部署的預設值不一樣：

| 部署                     | 預設                                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| 直接執行二進位、本機開發 | `false`                                                                                              |
| compose                  | `true`（範本裡是 `true`；`.env` 裡刪掉這一行，compose 檔案仍按 `true` 傳入。要關閉須顯式寫 `false`） |
| 二進位安裝腳本           | `true`（寫在 `reborn.env` 裡，改成 `false` 並重新啟動 core 即關閉）                                  |
| Helm                     | `false`（`security.forcePasswordChange`）                                                            |

### 登入二次驗證（REBORN_SECURITY_MFA_*） {#mfa}

使用者在密碼（或 LDAP、第三方登入）之外再過一道驗證：動態口令（驗證器 App 的 6 位驗證碼）、通行金鑰（WebAuthn：指紋、面容、系統密碼或硬體安全金鑰），以及兩者都不在身邊時用的一次性復原碼。密碼登入、LDAP 登入、第三方登入一律生效，沒有按登入方式豁免。不做任何設定時，使用者可以在個人設定裡自願開啟動態口令。

`REBORN_SECURITY_MFA_REQUIRE` 決定誰必須開啟：

- `off`（預設）：自願。
- `admin`：超級管理員必須開啟。
- `all`：所有帳號必須開啟。
- 必須開啟而還沒有開啟的帳號可以登入，但除「目前登入者、修改本人密碼、登出、二次驗證自助介面」之外的介面一律回傳 403 `MFA_ENROLLMENT_REQUIRED`，頁面跳到個人設定的安全設定並提示先開啟；開啟後立即解除，不用重新登入。
- 取值只認這三個，寫錯啟動失敗。

`REBORN_SECURITY_MFA_ISSUER` 是動態口令在驗證器 App 裡顯示的名稱，預設 `Reborn`。它只影響之後新綁定的項目，已經綁定的不變。

通行金鑰要兩項都設定才啟用：

- `REBORN_SECURITY_MFA_RP_ID`：網站網域，不帶協定與連接埠，如 `ops.example.com`。通行金鑰與它綁定：改了之後已登記的通行金鑰全部失效，使用者要用動態口令或復原碼登入後重新登記。
- `REBORN_SECURITY_MFA_RP_ORIGINS`：瀏覽器網址列裡的頁面來源（協定 + 主機 + 非預設連接埠），逗號分隔，如 `https://ops.example.com`。除 `localhost` 外必須是 https，主機必須等於 `REBORN_SECURITY_MFA_RP_ID` 或是它的子網域，否則啟動失敗。經反向代理存取時填使用者實際存取的位址，不是 core 的監聽位址。
- 沒有設定時個人設定裡的「通行金鑰」不可新增，動態口令不受影響。

其他要知道的：

- 動態口令的金鑰用憑據加密主金鑰（`REBORN_NOTIFY_MASTER_KEY`）加密保存。沒有設定主金鑰時不能綁定動態口令；主金鑰丟失或換成不相干的值後，已綁定的動態口令無法驗證，使用者只能用復原碼或通行金鑰登入，或由管理員重設。
- 動態口令按時間計算，允許前後各 30 秒的偏差：core 所在主機的時鐘要準（NTP）。
- 使用者丟了驗證器且沒有復原碼時，由有「重設二次驗證」權限的管理員在用戶管理裡重設；重設會同時撤銷該使用者的重新整理權杖，已經開啟的頁面最長在存取權杖有效期（`security.jwt.access_ttl`，預設 15 分鐘）之後要求重新登入；要立即失效，同時重設密碼。超級管理員的二次驗證只能由另一個超級管理員重設，所以設成 `admin` / `all` 之前，至少保證有兩個超級管理員，或把復原碼保存好。
- 登入第二步沒有通過記在登入日誌裡，結果為「二次驗證未通過」；同一次登入的第二步須在 5 分鐘內完成、至多試五次；同一帳號 15 分鐘內累計失敗 5 次，之後 15 分鐘內該帳號的二次驗證一律回傳 429（管理員重設二次驗證會解除）。

各部署怎麼設定：

| 部署                     | 設定方式                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------- |
| 直接執行二進位、本機開發 | 環境變數，或 core 設定檔的 `security.mfa`（`require`、`issuer`、`rp_id`、`rp_origins`） |
| compose                  | 寫進 `.env`（範本裡有註解掉的範例）                                                     |
| 二進位安裝腳本           | 寫進 `reborn.env` 並重新啟動 core                                                       |
| Helm                     | `security.mfa.require` / `issuer` / `rpId` / `rpOrigins`                                |

### REBORN_DATA_SCHEMA_CHECK {#schema-check}

core 啟動時把資料庫的遷移版本與程式內嵌遷移的最高版本比對（只有 core 內嵌遷移腳本，其他服務不查）。

- `off`：不查。
- `warn`（預設，留空也按它）：只打一行日誌（up to date / behind / dirty / 資料庫比程式新），照常啟動；`/healthz` 在不一致時多一行 `schema: …`，仍回傳 200。
- `strict`：資料庫落後或處於 dirty 狀態時拒絕啟動，並提示執行遷移。資料庫比程式新不攔，滾動發布時舊實例要能共存。讀不到版本表（權限、逾時）只告警不攔。
- 其他取值是設定錯誤，啟動失敗。

compose 在 `compose/.env`、二進位在 `reborn.env` 裡設定即可生效；三種安裝腳本的順序本身都保證 core 在遷移成功之後才啟動。Helm 用 `security.schemaCheck` 設定。

核對結果也顯示在「系統管理 → 系統狀態」的「版本資訊」裡（各種結果的含義見 [升級](upgrade.md) 第 6 節）；設成 `off` 時那裡顯示「未知」。

### 稽核資料保留期 {#audit-retention}

沒有環境變數，改 core 設定檔的 `data.audit_retention`。整段不寫時各項取下表的預設值。

| 鍵              | 預設   | 管的資料                                                                                 |
| --------------- | ------ | ---------------------------------------------------------------------------------------- |
| `operation_log` | 180 天 | 操作日誌                                                                                 |
| `login_log`     | 180 天 | 登入日誌                                                                                 |
| `config_change` | 365 天 | 稽核中心的變更記錄（所有模組：使用者與角色、資源模型、插件、值班、程式碼平台帳號綁定等） |

取值是時長（如 `15552000s`）。`0s` 表示永久保留、不清理；非零值不得小於 1 天，否則啟動失敗。過期資料由 core 背景每小時清理一次，刪除後無法復原，縮短保留期前先確認備份。

資源實例變更歷史與容器操作稽核的保留期不在這裡：分別是 cmdb 的 `sync.maintenance.history_retention` 與 k8s 的 `plane.audit_retention`。各服務的保留期彙總見第 10 節。

### 成本管理的帳單拉取 {#cost-bills}

沒有專有的環境變數，也不需要部署新的服務：帳單由 core 的背景任務按天拉取。有兩點依賴：

- 對外存取：介面拉取的帳單帳號要求 core 能存取雲端廠商的帳單介面，阿里雲 `business.aliyuncs.com`、騰訊雲 `billing.tencentcloudapi.com`、AWS `ce.us-east-1.amazonaws.com`、華為雲 `bss.myhuaweicloud.com`（HTTPS，443 連接埠）。出不了對外網路的環境只能用「檔案匯入」帳號上傳帳單檔案。
- 憑據加密：帳單帳號的金鑰用 `REBORN_NOTIFY_MASTER_KEY`（見第 2 節）加密保存。主金鑰為空時不能新建介面拉取的帳號，已有帳號也無法拉取；檔案匯入帳號不受影響。

帳單明細（按資源、按天的行，資料表 `cost_line`）按計費日按月分區，當月與未來兩個月的分區由 core 背景每小時預建。保留期在 core 設定檔的 `cost.line_retention`，沒有環境變數；不設定或 `0s` 表示永久保留，非零值不得小於 93 天（`8035200s`），否則啟動失敗。超過保留期的整月分區由背景每小時整個刪除：按天彙總與報表不受影響，只有資源成本頁、匯出與按資源下鑽查不到被刪月份的明細；已鎖定的帳期不豁免。

### 說明文件同步進知識庫 {#help-sync}

前端建置時會產生一份內建說明文件的清單（`/help-kb/manifest.json`）。core 的後台任務 `knowledge-help-sync`（`knowledge` 分組）定時從 `REBORN_KNOWLEDGE_HELP_SYNC_BASE_URL` 指向的前端站點讀這份清單，按內容摘要對帳，把說明文件同步進每種語言一個的唯讀知識空間，使用者側的表現見 [內建說明文件](../guide/knowledge-overview.md#help-docs)。

- 位址填 core 能存取到的前端內網位址，只接受 `http://` 或 `https://`，不能帶帳號或查詢參數，寫錯啟動失敗。請求不跟隨重新導向，也不走代理環境變數。
- compose 預設 `http://frontend:8080`，在 `.env` 裡寫 `REBORN_KNOWLEDGE_HELP_SYNC_BASE_URL=`（留空）關閉。Helm 預設叢集內的前端 Service，`features.knowledgeHelpSync.enabled=false` 關閉，`features.knowledgeHelpSync.baseUrl` 改位址。二進位部署預設不同步，在 `/etc/reborn/reborn.env` 裡填 `http://127.0.0.1:<nginx 監聽的連接埠>` 後重啟 core。
- 週期預設 10 分鐘（`knowledge.help_sync.interval`，下限 1 分鐘），單次請求逾時 10 秒（`knowledge.help_sync.timeout`），這兩項只能在設定檔裡改。
- 首次同步寫入全部文件，之後只寫有變化的。一輪最多寫 50 篇，沒寫完時立即接著下一輪。多實例時同一時刻只有一個實例執行。
- 讀不到清單或清單不合法時保持知識庫現狀，下一輪重試，不會刪除已同步的內容。單篇文件的摘要對不上或超過大小上限時只跳過這一篇；下載失敗則中止本輪，下一輪重試。
- 關閉後已同步的空間和文件保留不動，只是不再更新。

## 4. k8s（容器平台資料面） {#k8s}

| 變數                                | 預設                        | 必填 | 作用                                                                                                   | compose                |
| ----------------------------------- | --------------------------- | ---- | ------------------------------------------------------------------------------------------------------ | ---------------------- |
| `REBORN_K8S_INTERNAL_KEY`           | 空                          | 是   | 與 core 相同的那一把                                                                                   | 傳入（必填）           |
| `REBORN_SERVER_HTTP_ADVERTISE_ADDR` | 空 = `http://<主機名>:8060` | 否   | core 回連本實例的位址。主機名解析不了時要顯式填；多實例時每個實例填自己的。二進位安裝寫在 `k8s.env` 裡 | 固定 `http://k8s:8060` |

## 5. ai（AI 資料面） {#ai}

| 變數                        | 預設                            | 必填 | 作用                                                                                                                                                                      | compose                 |
| --------------------------- | ------------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `REBORN_AI_INTERNAL_KEY`    | 空                              | 是   | 與 core 相同的那一把                                                                                                                                                      | 傳入（必填）            |
| `REBORN_AI_CORE_ADDR`       | `http://127.0.0.1:8010`         | 否   | core 的位址（工具回環與內部介面）                                                                                                                                         | 固定 `http://core:8010` |
| `REBORN_LLM_API_KEY`        | 空                              | 否   | 對話模型金鑰。空 = 助理與智慧體停用，服務照常啟動。接入點與模型（預設 `https://api.deepseek.com`、`deepseek-flash`）在 `ai/configs/config.yaml` 的 `llm` 段，沒有環境變數 | 可選傳入                |
| `REBORN_EMBEDDING_API_KEY`  | 空                              | 否   | 智慧體記憶語義檢索的向量化金鑰（1024 維）。空 = 按時間召回。需要 pgvector ≥ 0.7.0                                                                                         | 可選傳入                |
| `REBORN_EMBEDDING_BASE_URL` | `https://api.siliconflow.cn/v1` | 否   | 向量化服務位址                                                                                                                                                            | 可選傳入                |
| `REBORN_EMBEDDING_MODEL`    | `BAAI/bge-m3`                   | 否   | 向量化模型                                                                                                                                                                | 可選傳入                |

`REBORN_LLM_STRONG_API_KEY`、`REBORN_LLM_FAST_API_KEY`、`REBORN_LLM_FALLBACK_API_KEY` 出現在 env 範本和 compose 檔案裡，
但隨倉庫的 `ai/configs/config.yaml` 沒有對應的佔位符（只在註解裡給了寫法），所以單獨設定它們不起作用：
要先在設定檔的 `llm.strong` / `llm.fast` / `llm.fallback` 段裡加上 `api_key: ${LLM_STRONG_API_KEY:}` 這樣的一行。

## 6. monitor 與 job {#monitor-job}

| 變數                                                      | 預設 | 必填            | 作用                         | compose                                              |
| --------------------------------------------------------- | ---- | --------------- | ---------------------------- | ---------------------------------------------------- |
| `REBORN_BUS_USER_MONITOR` / `REBORN_BUS_PASSWORD_MONITOR` | 空   | NATS 開認證時是 | monitor 的 NATS 使用者與密碼 | 使用者固定 `monitor`，密碼取 `NATS_PASSWORD_MONITOR` |
| `REBORN_BUS_USER_JOB` / `REBORN_BUS_PASSWORD_JOB`         | 空   | NATS 開認證時是 | job 的 NATS 使用者與密碼     | 使用者固定 `job`，密碼取 `NATS_PASSWORD_JOB`         |

作業執行節點（job 的 `runner` 角色，單獨部署，`agent-install.sh job-runner` 產生）：

| 變數                       | 預設 | 必填 | 作用                                                                                                                      |
| -------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| `REBORN_RUNNER_ENGINE_URL` | 空   | 是   | 引擎的節點接入位址（引擎的 8051 連接埠）                                                                                  |
| `REBORN_RUNNER_TOKEN`      | 空   | 是   | 節點接入權杖，格式 `<節點 ID>.<金鑰>`                                                                                     |
| `REBORN_RUNNER_WORK_DIR`   | 空   | 是   | 工作目錄。SSH 密碼會短暫落在裡面，建議 tmpfs；一個目錄只給一個節點程序用。`agent-install.sh` 預設給 `/dev/shm/reborn-job` |

## 7. cicd（持續交付） {#cicd}

引擎（`engine` 角色；compose 的 `cicd` profile、二進位的 `--with-cicd`、Helm 的 `cicd.enabled`）：

| 變數                                                                                      | 預設                                | 必填            | 作用                                                                                                                                                  | compose                                        |
| ----------------------------------------------------------------------------------------- | ----------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `REBORN_SERVER_INTERNAL_KEY`                                                              | 空                                  | 用調試終端時是  | 與 core 的 `REBORN_CICD_INTERNAL_KEY` 同一個值，至少 32 位元組，按指紋核對。空 = 調試終端停用。二進位安裝寫在 `cicd.env` 裡                           | 取 `REBORN_CICD_INTERNAL_KEY`                  |
| `REBORN_SERVER_ADVERTISE_ADDR`                                                            | 空 = `http://<主機名>:<監聽連接埠>` | 否              | core 回連本實例的位址（調試終端用）。主機名解析不了時要顯式填；多實例時每個實例填自己的。二進位安裝在 `cicd.env` 裡寫 `http://127.0.0.1:8080`         | 固定 `http://cicd:8080`                        |
| `REBORN_SERVER_HTTP_ADDR`                                                                 | `0.0.0.0:8080`                      | 否              | 監聽位址（只有 `/healthz` 與 `/metrics`）。引擎與執行節點同機執行時給其中一個換連接埠，安裝腳本給執行節點寫 `127.0.0.1:8082`                          | 未傳入                                         |
| `REBORN_CICD_CACHE_DIR`                                                                   | `/tmp/reborn-cicd-cache`            | 否              | 依賴快取與產物的本機目錄（設定 `engine.cache.driver: local` 時使用）。要放在持久化的硬碟上；二進位安裝在 `cicd.env` 裡寫 `/var/lib/reborn/cicd/cache` | 固定 `/app/cache`（磁碟區 `cicdcache`）        |
| `REBORN_ENGINE_CACHE_S3_ENDPOINT` / `_REGION` / `_BUCKET` / `_ACCESS_KEY` / `_SECRET_KEY` | 空                                  | S3 快取驅動時是 | 多實例時把快取放到 S3 相容物件儲存；驅動本身要在設定檔裡改成 `s3`                                                                                     | 可選傳入                                       |
| `REBORN_BUS_USER_CICD` / `REBORN_BUS_PASSWORD_CICD`                                       | 空                                  | NATS 開認證時是 | cicd 的 NATS 使用者與密碼                                                                                                                             | 使用者固定 `cicd`，密碼取 `NATS_PASSWORD_CICD` |

執行節點（`runner` 角色，單獨部署，`agent-install.sh cicd-runner` 產生）：

| 變數                                | 預設                               | 必填 | 作用                                                                                          |
| ----------------------------------- | ---------------------------------- | ---- | --------------------------------------------------------------------------------------------- |
| `REBORN_CICD_RUNNER_ENGINE_URL`     | 空                                 | 是   | 引擎的節點接入位址（引擎的 8081 連接埠）                                                      |
| `REBORN_CICD_RUNNER_TOKEN`          | 空                                 | 是   | 節點接入權杖，格式 `<節點 ID>.<金鑰>`                                                         |
| `REBORN_CICD_RUNNER_WORK_DIR`       | 空                                 | 是   | 工作目錄（克隆程式碼、建置產物）。`agent-install.sh` 預設給 `/var/lib/reborn/cicd-runner`     |
| `REBORN_CICD_RUNNER_EXECUTOR`       | `docker`                           | 否   | 執行器：`docker`（每個作業在本機容器裡跑）或 `kubernetes`（節點跑在叢集內，每個作業一個 Pod） |
| `REBORN_CICD_RUNNER_K8S_NAMESPACE`  | 空 = ServiceAccount 所在的命名空間 | 否   | `kubernetes` 執行器建立作業 Pod 的命名空間                                                    |
| `REBORN_CICD_RUNNER_K8S_KUBECONFIG` | 空 = 叢集內模式                    | 否   | `kubernetes` 執行器用的 kubeconfig                                                            |

### telemetry（日誌鏈路資料面） {#telemetry}

選用組件（compose 的 `telemetry` profile、二進位的 `--with-telemetry`、Helm 的 `telemetry.enabled`），預設不部署，說明見 components.md（見安裝包內的 `deploy/docs/components.md`） 第 8 節。它沒有自己專有的環境變數，只讀下面三個，都與其他服務共用：

| 變數                            | 預設 | 必填 | 作用                                                                                                                                                                                            | compose    |
| ------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `REBORN_TELEMETRY_INTERNAL_KEY` | 空   | 是   | 與 core 的同名變數是同一個值，至少 32 位元組，按指紋核對。空或不足 32 位元組時服務照常啟動，但拒絕全部請求（日誌裡有 `server.internal_key is missing`）。輪替時兩邊同時寫成 `新,舊`（逗號分隔） | 可選傳入   |
| `REBORN_DATA_DATABASE_SOURCE`   | 空   | 是   | 見第 2 節。它只讀資料來源、範圍規則等設定表，只寫資料來源探活結果；生產環境可以單獨給它換成 `telemetry_plane_role` 的成員帳號                                                                   | 同其他服務 |
| `REBORN_NOTIFY_MASTER_KEY`      | 空   | 是   | 見第 2 節。資料來源的憑據由 core 加密保存，它用主金鑰解開後連線後端                                                                                                                             | 同其他服務 |

它不接事件匯流排。監聽位址（預設 `0.0.0.0:8090`）、對外位址策略 `outbound` 等只能在設定檔裡改，見第 10 節。

兩類執行節點的 env 檔案裡還有一行 `SERVER_ROLES=runner`（`agent-install.sh` 寫入）。並發數、標籤、映像檔拉取策略等其他選項沒有環境變數，在節點上的設定檔 `runner` 段裡改（`/opt/reborn/agents/<類型>/configs/config.yaml`）。

### provision（資源編排） {#provision}

可選組件，部署辦法見 components.md（見安裝包內的 `deploy/docs/components.md`）第 9 節。一個二進位檔兩種角色。

執行引擎（`engine` 角色）沒有自己專有的環境變數，只讀下面兩個，都與其它服務共用：

| 變數                          | 預設 | 必填 | 作用                                                                                                                                           |
| ----------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `REBORN_DATA_DATABASE_SOURCE` | 空   | 是   | 見第 2 節。生產環境可以單獨給它換成 `provision_engine_role` 的成員帳號。必須直連 PostgreSQL；資料庫要先遷移到最新（這一版的引擎要求至少 0197） |
| `REBORN_NOTIFY_MASTER_KEY`    | 空   | 是   | 見第 2 節。雲端帳號憑證、敏感變數、狀態檔案都用它加密；沒有它引擎不啟動                                                                        |

執行節點協定埠（8101，上面傳輸節點令牌、雲端憑證明文與狀態檔案）怎麼監聽，三個可選項：

| 變數                             | 預設           | 必填 | 作用                                                                                                                               |
| -------------------------------- | -------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `REBORN_SERVER_RUNNER_ADDR`      | `0.0.0.0:8101` | 否   | 監聽位址。二進位部署的安裝腳本寫成 `127.0.0.1:8101`（只給本機的節點用）；compose 容器裡保持預設，由 `ports` 決定發佈到主機的哪裡   |
| `REBORN_SERVER_RUNNER_CERT_FILE` | 空             | 否   | TLS 憑證（PEM）的路徑，與下一項成對。設了就以 TLS 監聽                                                                             |
| `REBORN_SERVER_RUNNER_KEY_FILE`  | 空             | 否   | TLS 私鑰（PEM）的路徑。沒有憑證時是明文監聽（映像檔 / 安裝包裡的設定寫了 `allow_plaintext: true`），所以只應開放在本機或可信網路內 |

執行節點（`runner` 角色，單獨部署；`scripts/agent-install.sh provision-runner` 會把下面這些寫進 `/etc/reborn/provision-runner.env`）：

| 變數                                        | 預設           | 必填         | 作用                                                                                                                                                                           |
| ------------------------------------------- | -------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `REBORN_PROVISION_RUNNER_ENGINE_URL`        | 空             | 是           | 執行引擎的節點協定位址，如 `https://provision-engine.example.com:8101`。用 `http://` 連非本機位址時節點照常啟動，但會在日誌裡告警：接入權杖、雲端憑證與狀態檔都走這條連線      |
| `REBORN_PROVISION_RUNNER_TOKEN`             | 空             | 是           | 接入權杖（`<節點 ID>.<密鑰>`），在介面的「資源編排 → 執行節點」登記或重設節點時取得                                                                                            |
| `REBORN_PROVISION_RUNNER_WORKDIR`           | 空             | 是           | 工作目錄。執行期間裡面有雲端憑證與狀態檔案，建議 tmpfs；一個目錄只給一個節點處理程序用                                                                                         |
| `REBORN_PROVISION_RUNNER_CONTAINER_IMAGE`   | 空             | 容器方式必填 | 執行映像檔，必須按摘要固定：`名字@sha256:…`。官方映像檔是 `ghcr.io/lanyulei/reborn/provision-executor:<版本>`（內含 OpenTofu 與 provider），安裝腳本會把它拉到本機並解析出摘要 |
| `REBORN_PROVISION_RUNNER_PROXY_LISTEN`      | 空             | 容器方式必填 | 狀態轉發口監聽的本機 IP，執行容器要能存取到它。通常是容器網橋的閘道位址（docker 的 docker0 是 `172.17.0.1`），安裝腳本自動取得                                                 |
| `REBORN_PROVISION_RUNNER_PROXY_ADVERTISE`   | 同上一項       | 否           | 執行容器裡存取轉發口用的主機名稱或 IP。上一項是 `0.0.0.0` 一類的未指定位址時必填                                                                                               |
| `REBORN_PROVISION_RUNNER_PROVIDER_MIRROR`   | 空             | 否           | 執行器眼裡的 provider 檔案系統映像目錄。官方執行映像檔裡是 `/opt/reborn/provider-mirror`：設定後只從它安裝 provider，不存取外網                                                |
| `REBORN_PROVISION_RUNNER_CONTAINER_RUNTIME` | `docker`       | 否           | 容器執行環境的指令（`docker` / `podman` / `nerdctl`），要在節點的 `PATH` 裡                                                                                                    |
| `REBORN_PROVISION_RUNNER_CONTAINER_NETWORK` | `bridge`       | 否           | 執行容器的網路，要能存取雲端介面與上面的轉發口位址                                                                                                                             |
| `REBORN_PROVISION_RUNNER_CONTAINER_MEMORY`  | `2g`           | 否           | 執行容器的記憶體上限                                                                                                                                                           |
| `REBORN_PROVISION_RUNNER_CA_FILE`           | 系統根憑證     | 否           | 校驗引擎 TLS 憑證的 CA 檔案（PEM）。引擎用私有 CA 簽發憑證時填                                                                                                                 |
| `REBORN_SERVER_HTTP_ADDR`                   | `0.0.0.0:8100` | 否           | 節點自己也有一個只有 `/healthz`、`/livez`、`/metrics` 的監聽。節點與引擎裝在同一台機器時兩種角色都會監聽 8100，安裝腳本給節點寫的是 `127.0.0.1:8102`                           |

執行映像檔與 provider（離線環境）：

- 節點不在執行時下載 OpenTofu 與 provider，兩者都在執行映像檔裡。映像檔由 `scripts/build-images.sh --only provision-executor` 建置（發佈流水線也呼叫它）：OpenTofu 按版本號與 SHA256 下載（`Dockerfile.provision-executor` 頂部的建置參數），provider 按 `docker/provision-executor/.terraform.lock.hcl` 下載並核對校驗和，放進映像檔的 `/opt/reborn/provider-mirror`。建置機要能存取 GitHub 與 `registry.opentofu.org`（後者只用來查詢 provider 的下載位址與校驗和）；下載支援斷點續傳。
- 預設帶的是阿里雲（`registry.opentofu.org/aliyun/alicloud`）與騰訊雲（`registry.opentofu.org/tencentcloudstack/tencentcloud`）兩個 provider 的目前版本。看一個映像檔裡帶了什麼：`docker run --rm --entrypoint cat <映像檔> /opt/reborn/provider-mirror/PROVIDERS.txt`。範本的「允許的 provider」只能填映像檔裡有的，否則執行時 `tofu init` 失敗。
- 要加別的 provider 或換版本：改 `docker/provision-executor/providers.tf`，在同一目錄用 OpenTofu 重新產生鎖定檔（`rm .terraform.lock.hcl && tofu init`，它會經註冊中心的簽章核對 provider）並把兩份檔案一起提交；重建映像檔，然後在各節點機器上重跑 `agent-install.sh provision-runner` 換成新的摘要。升級 OpenTofu：改 `TOFU_VERSION` 與兩個 `TOFU_SHA256_*`（取自 OpenTofu 發佈頁的 `SHA256SUMS`）。
- 內網環境：把發佈的執行映像檔同步到私有倉庫（`docker pull` + `docker tag` + `docker push`），裝節點時 `--executor-image <私有倉庫>/provision-executor:<版本>`。節點機器不能存取任何映像檔倉庫時，在能存取的機器上 `docker save`，拷到節點機器 `docker load`，再 `--executor-image '名字@sha256:…'`。

並發數、收尾寬限、單次執行內對雲端介面的並行度等其餘選項沒有環境變數，在設定檔裡改，見第 10 節。

## 8. 容器平台 Agent {#k8s-agent}

`k8s/cmd/agent`，變數由程序直接讀取，沒有設定檔。除註冊權杖只能走環境變數外，其餘各項也可以用對應的命令列參數給（`--server-url`、`--kubeconfig`、`--state-dir`、`--namespace`、`--ca-file`、`--insecure-skip-verify`）。
`agent-install.sh k8s-agent` 產生的是中繼模式（Agent 跑在叢集外的轉發節點上，用 kubeconfig 連目標叢集）；叢集內模式用平台產生的安裝命令。

| 變數                          | 預設            | 作用                                            |
| ----------------------------- | --------------- | ----------------------------------------------- |
| `REBORN_SERVER_URL`           | 空              | 資料面隧道入口位址                              |
| `REBORN_REGISTER_TOKEN`       | 空              | 註冊權杖                                        |
| `REBORN_KUBECONFIG`           | 空 = 叢集內模式 | 中繼模式下目標叢集的 kubeconfig                 |
| `REBORN_STATE_DIR`            | 空              | 中繼模式下保存 Agent 權杖的目錄（中繼模式必填） |
| `REBORN_NAMESPACE`            | `reborn-system` | 叢集內模式下保存 Agent 權杖 Secret 的命名空間   |
| `REBORN_CA_FILE`              | 空 = 系統根憑證 | 驗證隧道入口的 CA                               |
| `REBORN_INSECURE_SKIP_VERIFY` | 空              | `true` = 不驗證隧道入口憑證，只用於開發         |

## 9. 部署腳本專用 {#deploy-scripts}

### compose（`deploy/compose/.env`） {#compose}

這些不是服務的設定，而是 compose 檔案與腳本用的。必填，`install.sh compose` 首次執行時自動產生：

| 變數                                                                                                                                      | 作用                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `POSTGRES_PASSWORD`                                                                                                                       | 資料庫超級使用者 postgres 的密碼，全部服務用它連庫。只在資料卷首次初始化時生效，之後改這裡不會改庫裡的密碼 |
| `REBORN_NOTIFY_MASTER_KEY`、`REBORN_SECURITY_JWT_SECRET`、`REBORN_K8S_INTERNAL_KEY`、`REBORN_AI_INTERNAL_KEY`、`REBORN_CICD_INTERNAL_KEY` | 見前文                                                                                                     |
| `NATS_PASSWORD_CORE`、`NATS_PASSWORD_MONITOR`、`NATS_PASSWORD_JOB`、`NATS_PASSWORD_CICD`                                                  | 各服務的 NATS 密碼，同時交給 nats 容器和對應服務。須以字母開頭、只含字母數字                               |
| `NATS_PASSWORD_BUSCTL`                                                                                                                    | 維運工具 `kit/cmd/busctl` 的 NATS 帳號密碼                                                                 |

可選：

| 變數                                                                                     | 預設                                     | 作用                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REBORN_HTTP_PORT`                                                                       | `80`                                     | 對宿主機發布的連接埠（唯一入口）                                                                                                                                                                                                                                                                                                  |
| `REBORN_HTTP_BIND`                                                                       | `0.0.0.0`                                | 綁定的網路卡位址                                                                                                                                                                                                                                                                                                                  |
| `COMPOSE_PROFILES`                                                                       | 空                                       | 開啟的選用組件，逗號分隔：`cicd`（持續交付引擎）、`telemetry`（日誌鏈路資料面）、`observability`（Prometheus）                                                                                                                                                                                                                    |
| `REBORN_IMAGE_PREFIX`                                                                    | `ghcr.io/lanyulei/reborn`                | 映像檔名前綴。拉取時是映像倉庫裡的名字（拉不到 ghcr.io 時換成鏡像站 / 自己的倉庫）；從原始碼建置時是本機映像檔的名字                                                                                                                                                                                                              |
| `REBORN_VERSION`                                                                         | `latest`（部署包安裝時自動填包的版本）   | 映像檔版本號；生產請寫固定版本                                                                                                                                                                                                                                                                                                    |
| `GOPROXY`                                                                                | `https://proxy.golang.org,direct`        | 建置時的 Go 模組代理                                                                                                                                                                                                                                                                                                              |
| `NPM_REGISTRY`                                                                           | `https://registry.npmjs.org`             | 建置時的 npm 套件源                                                                                                                                                                                                                                                                                                               |
| `ALPINE_MIRROR`                                                                          | 空                                       | 建置時的 apk 鏡像站主機名稱                                                                                                                                                                                                                                                                                                       |
| `BUILD_HTTP_PROXY`、`BUILD_HTTPS_PROXY`、`BUILD_NO_PROXY`                                | 空                                       | 建置時的 HTTP 代理，不進映像檔、不影響執行                                                                                                                                                                                                                                                                                        |
| `GO_IMAGE`、`RUNTIME_IMAGE`、`NODE_IMAGE`、`NGINX_IMAGE`、`POSTGRES_IMAGE`、`NATS_IMAGE` | 見範本                                   | 基礎映像檔，走私有倉庫或鏡像站時改                                                                                                                                                                                                                                                                                                |
| `TZ`                                                                                     | `Asia/Shanghai`                          | 容器時區，也是資料庫工作階段時區                                                                                                                                                                                                                                                                                                  |
| `POSTGRES_MAX_CONNECTIONS`                                                               | `200`                                    | PostgreSQL 最大連線數。七個服務各一個實例時最多約佔 165 條：連線池上限合計 128（notify 32，其餘各 16）、每實例 1 條心跳連線、選主鎖的專用連線約 20 條，另留 10 條給遷移與人工連線；開啟 cicd 後約 185 條，再開啟 telemetry 約 200 條（兩個都開時請調到 220 以上）。每多一個實例再加 17 條（notify 33 條），要多實例部署先把它調大 |
| `POSTGRES_SHARED_BUFFERS`                                                                | `256MB`                                  | PostgreSQL 共享緩衝區                                                                                                                                                                                                                                                                                                             |
| `PROMETHEUS_PORT`、`PROMETHEUS_RETENTION`、`PROMETHEUS_IMAGE`                            | `9090`、`15d`、`prom/prometheus:v3.16.0` | 選用的自監控（profile `observability`）：連接埠只綁定宿主機的回環位址，資料保留 15 天                                                                                                                                                                                                                                             |

首次執行 `install.sh compose` 產生 `.env` 時，下面這些非金鑰項可以在命令前用環境變數帶入（之後直接改 `.env`）：
`REBORN_HTTP_PORT`、`REBORN_HTTP_BIND`、`REBORN_IMAGE_PREFIX`、`REBORN_VERSION`、`COMPOSE_PROFILES`、`GOPROXY`、`NPM_REGISTRY`、`ALPINE_MIRROR`、`BUILD_HTTP_PROXY`、`BUILD_HTTPS_PROXY`、`BUILD_NO_PROXY`、六個基礎映像檔變數、`TZ`。

腳本開關（執行腳本時在命令前設定，不寫進 `.env`）：

| 變數                                          | 預設                                                   | 作用                                                                                                                            |
| --------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `REBORN_PROJECT`                              | `reborn`                                               | compose 專案名稱。同機另起一套時換名字，資料卷隨專案名稱隔離                                                                    |
| `REBORN_ENV_FILE`                             | `deploy/compose/.env`                                  | env 檔案路徑                                                                                                                    |
| `REBORN_PULL` / `REBORN_BUILD`                | 都不設                                                 | `REBORN_PULL=1` 拉取發布好的映像檔；`REBORN_BUILD=1` 從原始碼建置（缺原始碼自動克隆）。都不設時本機有兩份原始碼就建置，否則拉取 |
| `REBORN_WAIT`                                 | `300`                                                  | 等待服務健康的秒數，逾時後腳本列印沒就緒的服務與它最近的日誌並失敗                                                              |
| `REBORN_BACKEND_DIR`、`REBORN_FRONTEND_DIR`   | 自動查找                                               | 原始碼目錄。預設：前端取 `deploy/` 的上一級，後端在各級上層目錄裡找 `reborn-backend` / `backend`，最後看 `deploy/.src/`         |
| `REBORN_REF`                                  | 部署包的版本標籤，否則預設分支                         | 自動克隆原始碼時檢出的分支 / 標籤                                                                                               |
| `REBORN_BACKEND_REPO`、`REBORN_FRONTEND_REPO` | GitHub 上的兩個倉庫                                    | 自動克隆的來源（fork、鏡像站）                                                                                                  |
| `REBORN_RELEASE_BASE`                         | `https://github.com/lanyulei/reborn-frontend/releases` | 下載安裝包 / 解析最新版本的發布頁（代理、鏡像站、fork）                                                                         |
| `REBORN_CHART`                                | `oci://ghcr.io/lanyulei/charts/reborn`                 | `helm-install.sh --oci` 用的 Chart 位址                                                                                         |
| `REBORN_NO_FETCH`                             | `0`                                                    | `1` = 缺原始碼時直接報錯，不自動克隆                                                                                            |
| `BACKUP_INCLUDE_ENV`                          | `1`                                                    | `0` = `compose-backup.sh` 不把 `.env` 複製進備份目錄                                                                            |
| `RESTORE_BUILD`                               | `0`                                                    | `1` = `compose-restore.sh` 先準備映像檔（拉取或建置，規則同 `REBORN_PULL` / `REBORN_BUILD`）                                    |
| `REBORN_HOME`                                 | `./reborn-deploy`                                      | 只對 `get.sh` 有效：部署包解到哪裡                                                                                              |
| `REBORN_VERSION`                              | 最新發布                                               | `get.sh` 下載哪個版本的部署包；首次產生 `.env` 時也會寫進去。升級用腳本的 `--version`                                           |
| `REBORN_AGENT_TOKEN`                          | 空                                                     | `agent-install.sh` 的權杖，代替 `--token`（不留在 shell 歷史裡）                                                                |

### 二進位 {#binary}

| 變數                 | 預設          | 作用                                          |
| -------------------- | ------------- | --------------------------------------------- |
| `REBORN_PREFIX`      | `/opt/reborn` | 安裝目錄（等價於 `--prefix`）                 |
| `REBORN_WAIT`        | `300`         | 每個服務等 `/healthz` 就緒的秒數              |
| `BACKUP_INCLUDE_ENV` | `1`           | `0` = `binary-backup.sh` 不複製 `/etc/reborn` |

本機開發專用：`DEV_PG_PASSWORD`、`DEV_PG_PORT`、`DEV_NATS_PORT`、`DEV_NATS_HTTP_PORT`（`backend/deploy/docker-compose.dev.yml` 的密碼與連接埠），
`SERVICES`（`make dev-run` 起哪些服務），`TEST_DATABASE_SOURCE`（整合測試庫，預設由開發庫 DSN 把庫名換成 `reborn_test` 得到）。

## 10. 只能在設定檔裡改的項 {#file-only}

映像檔與安裝包裡帶的是倉庫裡的 `configs/config.yaml`，也就是開發設定。上生產前請留意下面幾項，它們沒有環境變數（具體建議見 production.md（見安裝包內的 `deploy/docs/production.md`））：

- 對外位址策略 `outbound`（core、notify、cmdb、monitor、k8s、ai、telemetry 各有一段）：開發設定把 `allow_private` 與 `allow_loopback` 都開啟了。
- job 的 `server.runner.allow_plaintext`、cicd 的 `server.runner.allow_plaintext`、k8s 的 `server.tunnel.allow_plaintext`：開發設定允許明文，生產應配置憑證。
- 上傳檔案的儲存驅動 `data.upload.driver`（`local` / `s3`）及 S3 的 endpoint、bucket；cicd 的 `engine.cache.driver`（`local` / `s3`，留空 = 關閉依賴快取）。每個上傳檔案記錄自己的驅動，切換後舊檔案仍按原驅動讀取：切到 `s3` 後本地上傳目錄要保留，切回 `local` 後 S3 設定也要保留。
- 模型接入點與模型名（`ai/configs/config.yaml` 的 `llm`）、各類逾時、保留期、並發數。

### 改法 {#file-only-edit}

| 部署    | 做法                                                                                                                  |
| ------- | --------------------------------------------------------------------------------------------------------------------- |
| Helm    | 各服務的 `configOverride`，整份替換映像檔裡的設定檔                                                                   |
| compose | 加一個覆蓋檔案，把改好的設定掛到容器的 `/app/configs/config.yaml`                                                     |
| 二進位  | 改 `/opt/reborn/current/configs/<服務>/config.yaml`。升級會換成新包裡的檔案，升級後要重新改一遍，或改原始碼後重新打包 |

設定檔裡的時長一律寫成秒（如 `900s`、`15552000s`），不支援 `15m`、`180d` 這類簡寫。改完重新啟動對應的服務。

### 資料保留期一覽 {#retention}

過期資料由各服務背景定期清理，刪除後無法復原。縮短保留期之前先確認備份。

| 服務      | 設定鍵                                                      | 預設      | 管的資料                                                           | 永久保留 |
| --------- | ----------------------------------------------------------- | --------- | ------------------------------------------------------------------ | -------- |
| core      | `data.audit_retention.operation_log`                        | 180 天    | 操作日誌                                                           | `0s`     |
| core      | `data.audit_retention.login_log`                            | 180 天    | 登入日誌                                                           | `0s`     |
| core      | `data.audit_retention.config_change`                        | 365 天    | 稽核中心的變更記錄（所有模組）                                     | `0s`     |
| core      | `knowledge.search_log_retention`                            | 90 天     | 知識庫檢索日誌                                                     | —        |
| core      | `knowledge.ingest_job_retention`                            | 30 天     | 已結束的知識庫檔案匯入任務                                         | `0s`     |
| core      | `oncall.deleted_schedule_shift_retention`                   | 30 天     | 已刪除值班表的班次                                                 | `0s`     |
| core      | `cost.line_retention`                                       | 永久      | 成本管理的帳單明細（按資源、按天的行；按天彙總與報表不受影響）     | `0s`     |
| cmdb      | `sync.maintenance.history_retention`                        | 365 天    | 資源實例變更歷史                                                   | `0s`     |
| cmdb      | `sync.maintenance.run_retention`                            | 180 天    | 同步任務與執行記錄（每個採集源最近一次執行始終保留）               | `0s`     |
| k8s       | `plane.audit_retention`                                     | 180 天    | 容器操作稽核與終端工作階段記錄                                     | `0s`     |
| job       | `engine.log_retention`                                      | 90 天     | 已結束執行的日誌                                                   | `0s`     |
| provision | `engine.log_retention`                                      | 90 天     | 資源編排已結束執行的日誌與資源進度（狀態版本不隨它清理，永久保留） | `0s`     |
| provision | `engine.audit_retention`                                    | 90 天     | 資源編排從雲端廠商拉取、已有結論的操作稽核事件                     | —        |
| monitor   | `engine.maintenance.alert_retention`                        | 180 天    | 非活躍告警及其通知記錄                                             | `0s`     |
| monitor   | `engine.maintenance.eval_record_retention`                  | 7 天      | 規則的判定記錄                                                     | —        |
| notify    | `pipeline.maintenance.retention.event` / `dispatch` / `dlq` | 各 180 天 | 通知事件、發送任務、死信                                           | —        |
| notify    | `pipeline.maintenance.retention.delivery_log`               | 90 天     | 投遞日誌                                                           | —        |

「—」表示設定檔裡沒有寫明永久保留的寫法，不要填 `0s`。

### 其他常用項 {#misc}

| 服務          | 設定鍵                                                                   | 預設                                            | 作用                                                                                                                                                                                                                                                                                                                   |
| ------------- | ------------------------------------------------------------------------ | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| core          | `security.jwt.access_ttl` / `refresh_ttl`                                | `900s` / `604800s`                              | 存取權杖與重新整理權杖的有效期（15 分鐘 / 7 天）                                                                                                                                                                                                                                                                       |
| core          | `security.jwt.issuer`                                                    | `reborn`                                        | 權杖簽發方識別。改它會讓已簽發的全部權杖立即失效，使用者重新登入                                                                                                                                                                                                                                                       |
| core          | `k8s.agent.server_url` / `k8s.agent.image`                               | 空                                              | 容器平台 Agent 隧道入口的對外位址（所有叢集都要能存取到）與 Agent 映像檔                                                                                                                                                                                                                                               |
| core          | `k8s.kubeconfig.server_url` / `max_ttl`                                  | 空 / `604800s`                                  | 寫進限時 kubeconfig 的平台對外位址（留空由前端按當前站點位址拼接）；限時 kubeconfig 的最長有效期，上限 7 天。叢集終端也用 `server_url` 作為叢集存取平台的位址：留空時只有單獨填了「平台訪問位址」的叢集能用叢集終端。http 與 https 都可以；http 時終端的工作階段憑據在工具容器組與平台之間明文傳輸，生產環境建議 https |
| core          | `k8s.kubeconfig.ca_cert`                                                 | 空                                              | 平台對外位址的 CA 憑證（PEM）。平台用內部 CA 簽發的憑證時填寫，會寫進限時 kubeconfig 和叢集終端的 kubeconfig；公共 CA 簽發的憑證不用填                                                                                                                                                                                 |
| core          | `k8s.shell.image`                                                        | 空 = `ghcr.io/lanyulei/reborn/k8s-shell:latest` | 叢集終端的工具映像檔（`build-images.sh` 會建置，映像檔名 `<prefix>/k8s-shell`）。叢集拉不到官方映像檔時，把它同步到內網倉庫後填在這裡；也可以在「編輯集群」裡按叢集單獨指定                                                                                                                                            |
| core          | `k8s.allowed_origins`                                                    | `["localhost:8000"]`                            | Web 終端的 WebSocket 額外允許的 Origin 主機（同源始終允許）                                                                                                                                                                                                                                                            |
| core          | `monitor.ci_match_attrs`                                                 | `["ip"]`                                        | 可用於「告警關聯資源」的資源屬性（欄位編碼）                                                                                                                                                                                                                                                                           |
| core          | `monitor.engine_notify_roles`                                            | 空 = 全部可用的超級管理員                       | 平台自監控通知（資料來源持續不可用、規則持續評估失敗）的收件角色編碼                                                                                                                                                                                                                                                   |
| core          | `cmdb.env_strict`                                                        | `false`                                         | 環境字典的嚴格模式：`true` 時資源（新建 / 編輯 / 匯入 / 批次編輯）與採集源的「環境」必須是模型管理「環境」頁籤裡啟用的項，否則 400 `CMDB_ENV_UNKNOWN`；容器叢集不受約束。預設字典只作候選項。升級時存量的環境標識已回填進字典                                                                                          |
| cmdb          | `sync.scheduler.stale_multiplier`                                        | `3`                                             | 資源連續多少個同步週期沒有被同步到即標記為「陳舊」                                                                                                                                                                                                                                                                     |
| cmdb          | `sync.scheduler.stale_notify_cycles`                                     | `0`                                             | 資源連續多少個同步週期沒有被同步到即給負責人發 `cmdb.ci.stale` 通知，之後每滿這麼多週期再提醒一次；`0` = 不發。小於 `stale_multiplier` 時按 `stale_multiplier` 計                                                                                                                                                      |
| k8s           | `plane.workload_guard`                                                   | `off`                                           | `enforce` = 非叢集管理員經平台建立或更新工作負載時，拒絕特權容器、hostPath 卷、主機網路等危險配置（403）                                                                                                                                                                                                               |
| k8s           | `plane.max_file_mb`                                                      | `100`                                           | 容器檔案傳輸的單次大小上限（MB）                                                                                                                                                                                                                                                                                       |
| k8s           | `plane.inspection_interval` / `inspection_disabled`                      | `86400s` / `false`                              | 定時巡檢間隔；`true` = 只保留手動觸發                                                                                                                                                                                                                                                                                  |
| job           | `runner.capacity`                                                        | `2`                                             | 一個作業執行節點同時執行的任務數（在節點上的設定檔裡改）                                                                                                                                                                                                                                                               |
| core          | `provision.plan_ttl`                                                     | `86400s`                                        | 資源編排：變更計畫的有效期，產生後超過它沒有執行即過期（10 分鐘到 7 天）                                                                                                                                                                                                                                               |
| core          | `provision.permit_ttl`                                                   | `86400s`                                        | 資源編排：銷毀許可的預設有效期（申請時可另行指定，至多 7 天）                                                                                                                                                                                                                                                          |
| core          | `provision.cooling`                                                      | `1800s`                                         | 資源編排：生產環境整棧銷毀核准後的冷靜期，須小於 `plan_ttl`                                                                                                                                                                                                                                                            |
| core          | `provision.run_timeout`                                                  | `7200s`                                         | 資源編排：一次執行的最長時限（1 分鐘到 24 小時）。範本版本發布時可以自訂時限，自訂的優先於這一項                                                                                                                                                                                                                       |
| core          | `provision.blast_count` / `blast_percent`                                | `5` / `30`                                      | 資源編排：一次銷毀或替換的資源超過這麼多個，或棧內不少於 10 個資源時超過這個百分比，計畫要升級審批                                                                                                                                                                                                                     |
| core          | `provision.warn_resources` / `max_resources`                             | `200` / `500`                                   | 資源編排：執行後棧內資源數超過前者給出提示；會新增資源且超過後者則攔截                                                                                                                                                                                                                                                 |
| core          | `provision.protected_types`                                              | 內建清單                                        | 資源編排：任何環境裡都受保護的有狀態資源類型（銷毀或替換需要銷毀許可）。內建清單未逐個對照 provider 核實，上線前請校對後覆蓋                                                                                                                                                                                           |
| core          | `provision.deletion_guard_attrs`                                         | `deletion_protection`、`delete_protection`      | 資源編排：雲端刪除保護屬性的名稱。新建有狀態資源時這些屬性為 false，生產環境攔截，其它環境提示                                                                                                                                                                                                                         |
| core          | `provision.check_interval`                                               | `3600s`                                         | 資源編排：定時唯讀核對的間隔（5 分鐘到 30 天），每個有資源、沒有進行中執行的堆疊距上次核對超過它即由平台提交一次核對；`0s` = 關閉定時核對（稽核日誌等事件觸發的核對不受影響）                                                                                                                                          |
| core          | `provision.check_max_queued`                                             | `20`                                            | 資源編排：平台自己發起、仍在排隊的核對執行達到這麼多時暫不再提交（1 到 1000），免得灌滿執行節點的佇列                                                                                                                                                                                                                  |
| core          | `provision.orphan_grace`                                                 | `1800s`                                         | 資源編排：稽核日誌裡平台身分建立的資源，在所屬執行結束後過了這麼久仍不在狀態裡才記為孤兒資源（1 分鐘到 24 小時）                                                                                                                                                                                                       |
| core          | `provision.require_audit`                                                | `false`                                         | 資源編排：為真時，沒有接入操作稽核日誌的雲端帳號不能用來新建資源堆疊，它名下的堆疊也不能提交變更計畫（銷毀、回滾與唯讀核對不受限）。預設關閉，保持升級前的行為                                                                                                                                                         |
| core          | `provision.inventory_fallback_off`                                       | `false`                                         | 資源編排：為真時關閉「登記兜底」。預設開著：雲端帳號沒有關聯資源管理的雲採集源時，平台為它建一個推送型採集來源（「资源编排 · <帳號名>」），執行之後把堆疊管著的資源清單寫進去                                                                                                                                          |
| provision     | `engine.audit_interval`                                                  | `60s`                                           | 資源編排：執行引擎拉取雲端操作稽核日誌的週期，只拉開了「接入稽核日誌」的雲端帳號                                                                                                                                                                                                                                       |
| core          | `provision.taggable_types`                                               | 內建清單                                        | 資源編排：支援打標籤的資源類型。計畫裡這些類型的資源被新建、修改、替換卻沒有設定標籤即攔截；清單外的類型只在「設了標籤卻沒帶棧標籤」時攔截。內建清單涵蓋阿里雲、騰訊雲的常見類型，未逐個對照 provider 核實，上線前校對後覆蓋                                                                                           |
| provision     | `server.runner.addr`                                                     | `0.0.0.0:8101`                                  | 執行引擎面向執行節點的協定監聽                                                                                                                                                                                                                                                                                         |
| provision     | `server.runner.cert_file` / `key_file` / `allow_plaintext`               | 空 / 空 / `true`                                | 協定監聽的 TLS 憑證與私鑰。沒有憑證時 `allow_plaintext` 為真就明文監聽（映像檔 / 安裝包帶的是開發設定），為假則啟動失敗；憑證、私鑰與監聽位址可用環境變數覆蓋，見第 7 節                                                                                                                                               |
| provision     | `engine.lease`                                                           | `60s`                                           | 執行的租約。執行節點超過它沒有上報即判為失聯，執行記為結果未知，不會重新派發（下限 10 秒）                                                                                                                                                                                                                             |
| provision     | `engine.stop_grace`                                                      | `300s`                                          | 節點收尾寬限。節點失聯後，棧在「執行開始時間 + 執行時限 + 它」之前不允許新的變更；不得小於節點的 `runner.stop_grace`                                                                                                                                                                                                   |
| provision     | `runner.capacity`                                                        | `2`                                             | 一個執行節點同時執行的執行數（在節點上的設定檔裡改，下同）                                                                                                                                                                                                                                                             |
| provision     | `engine.parallelism`                                                     | `10`                                            | 單次執行內執行器對雲端介面的並行度（1 到 64），由平台下發給執行節點。10 是執行器的預設值（不下發）。同一雲端帳號被限流時調低雲端帳號的並行上限，不要調高它                                                                                                                                                             |
| provision     | `runner.executor_path`                                                   | 空 = 在 `PATH` 裡找 `tofu`                      | OpenTofu 可執行檔：容器方式下是執行映像檔裡的路徑                                                                                                                                                                                                                                                                      |
| provision     | `runner.container_runtime` / `container_image`                           | `docker` / 空                                   | 容器執行環境與執行映像檔（內含 OpenTofu 與所需 provider）。映像檔必須按摘要固定（`名字@sha256:…`），容器方式必填；兩者可用環境變數 `REBORN_PROVISION_RUNNER_CONTAINER_RUNTIME` / `_CONTAINER_IMAGE` 覆蓋                                                                                                               |
| provision     | `runner.provider_mirror`                                                 | 空                                              | 執行器眼裡的 provider 檔案系統映像目錄（官方執行映像檔裡是 `/opt/reborn/provider-mirror`）。設定後只從它安裝 provider，不存取外網；環境變數 `REBORN_PROVISION_RUNNER_PROVIDER_MIRROR`                                                                                                                                  |
| provision     | `runner.container_network` / `container_memory` / `container_pids_limit` | `bridge` / `2g` / `512`                         | 執行容器的網路、記憶體上限、處理程序數上限。網路要能存取雲端介面與 `proxy_advertise`                                                                                                                                                                                                                                   |
| provision     | `runner.proxy_listen` / `proxy_advertise`                                | 空 / 同前者                                     | 狀態轉發口監聽的本機 IP（容器方式必填，通常是容器網橋的閘道位址）與容器裡存取它用的主機名稱或 IP。環境變數 `REBORN_PROVISION_RUNNER_PROXY_LISTEN` / `_PROXY_ADVERTISE`                                                                                                                                                 |
| provision     | `runner.allow_no_container`                                              | `false`                                         | `true` = 不用容器，直接以子處理程序執行 OpenTofu。僅限開發                                                                                                                                                                                                                                                             |
| provision     | `runner.ca_file`                                                         | 空 = 系統根憑證                                 | 校驗執行引擎 TLS 憑證的 CA 檔案                                                                                                                                                                                                                                                                                        |
| provision     | `runner.stop_grace` / `drain_timeout`                                    | `300s` / `7200s`                                | 中止一次執行後等 OpenTofu 收尾的時長；處理程序停止時等在途執行結束的時長                                                                                                                                                                                                                                               |
| job           | `runner.strict_host_key`                                                 | `false`                                         | `false` = 首次連線自動記錄主機公鑰，之後公鑰變化即拒絕；`true` = 只連線 `known_hosts` 裡已有公鑰的主機                                                                                                                                                                                                                 |
| cicd          | `runner.capacity`                                                        | `2`                                             | 一個交付執行節點同時執行的作業數（在節點上的設定檔裡改）                                                                                                                                                                                                                                                               |
| cicd          | `runner.debug_retention`                                                 | `3600s`                                         | 失敗作業的工作區保留多久供調試終端使用（docker 執行器）；`0` = 不保留                                                                                                                                                                                                                                                  |
| ai            | `llm.max_concurrent_runs`                                                | `8`                                             | 每個 ai 實例同時進行的對話數上限                                                                                                                                                                                                                                                                                       |
| ai            | `complete.daily_prompt_token_budget` / `daily_completion_token_budget`   | `500000` / `100000`                             | 一次性補全每個呼叫方每日的輸入 / 輸出 token 預算，全部實例共用；超限回傳 429                                                                                                                                                                                                                                           |
| notify / cmdb | `plugin.enabled`                                                         | `false`                                         | 插件執行環境。啟用時必須設定 `trusted_keys`（只載入帶有效簽名的插件包）與 `cgroup_parent`，否則啟動失敗                                                                                                                                                                                                                |
