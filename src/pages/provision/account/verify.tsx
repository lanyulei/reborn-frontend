/**
 * 云账号连通性检查：用两组凭据各向云查询一次当前身份，当场给出结论，不入库。
 * 列表的「测试连接」与保存后的自动检查共用这里；保存后的自动检查全部通过时只给一句提示。
 */
import { App, Tag } from 'antd';
import { verifyProvisionAccount } from '@/services/provision/account';
import type {
  ProvisionCredentialCheck,
  ProvisionVerifyStatus,
} from '@/services/provision/typings';
import { useT } from '@/utils/i18n';
import { useProvisionStyles } from '../components/styles';

const STATUS_COLOR: Record<ProvisionVerifyStatus, string | undefined> = {
  ok: 'success',
  failed: 'error',
  unknown: 'warning',
  unsupported: undefined,
};

const statusOf = (check?: ProvisionCredentialCheck): ProvisionVerifyStatus =>
  check?.status || 'unknown';

export interface VerifyTarget {
  id: string;
  name: string;
}

export function useVerifyAccount() {
  const { message, modal } = App.useApp();
  const { styles } = useProvisionStyles();
  const t = useT();

  const item = (labelId: string, check?: ProvisionCredentialCheck) => {
    const status = statusOf(check);
    return (
      <div className={styles.verifyItem}>
        <div>
          <span className={styles.verifyLabel}>{t(labelId)}</span>
          <Tag color={STATUS_COLOR[status]}>
            {t(`pages.provision.account.verify.status.${status}`)}
          </Tag>
        </div>
        <div className={styles.hint}>
          {status === 'ok'
            ? t('pages.provision.account.verify.detail.ok', {
                accountId: check?.accountId || '-',
                principal: check?.principal || '-',
              })
            : t(`pages.provision.account.verify.detail.${status}`)}
        </div>
        {status !== 'ok' && check?.message && (
          <div className={styles.verifyMessage}>{check.message}</div>
        )}
      </div>
    );
  };

  /** afterSave：保存后的自动检查——全部通过只提示一句，请求失败也只提示、不打断 */
  return async (target: VerifyTarget, afterSave = false) => {
    const close = message.loading(
      t('pages.provision.account.verify.checking'),
      0,
    );
    try {
      const result = await verifyProvisionAccount(target.id, {
        silent: afterSave,
      });
      const statuses = [statusOf(result.read), statusOf(result.write)];
      const passed = statuses.every((status) => status === 'ok');
      if (afterSave && passed) {
        message.success(t('pages.provision.account.verify.passed'));
        return;
      }
      const show = passed
        ? modal.success
        : statuses.includes('failed')
          ? modal.error
          : modal.info;
      show({
        title: t(
          afterSave
            ? 'pages.provision.account.verify.savedTitle'
            : 'pages.provision.account.verify.title',
          { name: target.name },
        ),
        width: 520,
        content: (
          <div>
            {item('pages.provision.account.verify.read', result.read)}
            {item('pages.provision.account.verify.write', result.write)}
            <div className={`${styles.hint} ${styles.verifyItem}`}>
              {t('pages.provision.account.verify.hint')}
            </div>
          </div>
        ),
      });
    } catch {
      // 手动测试的失败由请求层统一提示
      if (afterSave) {
        message.warning(t('pages.provision.account.verify.skipped'));
      }
    } finally {
      close();
    }
  };
}
