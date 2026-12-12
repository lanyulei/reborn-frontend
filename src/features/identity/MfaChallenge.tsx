import { KeyOutlined } from '@ant-design/icons';
import { Alert, Button, Flex, Input, Typography } from 'antd';
import React, { useState } from 'react';
import type { MfaMethod } from '@/services/system/auth';
import {
  getErrorReason,
  getErrorStatus,
} from '@/services/system/domainRequest';
import {
  completeMfaLogin,
  type MfaFactor,
  type MfaLoginResult,
  startMfaLoginPasskey,
} from '@/services/system/mfa';
import { getErrorMessage } from '@/services/system/request';
import { useT } from '@/utils/i18n';
import {
  getPasskeyAssertion,
  isPasskeyCancelled,
  webauthnSupported,
} from './webauthn';

const TOTP_LENGTH = 6;

interface MfaChallengeProps {
  /** 登录第一步返回的一次性票据 */
  mfaToken: string;
  /** 该账号可用的验证方式 */
  methods: MfaMethod[];
  /** 验证通过、令牌已签发 */
  onSuccess: (result: MfaLoginResult) => Promise<void> | void;
  /** 票据失效（过期 / 次数用尽）或用户主动返回：回到登录第一步；text 是要在登录页显示的原因 */
  onRestart: (text?: string) => void;
}

/**
 * 登录第二步：二次验证。登录页与三方登录回调页共用。
 * 动态口令输满 6 位即提交；通行密钥要由用户点按钮发起（浏览器要求有用户手势）；恢复码单独一个输入框。
 */
const MfaChallenge: React.FC<MfaChallengeProps> = ({
  mfaToken,
  methods,
  onSuccess,
  onRestart,
}) => {
  const t = useT();
  const hasTotp = methods.includes('totp');
  const hasRecovery = methods.includes('recovery_code');
  const canPasskey = methods.includes('passkey') && webauthnSupported();
  // 有通行密钥但这个浏览器用不了：说明一下，免得用户找不到入口
  const passkeyUnsupported = methods.includes('passkey') && !canPasskey;
  const [mode, setMode] = useState<'totp' | 'recovery'>(
    hasTotp || !hasRecovery ? 'totp' : 'recovery',
  );
  const [code, setCode] = useState('');
  const [recovery, setRecovery] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState<'code' | 'passkey'>();

  /** 后端拒绝：票据失效回第一步，其余留在这一步提示 */
  const reject = (err: unknown) => {
    if (getErrorReason(err) === 'MFA_CHALLENGE_INVALID') {
      onRestart(t('pages.login.mfa.expired'));
      return;
    }
    if (
      getErrorStatus(err) !== 429 &&
      getErrorReason(err) === 'MFA_CODE_INVALID'
    ) {
      setError(t('pages.login.mfa.invalid'));
      return;
    }
    setError(getErrorMessage(err, t('pages.login.failure')));
  };

  const submit = async (factor: MfaFactor) => {
    setError('');
    setSubmitting('code');
    try {
      await onSuccess(await completeMfaLogin(mfaToken, factor));
    } catch (err) {
      setCode('');
      reject(err);
    } finally {
      setSubmitting(undefined);
    }
  };

  const verifyByPasskey = async () => {
    setError('');
    setSubmitting('passkey');
    try {
      const { options } = await startMfaLoginPasskey(mfaToken);
      let credential: string;
      try {
        credential = await getPasskeyAssertion(options);
      } catch (err) {
        setError(
          t(
            isPasskeyCancelled(err)
              ? 'pages.mfa.passkey.cancelled'
              : 'pages.mfa.passkey.failed',
          ),
        );
        return;
      }
      await onSuccess(await completeMfaLogin(mfaToken, { credential }));
    } catch (err) {
      reject(err);
    } finally {
      setSubmitting(undefined);
    }
  };

  const busy = submitting !== undefined;

  return (
    <Flex vertical gap={20}>
      <Typography.Text type="secondary">
        {t(
          mode === 'totp' && hasTotp
            ? 'pages.login.mfa.totp.hint'
            : mode === 'recovery'
              ? 'pages.login.mfa.recovery.hint'
              : 'pages.login.mfa.passkey.hint',
        )}
      </Typography.Text>
      {error && <Alert type="error" showIcon title={error} />}
      {mode === 'totp' && hasTotp && (
        <Input.OTP
          autoFocus
          size="large"
          length={TOTP_LENGTH}
          value={code}
          disabled={busy}
          formatter={(value) => value.replace(/\D/g, '')}
          onChange={(value) => {
            setCode(value);
            if (value.length === TOTP_LENGTH) submit({ code: value });
          }}
        />
      )}
      {mode === 'recovery' && (
        <>
          <Input
            autoFocus
            size="large"
            autoComplete="off"
            maxLength={64}
            value={recovery}
            disabled={busy}
            placeholder={t('pages.login.mfa.recovery.placeholder')}
            onChange={(event) => setRecovery(event.target.value)}
            onPressEnter={() => {
              if (recovery.trim()) submit({ code: recovery.trim() });
            }}
          />
          <Button
            type="primary"
            size="large"
            block
            loading={submitting === 'code'}
            disabled={!recovery.trim() || submitting === 'passkey'}
            onClick={() => submit({ code: recovery.trim() })}
          >
            {t('pages.login.mfa.verify')}
          </Button>
        </>
      )}
      {canPasskey && (
        <Button
          size="large"
          block
          type={mode === 'totp' && !hasTotp ? 'primary' : 'default'}
          icon={<KeyOutlined />}
          loading={submitting === 'passkey'}
          disabled={submitting === 'code'}
          onClick={verifyByPasskey}
        >
          {t('pages.login.mfa.usePasskey')}
        </Button>
      )}
      {passkeyUnsupported && (
        <Typography.Text type="secondary">
          {t('pages.mfa.passkey.unsupported')}
        </Typography.Text>
      )}
      <Flex justify="space-between" wrap gap={8}>
        {mode === 'totp' && hasRecovery && (
          <Button
            type="link"
            style={{ padding: 0 }}
            disabled={busy}
            onClick={() => {
              setMode('recovery');
              setError('');
            }}
          >
            {t('pages.login.mfa.useRecovery')}
          </Button>
        )}
        {mode === 'recovery' && (hasTotp || canPasskey) && (
          <Button
            type="link"
            style={{ padding: 0 }}
            disabled={busy}
            onClick={() => {
              setMode('totp');
              setError('');
            }}
          >
            {t(
              hasTotp
                ? 'pages.login.mfa.useTotp'
                : 'pages.login.mfa.backToPasskey',
            )}
          </Button>
        )}
        <Button
          type="link"
          style={{ padding: 0 }}
          disabled={busy}
          onClick={() => onRestart()}
        >
          {t('pages.login.mfa.restart')}
        </Button>
      </Flex>
    </Flex>
  );
};

export default MfaChallenge;
