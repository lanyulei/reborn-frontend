/**
 * 角色数据范围面板：选角色 → 该角色在本项目的档位（档位在角色维度全局设置，这里只写「角色 + 本项目」一条）。
 * 从 detail.tsx 原样搬出（纯代码移动，行为不变）。
 */
import { useQuery } from '@umijs/max';
import { Alert, App, Button, Select, Space, Table, Tag } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { SCOPE_LEVEL_META, SCOPE_LEVEL_ORDER } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  deleteCicdProjectRoleScope,
  getCicdRoleScope,
  setCicdProjectRoleScope,
} from '@/services/cicd/project';
import { getCicdErrorMessage } from '@/services/cicd/request';
import type { ScopeLevel } from '@/services/cicd/typings';
import { listRoles } from '@/services/system/role';
import { useEnumText, useOptions, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

export const ScopePanel: React.FC<{
  projectId: string;
  projectName: string;
}> = ({ projectId, projectName }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const levelOptions = useOptions(SCOPE_LEVEL_META, SCOPE_LEVEL_ORDER);
  const levelText = useEnumText(SCOPE_LEVEL_META);
  const { styles } = useCicdStyles();
  const [roleId, setRoleId] = useState<string>();
  const roles = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'scope', 'roles'],
    queryFn: async () =>
      (await listRoles({ page: 1, pageSize: 100 })).items ?? [],
  });
  const scope = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'scope', roleId ?? ''],
    queryFn: async () =>
      (await getCicdRoleScope(roleId ?? '', { silent: true })).items ?? [],
    enabled: Boolean(roleId),
  });
  const [saving, setSaving] = useState(false);
  // 范围没有成功读到（加载中 / 失败）时选择框显示不出当前档位，不允许改
  const scopeReady = scope.isSuccess && !scope.isFetching;
  const current = scopeReady
    ? scope.data?.find((it) => it.projectId === projectId)
    : undefined;

  const setLevel = async (level?: ScopeLevel) => {
    if (!roleId || !scopeReady || saving) return;
    setSaving(true);
    try {
      // 只写「角色 + 本项目」这一条，该角色在其他项目的范围不经过这里
      if (level) await setCicdProjectRoleScope(roleId, projectId, level);
      else await deleteCicdProjectRoleScope(roleId, projectId);
      message.success(t('common.msg.saved'));
    } catch {
      // 已由请求层提示；重新读取让选择框回到服务端的值
    } finally {
      setSaving(false);
    }
    void scope.refetch();
  };

  return (
    <div>
      <Space wrap style={{ marginBottom: 16 }}>
        <Select
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 280 }}
          placeholder={t('pages.cicd.scope.pickRole')}
          loading={roles.isLoading}
          value={roleId}
          onChange={setRoleId}
          options={(roles.data ?? []).map((r) => ({
            value: r.id,
            label: `${r.name}（${r.code}）`,
          }))}
        />
        {roleId && (
          <Select
            allowClear
            style={{ width: 200 }}
            placeholder={
              scopeReady ? t('pages.cicd.scope.noAccess') : undefined
            }
            value={current?.level}
            loading={scope.isFetching || saving}
            disabled={!scopeReady || saving}
            onChange={(v) => {
              if (v || !current) {
                void setLevel(v);
                return;
              }
              // 清空 = 收回该角色对本项目的访问，按破坏性操作确认
              modal.confirm({
                title: t('pages.cicd.scope.revoke.title'),
                content: t('pages.cicd.scope.revoke.description', {
                  project: projectName,
                }),
                okButtonProps: { danger: true },
                onOk: () => setLevel(undefined),
              });
            }}
            options={levelOptions}
          />
        )}
        <HintIcon>{t('pages.cicd.scope.hint')}</HintIcon>
      </Space>
      {roleId && scope.isError && !scope.isFetching && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.cicd.scope.loadFailed')}
          description={getCicdErrorMessage(scope.error)}
          action={
            <Button size="small" onClick={() => void scope.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      )}
      {roleId && !scope.isError && (
        <Table
          size="small"
          rowKey="projectId"
          pagination={false}
          loading={scope.isLoading}
          dataSource={scope.data ?? []}
          columns={[
            {
              title: t('pages.cicd.common.project'),
              dataIndex: 'projectName',
              render: (v: string, r) => (
                <span
                  className={
                    r.projectId === projectId ? styles.cellTitle : undefined
                  }
                >
                  {v || r.projectId}
                  {r.projectId === projectId ? `（${projectName}）` : ''}
                </span>
              ),
            },
            {
              title: t('pages.cicd.project.column.level'),
              dataIndex: 'level',
              width: 140,
              render: (v: ScopeLevel) => <Tag>{levelText(v)}</Tag>,
            },
          ]}
          locale={{ emptyText: t('pages.cicd.scope.empty') }}
        />
      )}
    </div>
  );
};
