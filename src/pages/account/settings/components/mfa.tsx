import { KeyOutlined } from '@ant-design/icons';
import { useQuery, useSearchParams } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Checkbox,
  Flex,
  Input,
  Modal,
  QRCode,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import React, { useRef, useState } from 'react';
import {
  createPasskey,
  getPasskeyAssertion,
  isPasskeyCancelled,
  isPasskeyDuplicate,
  webauthnSupported,
} from '@/features/identity/webauthn';
import {
  getErrorReason,
  getErrorStatus,
} from '@/services/system/domainRequest';
import {
  confirmPasskeyRegistration,
  confirmTotpEnrollment,
  getMyMfa,
  type Passkey,
  regenerateRecoveryCodes,
  removePasskey,
  removeTotp,
  startMfaVerification,
  startPasskeyRegistration,
  startTotpEnrollment,
  verifyMyMfa,
} from '@/services/system/mfa';
import { getErrorMessage } from '@/services/system/request';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import useStyles from '../style';

const TOTP_LENGTH = 6;
const PASSKEY_LIMIT = 10;
const PASSKEY_NAME_MAX = 64;
/** 管理票据比服务端的十分钟有效期早一分钟作废：避免拿着快过期的票据开始一个要好几步的操作 */
const TICKET_MARGIN_MS = 60_000;
const DEFAULT_TICKET_TTL_S = 600;

/** 用户在验证弹窗里点了取消：不是错误，调用方静默结束 */
class VerificationCancelled extends Error {}

/** 浏览器侧通行密钥操作没有完成（取消 / 设备不可用 / 已登记过）：text 是给用户的说明 */
class PasskeyAborted extends Error {}

/** 二次验证：动态口令、通行密钥与恢复码的开启与管理 */
const MfaView: React.FC = () => {
  const { styles } = useStyles();
  const { message, modal } = App.useApp();
  const t = useT();
  // 被「必须先开启二次验证」拦下后跳来的（见 services/system/request.ts）
  const [searchParams] = useSearchParams();
  const redirected = searchParams.get('mfa') === 'required';

  const { data, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['account', 'mfa'],
    queryFn: () => getMyMfa().catch(() => null),
  });

  // 管理票据只放内存：离开页面即丢
  const ticket = useRef<{ value: string; expiresAt: number }>(undefined);
  // 验证弹窗：等用户验证完拿到票据（或取消）
  const [verifying, setVerifying] = useState<{
    resolve: (ticket: string) => void;
    reject: (error: Error) => void;
  }>();
  const [verifyCode, setVerifyCode] = useState('');
  const [verifyError, setVerifyError] = useState('');
  const [verifyBusy, setVerifyBusy] = useState<'code' | 'passkey'>();

  const [totpDraft, setTotpDraft] = useState<{ secret: string; uri: string }>();
  const [totpCode, setTotpCode] = useState('');
  const [totpError, setTotpError] = useState('');
  const [totpBusy, setTotpBusy] = useState(false);

  const [passkeyNaming, setPasskeyNaming] = useState(false);
  const [passkeyName, setPasskeyName] = useState('');
  const [passkeyBusy, setPasskeyBusy] = useState(false);

  const [recoveryCodes, setRecoveryCodes] = useState<string[]>();
  const [recoverySaved, setRecoverySaved] = useState(false);
  const [pending, setPending] = useState<string>();

  if (!data) return null;

  const passkeys = data.passkeys ?? [];
  const supported = webauthnSupported();
  const canVerifyWithPasskey = passkeys.length > 0 && supported;

  const requestTicket = () =>
    new Promise<string>((resolve, reject) => {
      setVerifyCode('');
      setVerifyError('');
      setVerifying({ resolve, reject });
    });

  /**
   * 执行一个管理操作：账号还没有任何验证方式时不需要票据；否则用手上的票据，没有或已失效就先弹出验证。
   * 服务端说票据失效（MFA_VERIFICATION_REQUIRED）时重新验证一次再试。
   */
  const withTicket = async <T,>(
    action: (ticket?: string) => Promise<T>,
  ): Promise<T> => {
    if (!data.enabled) return action(undefined);
    const cached = ticket.current;
    if (cached && cached.expiresAt > Date.now()) {
      try {
        return await action(cached.value);
      } catch (error) {
        if (getErrorReason(error) !== 'MFA_VERIFICATION_REQUIRED') throw error;
        ticket.current = undefined;
      }
    }
    return action(await requestTicket());
  };

  /** 统一的失败提示：取消验证不提示 */
  const report = (error: unknown) => {
    if (error instanceof VerificationCancelled) return;
    if (error instanceof PasskeyAborted) {
      message.warning(error.message);
      return;
    }
    message.error(getErrorMessage(error));
  };

  const run = async (key: string, action: () => Promise<void>) => {
    setPending(key);
    try {
      await action();
    } catch (error) {
      report(error);
    } finally {
      setPending(undefined);
      refetch();
    }
  };

  const showRecoveryCodes = (codes?: string[]) => {
    if (!codes?.length) return;
    setRecoverySaved(false);
    setRecoveryCodes(codes);
  };

  const acceptTicket = (result: { ticket: string; expiresIn?: string }) => {
    const ttl = Number(result.expiresIn) || DEFAULT_TICKET_TTL_S;
    ticket.current = {
      value: result.ticket,
      expiresAt: Date.now() + ttl * 1000 - TICKET_MARGIN_MS,
    };
    verifying?.resolve(result.ticket);
    setVerifying(undefined);
  };

  const verifyRejected = (error: unknown) => {
    setVerifyError(
      getErrorStatus(error) !== 429 &&
        getErrorReason(error) === 'MFA_CODE_INVALID'
        ? t('pages.login.mfa.invalid')
        : getErrorMessage(error),
    );
  };

  const verifyWithCode = async () => {
    const code = verifyCode.trim();
    if (!code) return;
    setVerifyError('');
    setVerifyBusy('code');
    try {
      acceptTicket(await verifyMyMfa({ code }));
    } catch (error) {
      verifyRejected(error);
    } finally {
      setVerifyBusy(undefined);
    }
  };

  const verifyWithPasskey = async () => {
    setVerifyError('');
    setVerifyBusy('passkey');
    try {
      const { challenge, options } = await startMfaVerification();
      let credential: string;
      try {
        credential = await getPasskeyAssertion(options);
      } catch (error) {
        setVerifyError(
          t(
            isPasskeyCancelled(error)
              ? 'pages.mfa.passkey.cancelled'
              : 'pages.mfa.passkey.failed',
          ),
        );
        return;
      }
      acceptTicket(await verifyMyMfa({ challenge, credential }));
    } catch (error) {
      verifyRejected(error);
    } finally {
      setVerifyBusy(undefined);
    }
  };

  const startTotp = () =>
    run('totp', async () => {
      const draft = await withTicket(startTotpEnrollment);
      setTotpCode('');
      setTotpError('');
      setTotpDraft(draft);
    });

  const confirmTotp = async (code: string) => {
    setTotpError('');
    setTotpBusy(true);
    try {
      const result = await confirmTotpEnrollment(code);
      setTotpDraft(undefined);
      message.success(t('pages.mfa.totp.enabled'));
      showRecoveryCodes(result.recoveryCodes);
      refetch();
    } catch (error) {
      setTotpCode('');
      setTotpError(
        getErrorReason(error) === 'MFA_CODE_INVALID'
          ? t('pages.login.mfa.invalid')
          : getErrorMessage(error),
      );
    } finally {
      setTotpBusy(false);
    }
  };

  /** 移除一种验证方式的确认文案：移除的是最后一种时二次验证随之关闭，恢复码作废 */
  const removalContent = (last: boolean) =>
    t(last ? 'pages.mfa.remove.last' : 'pages.mfa.remove.content');

  const confirmRemoveTotp = () => {
    modal.confirm({
      title: t('pages.mfa.totp.remove.title'),
      content: removalContent(passkeys.length === 0),
      okButtonProps: { danger: true },
      onOk: () => {
        run('totp', async () => {
          await withTicket((value) => removeTotp(value as string));
          message.success(t('pages.mfa.removed'));
        });
      },
    });
  };

  const confirmRemovePasskey = (item: Passkey) => {
    modal.confirm({
      title: t('pages.mfa.passkey.remove.title', { name: item.name }),
      content: removalContent(passkeys.length === 1 && !data.totpEnabled),
      okButtonProps: { danger: true },
      onOk: () => {
        run(`passkey:${item.id}`, async () => {
          await withTicket((value) => removePasskey(item.id, value as string));
          message.success(t('pages.mfa.removed'));
        });
      },
    });
  };

  const registerPasskey = async () => {
    const name = passkeyName.trim();
    if (!name) return;
    setPasskeyBusy(true);
    try {
      const { challenge, options } = await withTicket(startPasskeyRegistration);
      let credential: string;
      try {
        credential = await createPasskey(options);
      } catch (error) {
        throw new PasskeyAborted(
          t(
            isPasskeyDuplicate(error)
              ? 'pages.mfa.passkey.duplicate'
              : isPasskeyCancelled(error)
                ? 'pages.mfa.passkey.cancelled'
                : 'pages.mfa.passkey.failed',
          ),
        );
      }
      const result = await confirmPasskeyRegistration({
        challenge,
        credential,
        name,
      });
      setPasskeyNaming(false);
      message.success(t('pages.mfa.passkey.added'));
      showRecoveryCodes(result.recoveryCodes);
    } catch (error) {
      report(error);
    } finally {
      setPasskeyBusy(false);
      refetch();
    }
  };

  const confirmRegenerate = () => {
    modal.confirm({
      title: t('pages.mfa.recovery.regenerate.title'),
      content: t('pages.mfa.recovery.regenerate.content'),
      okButtonProps: { danger: true },
      onOk: () => {
        run('recovery', async () => {
          const result = await withTicket((value) =>
            regenerateRecoveryCodes(value as string),
          );
          showRecoveryCodes(result.recoveryCodes);
        });
      },
    });
  };

  const downloadRecoveryCodes = () => {
    const blob = new Blob([`${(recoveryCodes ?? []).join('\n')}\n`], {
      type: 'text/plain',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'recovery-codes.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  /** 通行密钥不能添加的原因（可以添加返回 undefined） */
  const passkeyBlocked = (): string | undefined => {
    if (!data.passkeyAvailable) return t('pages.mfa.passkey.unavailable');
    if (!supported) return t('pages.mfa.passkey.unsupported');
    if (passkeys.length >= PASSKEY_LIMIT)
      return t('pages.mfa.passkey.limit', { max: PASSKEY_LIMIT });
    return undefined;
  };
  const passkeyBlockedReason = passkeyBlocked();
  const totpBlockedReason =
    !data.totpEnabled && !data.totpAvailable
      ? t('pages.mfa.totp.unavailable')
      : undefined;

  const row = (
    key: string,
    title: React.ReactNode,
    description: React.ReactNode,
    action?: React.ReactNode,
  ) => (
    <Flex
      key={key}
      gap={16}
      align="center"
      className={styles.securityItem}
      style={{ paddingInline: 16 }}
    >
      <Flex vertical flex="auto" style={{ minWidth: 0 }}>
        <span className={styles.securityTitle}>{title}</span>
        <Typography.Text type="secondary">{description}</Typography.Text>
      </Flex>
      {action}
    </Flex>
  );

  return (
    <div style={{ marginTop: 24 }}>
      <Flex align="center" gap={8} className={styles.title}>
        {t('pages.mfa.title')}
        <Tag color={data.enabled ? 'success' : 'default'}>
          {t(data.enabled ? 'pages.mfa.status.on' : 'pages.mfa.status.off')}
        </Tag>
      </Flex>
      {!data.enabled && (data.required || redirected) ? (
        <Alert
          type="warning"
          showIcon
          title={t('app.mfaEnrollmentRequired')}
          style={{ marginBottom: 12 }}
        />
      ) : (
        <Typography.Paragraph type="secondary">
          {t('pages.mfa.desc')}
        </Typography.Paragraph>
      )}

      {row(
        'totp',
        t('pages.mfa.totp.title'),
        data.totpEnabled
          ? t('pages.mfa.totp.on', { time: formatTime(data.totpTime) })
          : (totpBlockedReason ?? t('pages.mfa.totp.off')),
        data.totpEnabled ? (
          <Button
            type="link"
            danger
            loading={pending === 'totp'}
            onClick={confirmRemoveTotp}
          >
            {t('pages.mfa.action.remove')}
          </Button>
        ) : (
          <Button
            type="link"
            disabled={!!totpBlockedReason}
            loading={pending === 'totp'}
            onClick={startTotp}
          >
            {t('pages.mfa.action.enable')}
          </Button>
        ),
      )}

      {row(
        'passkey',
        t('pages.mfa.passkey.title'),
        passkeys.length > 0
          ? t('pages.mfa.passkey.count', { count: passkeys.length })
          : (passkeyBlockedReason ?? t('pages.mfa.passkey.off')),
        <Tooltip title={passkeys.length > 0 ? passkeyBlockedReason : undefined}>
          <Button
            type="link"
            disabled={!!passkeyBlockedReason}
            onClick={() => {
              setPasskeyName('');
              setPasskeyNaming(true);
            }}
          >
            {t('pages.mfa.action.add')}
          </Button>
        </Tooltip>,
      )}
      {passkeys.map((item) =>
        row(
          `passkey:${item.id}`,
          <Flex align="center" gap={8}>
            <KeyOutlined />
            {item.name}
          </Flex>,
          t(
            item.lastUsedTime
              ? 'pages.mfa.passkey.item.used'
              : 'pages.mfa.passkey.item.unused',
            {
              created: formatTime(item.createTime),
              used: formatTime(item.lastUsedTime),
            },
          ),
          <Button
            type="link"
            danger
            loading={pending === `passkey:${item.id}`}
            onClick={() => confirmRemovePasskey(item)}
          >
            {t('pages.mfa.action.remove')}
          </Button>,
        ),
      )}

      {data.enabled &&
        row(
          'recovery',
          t('pages.mfa.recovery.title'),
          t('pages.mfa.recovery.left', { count: data.recoveryCodesLeft ?? 0 }),
          <Button
            type="link"
            loading={pending === 'recovery'}
            onClick={confirmRegenerate}
          >
            {t('pages.mfa.action.regenerate')}
          </Button>,
        )}

      {/* 管理前的验证：动态口令 / 恢复码，或通行密钥 */}
      <Modal
        title={t('pages.mfa.verify.title')}
        open={!!verifying}
        width={420}
        destroyOnHidden
        mask={{ closable: false }}
        okText={t('pages.login.mfa.verify')}
        okButtonProps={{
          disabled: !verifyCode.trim() || verifyBusy === 'passkey',
          loading: verifyBusy === 'code',
        }}
        cancelButtonProps={{ disabled: !!verifyBusy }}
        onOk={verifyWithCode}
        onCancel={() => {
          verifying?.reject(new VerificationCancelled());
          setVerifying(undefined);
        }}
      >
        <Flex vertical gap={16}>
          <Typography.Text type="secondary">
            {t('pages.mfa.verify.desc')}
          </Typography.Text>
          {verifyError && <Alert type="error" showIcon title={verifyError} />}
          <Input
            autoFocus
            autoComplete="off"
            maxLength={64}
            value={verifyCode}
            disabled={!!verifyBusy}
            placeholder={t('pages.mfa.verify.placeholder')}
            onChange={(event) => setVerifyCode(event.target.value)}
            onPressEnter={verifyWithCode}
          />
          {canVerifyWithPasskey && (
            <Button
              icon={<KeyOutlined />}
              loading={verifyBusy === 'passkey'}
              disabled={verifyBusy === 'code'}
              onClick={verifyWithPasskey}
            >
              {t('pages.login.mfa.usePasskey')}
            </Button>
          )}
        </Flex>
      </Modal>

      {/* 绑定动态口令：扫码（或手工输入密钥）后提交一次验证码确认 */}
      <Modal
        title={t('pages.mfa.totp.enroll.title')}
        open={!!totpDraft}
        width={440}
        destroyOnHidden
        mask={{ closable: false }}
        footer={null}
        onCancel={() => setTotpDraft(undefined)}
      >
        {totpDraft && (
          <Flex vertical gap={16} align="center">
            <Typography.Text type="secondary">
              {t('pages.mfa.totp.enroll.scan')}
            </Typography.Text>
            <QRCode value={totpDraft.uri} size={184} bgColor="#fff" />
            <Flex vertical align="center" gap={4}>
              <Typography.Text type="secondary">
                {t('pages.mfa.totp.enroll.manual')}
              </Typography.Text>
              <Typography.Text code copyable>
                {totpDraft.secret}
              </Typography.Text>
            </Flex>
            <Typography.Text type="secondary">
              {t('pages.mfa.totp.enroll.code')}
            </Typography.Text>
            {totpError && <Alert type="error" showIcon title={totpError} />}
            <Input.OTP
              autoFocus
              length={TOTP_LENGTH}
              value={totpCode}
              disabled={totpBusy}
              formatter={(value) => value.replace(/\D/g, '')}
              onChange={(value) => {
                setTotpCode(value);
                if (value.length === TOTP_LENGTH) confirmTotp(value);
              }}
            />
          </Flex>
        )}
      </Modal>

      {/* 登记通行密钥：先起名，确定后调起浏览器 / 系统的创建流程 */}
      <Modal
        title={t('pages.mfa.passkey.add.title')}
        open={passkeyNaming}
        width={420}
        destroyOnHidden
        mask={{ closable: false }}
        okText={t('pages.mfa.passkey.add.submit')}
        okButtonProps={{
          disabled: !passkeyName.trim(),
          loading: passkeyBusy,
        }}
        cancelButtonProps={{ disabled: passkeyBusy }}
        onOk={registerPasskey}
        onCancel={() => setPasskeyNaming(false)}
      >
        <Flex vertical gap={12}>
          <Typography.Text type="secondary">
            {t('pages.mfa.passkey.add.desc')}
          </Typography.Text>
          <Input
            autoFocus
            maxLength={PASSKEY_NAME_MAX}
            value={passkeyName}
            disabled={passkeyBusy}
            placeholder={t('pages.mfa.passkey.add.placeholder')}
            onChange={(event) => setPasskeyName(event.target.value)}
            onPressEnter={registerPasskey}
          />
        </Flex>
      </Modal>

      {/* 恢复码只出现这一次：确认已保存才能关闭 */}
      <Modal
        title={t('pages.mfa.recovery.show.title')}
        open={!!recoveryCodes}
        width={460}
        destroyOnHidden
        closable={false}
        keyboard={false}
        mask={{ closable: false }}
        footer={
          <Button
            type="primary"
            disabled={!recoverySaved}
            onClick={() => setRecoveryCodes(undefined)}
          >
            {t('pages.mfa.recovery.show.done')}
          </Button>
        }
      >
        <Flex vertical gap={16}>
          <Alert
            type="warning"
            showIcon
            title={t('pages.mfa.recovery.show.desc')}
          />
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            {(recoveryCodes ?? []).map((code) => (
              <Typography.Text key={code} code>
                {code}
              </Typography.Text>
            ))}
          </div>
          <Flex gap={8}>
            <Button
              onClick={() => {
                navigator.clipboard
                  ?.writeText((recoveryCodes ?? []).join('\n'))
                  .then(
                    () => message.success(t('pages.mfa.recovery.show.copied')),
                    () =>
                      message.error(t('pages.mfa.recovery.show.copyFailed')),
                  );
              }}
            >
              {t('pages.mfa.recovery.show.copy')}
            </Button>
            <Button onClick={downloadRecoveryCodes}>
              {t('pages.mfa.recovery.show.download')}
            </Button>
          </Flex>
          <Checkbox
            checked={recoverySaved}
            onChange={(event) => setRecoverySaved(event.target.checked)}
          >
            {t('pages.mfa.recovery.show.saved')}
          </Checkbox>
        </Flex>
      </Modal>
    </div>
  );
};

export default MfaView;
