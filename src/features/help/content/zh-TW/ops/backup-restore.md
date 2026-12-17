<!-- 譯自 zh-CN 版（該檔同步自 deploy/docs/backup-restore.md）；來源檔案變更後譯文需一併更新 -->

# 備份與還原

compose 部署用 `scripts/compose-backup.sh` / `compose-restore.sh`，二進位部署用 `scripts/binary-backup.sh` / `binary-restore.sh`。路徑都相對 `deploy/`。
相關文件：安裝（見安裝包內的 `deploy/docs/install.md`）、[升級](upgrade.md)、[設定參考](configuration.md)。

> [!WARNING]
> 這四個腳本還沒有實際執行過。在依賴它們之前，請先按第 5 節做一次還原演練。

Helm 部署沒有對應的備份腳本，見第 6 節。

## 1. 要備份什麼 {#what-to-backup}

三樣東西缺一不可：

| 內容            | 位置                                                                                                  | 丟了的後果   |
| --------------- | ----------------------------------------------------------------------------------------------------- | ------------ |
| 資料庫 `reborn` | PostgreSQL                                                                                            | 全部業務資料 |
| 上傳目錄        | core 的 `uploads`（compose 是資料卷；二進位在 `/var/lib/reborn/core/uploads`）：系統 logo、頭像、附件 | 已上傳的檔案 |
| 金鑰檔案        | compose：`compose/.env`；二進位：`/etc/reborn/` 整個目錄；Helm：Secret                                | 見下         |

金鑰檔案裡各個金鑰的分量不一樣：

- `REBORN_NOTIFY_MASTER_KEY`（憑據加密主金鑰）不可替代。通知頻道、雲端帳號、叢集權杖、作業憑證、程式碼平台憑據等都用它做 AES-256-GCM 加密後存庫，
  沒有這把金鑰，這些密文解不開，只能在介面上把憑據逐個重新錄入。它的指紋還登記在庫裡的 `system_key_check` 表，各服務啟動時核對，不一致直接啟動失敗。
- `REBORN_K8S_INTERNAL_KEY`、`REBORN_AI_INTERNAL_KEY`、`REBORN_CICD_INTERNAL_KEY`，以及啟用了日誌鏈路資料面時的 `REBORN_TELEMETRY_INTERNAL_KEY` 是服務之間的簽名金鑰，不加密落庫的資料，但同樣按指紋核對：換了值，服務會拒絕啟動。
  真丟了可以補救：停掉相關服務，刪除 `system_key_check` 裡對應的行（`name` 分別是 `k8s_internal`、`ai_internal`、`cicd_internal`、`telemetry_internal`），再用新金鑰先啟動 core（由它重新登記）。
- `REBORN_SECURITY_JWT_SECRET` 丟了可以換新的，代價是全部使用者重新登入。
- `POSTGRES_PASSWORD`（compose）與各 `NATS_PASSWORD_*`：還原到全新環境時用備份裡的值初始化即可；在現有資料卷上換值不會改庫裡已有的密碼。

所以資料庫備份必須和當時的金鑰檔案放在一起保管。只有資料庫、沒有主金鑰的備份是不完整的。

## 2. 備份 {#backup}

compose（服務不用停；postgres 容器必須在執行且健康，本機要有 core 的映像檔，腳本用它起一個臨時容器打包上傳目錄）：

```bash
scripts/compose-backup.sh                 # 輸出到 compose/backups/<專案名>-<YYYYmmdd-HHMMSS>/
scripts/compose-backup.sh /data/backups   # 指定輸出根目錄
```

二進位（root；本機要有 `pg_dump` / `pg_dumpall` / `pg_restore`，版本不低於伺服器）：

```bash
sudo scripts/binary-backup.sh                 # 輸出到 /var/backups/reborn/<YYYYmmdd-HHMMSS>/
sudo scripts/binary-backup.sh /data/backups
```

備份目錄裡有：

| 檔案             | 內容                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `reborn.dump`    | `pg_dump` 自訂格式，資料庫 `reborn` 的全部內容                                                                            |
| `roles.sql`      | 叢集級角色定義，不含密碼（遷移建立的 NOLOGIN 組角色不在庫級備份裡）。連線帳號不是超級使用者時可能匯出失敗，腳本跳過並告警 |
| `uploads.tar.gz` | core 的本地上傳目錄。二進位部署裡 `/var/lib/reborn/core/uploads` 不存在時沒有這個檔案                                     |
| `env.backup`     | compose：當前的 `.env` 檔案；二進位：`/etc/reborn` 整個目錄。權限 600 / 700；`BACKUP_INCLUDE_ENV=0` 時不複製              |

備份目錄按僅屬主可讀寫建立。腳本最後會用 `pg_restore -l` 校驗匯出的歸檔能被讀出，讀不出即報錯；資料庫匯出為空同樣報錯。

沒有備份的內容：

- NATS JetStream 裡在途的事件。
- Prometheus 的資料（選用的自監控）。
- 持續交付引擎的依賴快取與產物（可重建）。
- 存在 S3 相容物件儲存裡的上傳檔案（上傳驅動改成 `s3` 之後的檔案不在 `uploads` 裡，由物件儲存自己的手段保護）。
- 映像檔、安裝包與原始碼。還原時需要能重新建置、拉取或拿到對應版本的安裝包。

`env.backup` 是明文金鑰：備份目錄要按金鑰的等級保管（加密、限制存取、異地存放）。
如果不想讓金鑰和資料落在同一個地方，用 `BACKUP_INCLUDE_ENV=0`，但必須另行把金鑰檔案安全地存一份，並且能和這份資料庫備份對應上。

## 3. 備份計畫建議 {#schedule}

- 每天一次，放在業務低峰；升級前再手工做一次。
- 腳本不清理舊備份，保留多少份、怎麼清理需要自己安排。
- 備份要離開本機：同一塊硬碟上的備份擋不住磁碟故障。
- 定期做還原演練，沒有還原過的備份不算數。

cron 的例子（路徑換成實際的；compose 的執行使用者要有 docker 權限，二進位的用 root）：

```
0 3 * * * /srv/reborn/deploy/scripts/compose-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
0 3 * * * /opt/reborn/current/deploy/scripts/binary-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
```

## 4. 還原 {#restore}

```bash
scripts/compose-restore.sh <備份目錄>          # 互動確認，輸入 yes 繼續
scripts/compose-restore.sh <備份目錄> --yes    # 不詢問
sudo scripts/binary-restore.sh <備份目錄> [--yes]
```

> [!WARNING]
> 還原會覆蓋當前的資料庫和上傳目錄，現有資料全部丟失，不能撤銷。

前提：

|          | compose                                                | 二進位                                           |
| -------- | ------------------------------------------------------ | ------------------------------------------------ |
| 執行身分 | 有 docker 權限的使用者                                 | root                                             |
| 環境     | `compose/.env` 已存在（或 `REBORN_ENV_FILE` 指的檔案） | 已經用 `install.sh binary` 裝好程式              |
| 工具     | Docker Engine ≥ 23.0、compose 外掛 ≥ 2.20              | 本機有 `psql`、`pg_restore`（postgresql-client） |
| 備份目錄 | 裡面要有非空的 `reborn.dump`                           | 同左                                             |

腳本的步驟：

1. 比對金鑰（見下），不一致就中止，這時什麼都還沒動。
2. 詢問確認，輸入 `yes` 才繼續；加 `--yes` 跳過詢問。
3. 停應用服務（compose 保留並確保 postgres、nats 在執行；二進位停全部已啟用的 `reborn@` 服務）。
4. 斷開現有連線，刪除並重建資料庫 `reborn`（二進位取連線串裡的庫名）。
5. 還原角色：`roles.sql` 裡已經存在的角色跳過，超級使用者 `postgres` 不動。沒有 `roles.sql` 時跳過這一步。
6. 還原資料。任何一條出錯即中止。
7. 還原上傳目錄：清空現有上傳目錄再解包。備份裡沒有 `uploads.tar.gz` 時跳過，現有上傳目錄保持不動。
8. 把庫遷到當前程式的版本（備份可能來自更早的版本）。
9. 啟動服務並等健康（core 先起）。

從第 4 步起中途失敗，資料庫處於不完整的狀態，服務是停著的：修復原因後重跑腳本即可，它每次都從重建資料庫開始。

必須使用備份時的那份金鑰檔案。備份目錄裡有 `env.backup` 時，腳本會先比對 `REBORN_NOTIFY_MASTER_KEY`、`REBORN_K8S_INTERNAL_KEY`、
`REBORN_AI_INTERNAL_KEY` 三個鍵（二進位比對的是 `env.backup/reborn.env`），與當前的不一致就中止；沒有 `env.backup` 時只給警告，金鑰不對的話服務會啟動失敗。
`REBORN_CICD_INTERNAL_KEY`、`REBORN_TELEMETRY_INTERNAL_KEY` 與 `REBORN_SECURITY_JWT_SECRET` 腳本不比對，請自己確認用的是備份時的值。

還原到一台全新的主機：

```bash
# compose
cp <備份目錄>/env.backup compose/.env && chmod 600 compose/.env
RESTORE_BUILD=1 scripts/compose-restore.sh <備份目錄>     # 本機還沒有映像檔時先準備映像檔：預設拉取，本機有兩份原始碼時建置

# 二進位：先裝好同版本或更新的程式（--db 隨便給一個能連上的），再把備份裡的 /etc/reborn 放回去
sudo ./install.sh binary --package <安裝包> --db '<連線串>'
sudo rm -rf /etc/reborn && sudo cp -a <備份目錄>/env.backup /etc/reborn
sudo scripts/binary-restore.sh <備份目錄>
```

二進位還原到新主機時還要留意兩點：

- 放回去的 `reborn.env` 裡是原主機的資料庫連線串（`REBORN_DATA_DATABASE_SOURCE`），還原腳本按它連庫。新環境的資料庫位址或帳號不同時，先改這一行再執行還原腳本。
- 備份腳本把 `env.backup` 的權限收緊成了僅屬主可讀。本機用 `reborn-nats.service` 跑 NATS 時，它以 `reborn` 使用者讀 `/etc/reborn/nats.conf`，放回去之後要恢復安裝時的屬組與權限：`sudo chown root:reborn /etc/reborn && sudo chmod 750 /etc/reborn && sudo chmod 644 /etc/reborn/nats.conf`。

注意：

- 備份來自比當前程式更新的版本時，不要還原到舊版本的程式上；先把程式升到不低於備份時的版本。
- 還原不處理 NATS：在途事件不在備份裡。
- 還原出來的是備份那一刻的狀態，之後產生的資料沒有了。
- 二進位還原用 `reborn.env` 裡的帳號連庫：重建資料庫需要它有 `CREATEDB` 權限，否則先手工 `DROP DATABASE` / `CREATE DATABASE` 再跑腳本。

### 用了資源編排時：復原之後要宣布資料復原 {#provision-recovery}

資源編排把 OpenTofu 的狀態檔案存在資料庫裡。復原出來的狀態是備份那一刻的，備份之後執行過的變更沒有記錄在裡面；直接繼續變更，平台可能重複建立已有的資源，或者把它不認識的資源當成多餘的。所以復原之後按下面的順序做：

1. 復原之前先停掉資源編排的執行節點與執行引擎，確認沒有執行正在進行。
2. 復原資料庫，啟動 core 與執行引擎。執行節點先不要啟動，或者啟動前先在介面的「資源編排 → 雲端帳號」裡暫停派發。
3. 在同一頁的「全域開關」裡點「宣布資料復原」，輸入 `RECOVER` 確認。全部未執行的變更計畫與銷毀許可隨即作廢。
4. 啟動執行節點、恢復派發，然後在同一頁點「發起一致性檢查」：平台給復原後還沒有核對過、或處在「需要核對」的資源堆疊各提交一次唯讀核對，不必逐個堆疊去點。一次至多提交 200 個，堆疊更多時等這一批結束後再點一次。核對完成之前這些堆疊不能產生新的變更計畫。
5. 核對一致的堆疊恢復正常。發現漂移的，說明備份之後它被變更過：對照雲端廠商主控台確認實際情況，再按說明文件「資源堆疊與申請資源」裡處理漂移的辦法處理。

宣布資料復原不可撤銷，也不要在沒有復原過資料庫的時候使用。

## 5. 還原演練 {#drill}

目的是確認備份真的能還原出一套可登入、憑據可用的系統。建議在另一台隔離的主機上做，步驟就是上一節「還原到一台全新的主機」。

compose 在同一台主機上演練也可以，用另一個專案名稱和另一份 env 檔案，資料卷按專案名稱隔離，不會碰正式環境的資料：

```bash
cp <備份目錄>/env.backup /tmp/reborn-drill.env && chmod 600 /tmp/reborn-drill.env
# 編輯 /tmp/reborn-drill.env：把 REBORN_HTTP_PORT 改成一個空閒連接埠（如 18080）
REBORN_PROJECT=reborn-drill REBORN_ENV_FILE=/tmp/reborn-drill.env scripts/compose-restore.sh <備份目錄> --yes
```

演練時要注意，還原出來的是一套會真正幹活的系統：它帶著正式環境的通知頻道、監控規則、採集源、定時作業、流水線和憑據，啟動後背景循環會照常執行，
可能向真實的頻道發通知、對真實的目標執行任務。請在斷開外部網路的環境裡做，或者驗證完立即停掉。

驗證清單：

1. 用備份時的帳號能登入。
2. 「系統管理 → 系統狀態」裡，「依賴與資料面」已部署的元件為「可用」，「版本資訊」顯示「已是最新」。
3. 隨便打開一個帶憑據的設定（通知頻道、雲端帳號或叢集），用它的測試功能確認憑據解得開。
4. 隨便打開一個附件或頭像，確認上傳檔案還原了。

清理演練環境（會刪除演練專案的資料卷）：

```bash
docker compose -p reborn-drill --env-file /tmp/reborn-drill.env -f compose/docker-compose.yml down -v
rm /tmp/reborn-drill.env
```

## 6. Helm 部署 {#helm}

沒有腳本，三樣東西分別處理：

- 資料庫：外部 PostgreSQL 用它自己的備份；Chart 自帶的單節點 PostgreSQL 用 `kubectl -n reborn exec <postgres pod> -- pg_dump -U postgres -Fc reborn > reborn.dump`。
- 上傳目錄：core 的 PVC（`core.uploads`），或改用 S3 後由物件儲存負責。`helm uninstall` 預設保留這個 PVC（`core.uploads.keep`）。
- 金鑰：`kubectl -n reborn get secret reborn -o yaml > reborn-secret.backup.yaml`。`helm uninstall` 不刪這個 Secret（`secret.keep`），但刪命名空間會。用 `existingSecret` 自己提供 Secret 的，備份那一個。

還原：先用同一個 Secret（`kubectl apply -f reborn-secret.backup.yaml`）裝好 Chart，縮到 0 副本或停掉資料面，`pg_restore` 回庫，再 `helm upgrade` 讓 pre-upgrade 遷移把庫遷到當前版本。

> [!NOTE]
> 以上流程是按腳本的內容寫的，腳本本身還沒有實跑過。第一次演練時遇到的問題請以腳本的實際行為為準，並回饋修正本文。
