/**
 * 故障匿名状态页（免登录、只读、无主布局）：凭地址里的分享令牌读取故障的编号 / 标题 / 等级 / 状态与对外公告。
 * 无效、过期、作废的地址统一提示不可用。不依赖登录态，请求不走 authRequest。
 */
import { Helmet, useParams, useQuery } from '@umijs/max';
import { Badge, Button, Result, Spin, Tag, Timeline } from 'antd';
import type React from 'react';
import { SEVERITY_META, STATUS_META, UPDATE_KIND_META } from '@/features/incident/meta';
import { useIncidentStyles } from '@/features/incident/styles';
import { getPublicIncident } from '@/services/incident/update';
import { isClientRejection } from '@/services/system/request';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

type LoadState = 'loading' | 'ok' | 'invalid' | 'error';

const PublicIncidentPage: React.FC = () => {
  const { token = '' } = useParams<{ token: string }>();
  const t = useT();
  const { styles } = useIncidentStyles();
  const { data, error, isError, isFetching, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['public', 'incident', token],
    queryFn: () => getPublicIncident(token),
  });
  // 取数期间（含点「重试」后）一律显示加载中；4xx 即地址无效 / 过期 / 作废（限流 429 / 超时 408 除外，按可重试处理）
  let state: LoadState = 'ok';
  if (isFetching) {
    state = 'loading';
  } else if (isError) {
    const status = (error as { response?: { status?: number } })?.response?.status;
    state = isClientRejection(status) ? 'invalid' : 'error';
  }

  if (state === 'loading') {
    return (
      <div className={styles.publicPage} style={{ textAlign: 'center' }}>
        <Spin />
      </div>
    );
  }
  if (state !== 'ok' || !data) {
    return (
      <Result
        status={state === 'invalid' ? '404' : 'error'}
        title={t(state === 'invalid' ? 'pages.incident.public.invalid' : 'pages.incident.public.error')}
        extra={state === 'error' && <Button onClick={() => void refetch()}>{t('pages.incident.retry')}</Button>}
      />
    );
  }

  const sev = data.severity ? SEVERITY_META[data.severity] : undefined;
  const st = data.status ? STATUS_META[data.status] : undefined;
  const resolved = data.status !== undefined && data.status >= 4;

  return (
    <div className={styles.publicPage}>
      <Helmet>
        <title>{`${data.number ?? ''} ${data.title ?? ''}`}</title>
      </Helmet>
      <div className={styles.headerTitle}>
        {sev && <Tag color={sev.color}>{t(sev.textId)}</Tag>}
        <span className={styles.mono}>{data.number}</span>
        <span>{data.title}</span>
        {data.isDrill && <Tag>{t('pages.incident.drill')}</Tag>}
      </div>
      <div style={{ margin: '12px 0 24px' }}>
        {st && (
          <Badge
            status={resolved ? 'success' : 'processing'}
            text={t(st.textId)}
          />
        )}
        {data.businessName && <span className={styles.hint}> · {data.businessName}</span>}
        <div className={styles.hint} style={{ marginTop: 4 }}>
          {t('pages.incident.public.occurTime', { time: formatTime(data.occurTime) })}
          {data.resolveTime && ` · ${t('pages.incident.public.resolveTime', { time: formatTime(data.resolveTime) })}`}
        </div>
      </div>
      {data.updates?.length ? (
        <Timeline
          items={data.updates.map((u) => ({
            key: u.id,
            color: UPDATE_KIND_META[u.kind ?? 1].color,
            children: (
              <>
                <div className={styles.timelineHead}>
                  <Tag color={UPDATE_KIND_META[u.kind ?? 1].color} style={{ marginInlineEnd: 0 }}>
                    {t(UPDATE_KIND_META[u.kind ?? 1].textId)}
                  </Tag>
                  <span className={styles.hint}>{formatTime(u.createTime)}</span>
                </div>
                <div className={styles.pre}>{u.content}</div>
              </>
            ),
          }))}
        />
      ) : (
        <div className={styles.hint}>{t('pages.incident.public.noUpdates')}</div>
      )}
      <div className={styles.hint} style={{ marginTop: 32 }}>
        {t('pages.incident.public.footer')}
      </div>
    </div>
  );
};

export default PublicIncidentPage;
