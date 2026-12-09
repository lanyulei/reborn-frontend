/**
 * 推荐预案详情（只读）：说明、步骤与操作文档。操作文档按纯文本展示（保留换行，不解析 HTML / Markdown），
 * 其中的 http(s) 网址显示为链接。预案详情接口归「处置预案」菜单，没有该菜单权限时取不到，给出提示。
 */
import { useQuery } from '@umijs/max';
import { Alert, Modal, Spin, Tag } from 'antd';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { RISK_META } from '@/features/incident/meta';
import { useIncidentStyles } from '@/features/incident/styles';
import { getPlaybook } from '@/services/incident/config';
import type { PlaybookBrief } from '@/services/incident/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 纯文本里的网址（到空白或常见的中英文收尾标点为止） */
const URL_PATTERN = /(https?:\/\/[^\s<>"'（）【】「」，。；]+)/;

/** 纯文本 → 文本与链接交替的节点；只有 http(s) 网址成为链接 */
const linkify = (text: string): React.ReactNode[] =>
  text.split(URL_PATTERN).map((part, i) =>
    i % 2 === 1 ? (
      <a
        // biome-ignore lint/suspicious/noArrayIndexKey: 片段按位置标识，内容不变顺序不变
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );

export const PlaybookDocModal: React.FC<{
  brief: PlaybookBrief;
  onClose: () => void;
}> = ({ brief, onClose }) => {
  const t = useT();
  const { styles } = useIncidentStyles();
  const { data, isFetching, isError } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['incident', 'detail', 'playbook', brief.id],
    queryFn: () => getPlaybook(brief.id, { silent: true }),
  });
  const steps = data?.spec.steps ?? [];
  return (
    <Modal
      open
      title={brief.name}
      width={720}
      footer={null}
      onCancel={onClose}
      destroyOnHidden
    >
      {brief.description && (
        <div className={styles.hint}>{brief.description}</div>
      )}
      {isError ? (
        <Alert
          type="warning"
          showIcon
          title={t('pages.incident.overview.playbookLoadFailed')}
          style={{ marginTop: 12 }}
        />
      ) : (
        <Spin spinning={isFetching}>
          {steps.length > 0 && (
            <>
              <SectionTitle>{t('pages.incident.playbook.steps')}</SectionTitle>
              {steps.map((step, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: 步骤按位置标识，顺序就是语义
                <div key={`${i}-${step.ref}`} style={{ marginBottom: 4 }}>
                  {i + 1}. {step.name}{' '}
                  <Tag color={RISK_META[step.risk ?? 2].color}>
                    {t(RISK_META[step.risk ?? 2].textId)}
                  </Tag>
                </div>
              ))}
            </>
          )}
          <SectionTitle>{t('pages.incident.playbook.doc')}</SectionTitle>
          {data?.spec.doc ? (
            <div className={styles.pre}>{linkify(data.spec.doc)}</div>
          ) : (
            <span className={styles.hint}>
              {data ? t('pages.incident.overview.noDoc') : null}
            </span>
          )}
        </Spin>
      )}
    </Modal>
  );
};
