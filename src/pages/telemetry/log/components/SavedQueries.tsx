/**
 * 保存的查询：把当前条件存下来（个人 / 公共，公共只有系统管理员可以存），在列表里点一下即套用；
 * 自己能维护的可以改名、删除（删除用确认弹窗）。
 */
import {
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import {
  App,
  Button,
  Checkbox,
  Empty,
  Form,
  Input,
  Modal,
  Popover,
  Spin,
  Tag,
} from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useState } from 'react';
import { TELEMETRY_LIMITS } from '@/features/telemetry/meta';
import type { SavedQuery } from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import type { SavedQueriesState } from '../hooks/useSavedQueries';

const useStyles = createStyles(({ token, css }) => ({
  panel: css`
    width: 340px;
  `,
  list: css`
    max-height: 320px;
    margin: ${token.marginXS}px -${token.paddingSM}px 0;
    overflow: auto;
  `,
  item: css`
    display: flex;
    gap: ${token.marginXXS}px;
    align-items: center;
    padding: ${token.paddingXXS}px ${token.paddingSM}px;
    cursor: pointer;
    &:hover {
      background: ${token.colorFillTertiary};
    }
  `,
  main: css`
    flex: 1;
    min-width: 0;
  `,
  name: css`
    overflow: hidden;
    color: ${token.colorText};
    font-weight: 500;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  meta: css`
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
}));

interface NameForm {
  name: string;
  shared?: boolean;
}

export const SavedQueries: React.FC<{
  saved: SavedQueriesState;
  /** 有「保存查询」的按钮权限：可以保存、改名、删除 */
  canSave: boolean;
  /** 系统管理员：可以存为公共查询 */
  isAdmin: boolean;
  /** 当前有没有可保存的查询（选了数据源） */
  savable: boolean;
  onApply: (item: SavedQuery) => void;
  /** 保存当前条件 */
  onSave: (name: string, shared: boolean) => Promise<void>;
}> = ({ saved, canSave, isAdmin, savable, onApply, onSave }) => {
  const { styles } = useStyles();
  const { modal, message } = App.useApp();
  const t = useT();
  const [open, setOpen] = useState(false);
  // undefined = 弹窗关闭；null = 保存当前查询；对象 = 给它改名
  const [editing, setEditing] = useState<SavedQuery | null>();
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<NameForm>();

  const submit = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      if (editing) await saved.rename(editing, values.name.trim());
      else await onSave(values.name.trim(), values.shared === true);
      message.success(t('common.msg.saved'));
      setEditing(undefined);
    } catch {
      // 已由请求层提示
    } finally {
      setSubmitting(false);
    }
  };

  const confirmRemove = (item: SavedQuery) => {
    modal.confirm({
      title: t('pages.telemetry.log.saved.delete.title', {
        name: item.spec.name,
      }),
      content: t('pages.telemetry.log.saved.delete.description'),
      okText: t('common.action.delete'),
      okButtonProps: { danger: true },
      onOk: async () => {
        await saved.remove(item);
        message.success(t('common.msg.deleted'));
      },
    });
  };

  const panel = (
    <div className={styles.panel}>
      {canSave && (
        <Button
          block
          icon={<SaveOutlined />}
          disabled={!savable}
          onClick={() => {
            setOpen(false);
            setEditing(null);
          }}
        >
          {t('pages.telemetry.log.saved.save')}
        </Button>
      )}
      <div className={styles.list}>
        {saved.items.length === 0 ? (
          saved.loading ? (
            <Spin size="small" style={{ margin: 12 }} />
          ) : (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={t('pages.telemetry.log.saved.empty')}
            />
          )
        ) : (
          saved.items.map((item) => (
            <div
              key={item.id}
              className={styles.item}
              onClick={() => {
                setOpen(false);
                onApply(item);
              }}
            >
              <div className={styles.main}>
                <div className={styles.name} title={item.spec.name}>
                  {item.spec.name}
                </div>
                <div className={styles.meta}>
                  {[item.datasourceName, item.spec.shared && item.ownerName]
                    .filter(Boolean)
                    .join(' · ') || t('pages.telemetry.log.saved.noDatasource')}
                </div>
              </div>
              {item.spec.shared && (
                <Tag>{t('pages.telemetry.log.saved.shared')}</Tag>
              )}
              {canSave && item.editable && (
                <>
                  <Button
                    type="text"
                    size="small"
                    icon={<EditOutlined />}
                    title={t('pages.telemetry.log.saved.rename')}
                    aria-label={t('pages.telemetry.log.saved.rename')}
                    onClick={(event) => {
                      event.stopPropagation();
                      setOpen(false);
                      setEditing(item);
                    }}
                  />
                  <Button
                    type="text"
                    size="small"
                    danger
                    icon={<DeleteOutlined />}
                    title={t('common.action.delete')}
                    aria-label={t('common.action.delete')}
                    onClick={(event) => {
                      event.stopPropagation();
                      setOpen(false);
                      confirmRemove(item);
                    }}
                  />
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <>
      <Popover
        trigger="click"
        placement="bottomRight"
        open={open}
        content={panel}
        onOpenChange={setOpen}
      >
        <Button>
          {t('pages.telemetry.log.saved.title')}
          <DownOutlined />
        </Button>
      </Popover>
      <Modal
        title={t(
          editing
            ? 'pages.telemetry.log.saved.rename'
            : 'pages.telemetry.log.saved.save',
        )}
        width={480}
        open={editing !== undefined}
        destroyOnHidden
        confirmLoading={submitting}
        okText={t('common.action.save')}
        onOk={() => void submit()}
        onCancel={() => setEditing(undefined)}
      >
        <Form<NameForm>
          form={form}
          layout="vertical"
          preserve={false}
          initialValues={{ name: editing?.spec.name ?? '', shared: false }}
        >
          <Form.Item
            name="name"
            label={t('pages.telemetry.log.saved.name')}
            rules={[
              {
                required: true,
                whitespace: true,
                message: t('pages.telemetry.log.saved.name.required'),
              },
              { max: TELEMETRY_LIMITS.nameMax },
            ]}
          >
            <Input
              autoFocus
              maxLength={TELEMETRY_LIMITS.nameMax}
              placeholder={t('pages.telemetry.log.saved.name.placeholder')}
              onPressEnter={() => void submit()}
            />
          </Form.Item>
          {!editing && isAdmin && (
            <Form.Item
              name="shared"
              valuePropName="checked"
              extra={t('pages.telemetry.log.saved.shared.hint')}
            >
              <Checkbox>{t('pages.telemetry.log.saved.shared.label')}</Checkbox>
            </Form.Item>
          )}
        </Form>
      </Modal>
    </>
  );
};
