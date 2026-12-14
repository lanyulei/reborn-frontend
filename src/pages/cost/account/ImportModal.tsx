/**
 * 导入账单文件（仅文件导入账号）：FOCUS 列名的 CSV（UTF-8，至多 32 MiB）。选好文件后先只校验（dryRun），
 * 显示行数、天数、起止与金额；确认后才正式导入。任何一行不合法整份拒绝，原因带行号，就地显示。
 * 文件里出现的每个计费日整天替换。
 */
import { UploadOutlined } from '@ant-design/icons';
import { Link } from '@umijs/max';
import { Alert, App, Button, Modal, Spin, Upload } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { formatAmount } from '@/features/cost/format';
import { COST_LIMITS } from '@/features/cost/meta';
import { HELP_PATH } from '@/features/help/manifest';
import { importCostBill } from '@/services/cost/account';
import { getCostErrorMessage } from '@/services/cost/request';
import type { CostAccount, CostImportResult } from '@/services/cost/typings';
import { formatBytes, formatNumber } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { useCostStyles } from '../style';

/** 文件 → base64（接口的 content 是 proto bytes，JSON 里按 base64 承载） */
const readBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      resolve(url.slice(url.indexOf(',') + 1));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

interface Picked {
  name: string;
  size: number;
  content: string;
}

export const ImportModal: React.FC<{
  account: CostAccount;
  onClose: () => void;
  onDone: () => void;
}> = ({ account, onClose, onDone }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const [picked, setPicked] = useState<Picked>();
  // 只校验的结果：统计或被拒绝的原因
  const [checked, setChecked] = useState<CostImportResult>();
  const [error, setError] = useState<string>();
  const [checking, setChecking] = useState(false);
  const [importing, setImporting] = useState(false);

  const pick = async (file: File) => {
    setPicked(undefined);
    setChecked(undefined);
    setError(undefined);
    if (file.size === 0 || file.size > COST_LIMITS.importBytes) {
      setError(
        t('pages.cost.account.import.tooLarge', {
          size: formatBytes(COST_LIMITS.importBytes),
        }),
      );
      return;
    }
    setChecking(true);
    try {
      const content = await readBase64(file);
      setPicked({ name: file.name, size: file.size, content });
      setChecked(await importCostBill(account.id, content, true));
    } catch (e) {
      setError(getCostErrorMessage(e, t('pages.cost.account.import.failed')));
    } finally {
      setChecking(false);
    }
  };

  const confirm = async () => {
    if (!picked) return;
    setImporting(true);
    try {
      const result = await importCostBill(account.id, picked.content, false);
      message.success(
        t('pages.cost.account.import.done', {
          days: result.days ?? 0,
          lines: formatNumber(result.lines ?? 0),
        }),
      );
      onDone();
      onClose();
    } catch (e) {
      setError(getCostErrorMessage(e, t('pages.cost.account.import.failed')));
    } finally {
      setImporting(false);
    }
  };

  const fact = (label: string, value: React.ReactNode) => (
    <div>
      <div className={styles.factLabel}>{label}</div>
      <div className={styles.factValue}>{value}</div>
    </div>
  );

  return (
    <Modal
      title={t('pages.cost.account.import.title', { name: account.spec.name })}
      width={640}
      open
      destroyOnHidden
      onCancel={onClose}
      okText={t('pages.cost.account.import.confirm')}
      okButtonProps={{ disabled: !checked || checking, loading: importing }}
      onOk={() => void confirm()}
    >
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        title={t('pages.cost.account.import.intro', {
          currency: account.spec.currency ?? '',
        })}
        description={
          <Link to={`${HELP_PATH}/guide/cost-overview#import`} target="_blank">
            {t('pages.cost.account.import.format')}
          </Link>
        }
      />
      <Upload
        accept=".csv,text/csv"
        maxCount={1}
        showUploadList={false}
        disabled={checking || importing}
        beforeUpload={(file) => {
          void pick(file);
          return false;
        }}
      >
        <Button icon={<UploadOutlined />}>
          {t('pages.cost.account.import.pick')}
        </Button>
        {picked && (
          <span style={{ marginInlineStart: 8 }}>
            {picked.name}（{formatBytes(picked.size)}）
          </span>
        )}
      </Upload>
      {checking && (
        <div className="py-6 text-center">
          <Spin />
        </div>
      )}
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginTop: 16 }}
          title={t('pages.cost.account.import.rejected')}
          description={error}
        />
      )}
      {checked && !error && (
        <>
          <div className={styles.facts}>
            {fact(
              t('pages.cost.account.import.rows'),
              formatNumber(checked.rows ?? 0),
            )}
            {fact(t('pages.cost.account.import.days'), checked.days ?? 0)}
            {fact(
              t('pages.cost.account.import.period'),
              `${checked.start ?? ''} ~ ${checked.end ?? ''}`,
            )}
            {fact(
              t('pages.cost.account.import.lines'),
              formatNumber(checked.lines ?? 0),
            )}
            {fact(
              t('pages.cost.amountWithCurrency', {
                currency: account.spec.currency ?? '',
              }),
              formatAmount(checked.billedCost),
            )}
          </div>
          <Alert
            type="warning"
            showIcon
            title={t('pages.cost.account.import.replaceNote')}
          />
        </>
      )}
    </Modal>
  );
};

export default ImportModal;
