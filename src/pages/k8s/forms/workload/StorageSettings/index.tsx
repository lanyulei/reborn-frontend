import {
  DeleteOutlined,
  DockerOutlined,
  FolderOpenOutlined,
  HddOutlined,
  PlusOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { FormInstance } from 'antd';
import {
  Alert,
  Button,
  Checkbox,
  Empty,
  Form,
  Input,
  InputNumber,
  Modal,
  Popover,
  Select,
  Slider,
  Spin,
  Tooltip,
  Typography,
} from 'antd';
import { inputPlaceholder } from '@/utils/i18n';
import CreatableSelect from '../CreatableSelect';
import type {
  CreateWorkloadFormValues,
  WorkloadKind,
  WorkloadStorageConfigItem,
} from '../types';
import {
  ABSOLUTE_PATH_PATTERN,
  configResourceTypeOptions,
  getAvailableKeys,
  getMountModeOptions,
  isRelativeVolumeItemPath,
  isVolumeItemPath,
  KUBERNETES_NAME_PATTERN,
  STORAGE_QUANTITY_PATTERN,
  volumeTypeOptions,
} from './helpers';
import {
  getConfigResourceLabel,
  getResourceIcon,
  ResourcePlaceholder,
} from './resourceOptions';
import { StorageCardList, StorageEntry } from './StorageCards';
import { accessModeOptions } from './storageDraft';
import useStyles from './styles';
import { useStorageSettings } from './useStorageSettings';

type StorageSettingsProps = {
  form: FormInstance<CreateWorkloadFormValues>;
  type: WorkloadKind;
};

const StorageSettings = ({ form, type }: StorageSettingsProps) => {
  const { styles } = useStyles();
  const {
    t,
    pvcs,
    selectedKeys,
    resourceLoading,
    selectedConfigResources,
    storageModalOpen,
    subPathEditor,
    setSubPathEditor,
    containers,
    storageCategory,
    volumeType,
    storageType,
    configResourceType,
    containerMounts,
    storageItems,
    selectSpecificKeys,
    specificKeyPaths,
    pvcSizeGi,
    pvcOptions,
    storageClassOptions,
    configResourceOptions,
    openSubPathEditor,
    cancelSubPathEditor,
    confirmSubPathEditor,
    activateMounts,
    openStorageModal,
    selectStorageCategory,
    handleVolumeTypeChange,
    selectVolumeClaimTemplate,
    handleConfigResourceTypeChange,
    addSpecificKeyPath,
    removeSpecificKeyPath,
    cancelStorageModal,
    confirmStorageModal,
    editStorageConfig,
    deleteStorageConfig,
  } = useStorageSettings(form);

  const renderPvcSelector = () => (
    <div className={styles.resourceSelector}>
      <Form.Item
        className={styles.resourceItem}
        name="claimName"
        rules={[
          {
            required: true,
            message: t('pages.k8s.forms.workload.storage.pvc.required'),
          },
        ]}
      >
        <Select
          className={styles.resourceSelect}
          classNames={{
            content: styles.resourceSelectContent,
            placeholder: styles.resourceSelectContent,
          }}
          loading={resourceLoading}
          notFoundContent={
            resourceLoading ? (
              <Spin size="small" />
            ) : (
              t('pages.k8s.forms.common.noResources')
            )
          }
          options={pvcOptions}
          placeholder={
            <ResourcePlaceholder
              description={t(
                'pages.k8s.forms.workload.storage.pvc.description',
              )}
              icon={<HddOutlined />}
              title={
                pvcs.length > 0
                  ? t('pages.k8s.forms.workload.storage.pvc.select')
                  : t('pages.k8s.forms.common.noResources')
              }
            />
          }
          showSearch={{ optionFilterProp: 'searchLabel' }}
          onChange={() => activateMounts('volume')}
        />
      </Form.Item>
    </div>
  );

  const renderConfigResourceSelector = () => {
    const resourceLabel = getConfigResourceLabel(configResourceType, t);

    return (
      <div className={styles.resourceSelector}>
        <Form.Item
          className={styles.resourceItem}
          name="configResourceName"
          rules={[
            {
              required: true,
              message: t(
                'pages.k8s.forms.workload.storage.configResource.required',
                {
                  label: resourceLabel,
                },
              ),
            },
          ]}
        >
          <Select
            className={styles.resourceSelect}
            classNames={{
              content: styles.resourceSelectContent,
              placeholder: styles.resourceSelectContent,
            }}
            loading={resourceLoading}
            notFoundContent={
              resourceLoading ? (
                <Spin size="small" />
              ) : (
                t('pages.k8s.forms.common.noResources')
              )
            }
            options={configResourceOptions}
            placeholder={
              <ResourcePlaceholder
                description={t(
                  'pages.k8s.forms.workload.storage.configResource.description',
                  {
                    label: resourceLabel,
                  },
                )}
                icon={getResourceIcon(configResourceType)}
                title={
                  selectedConfigResources.length > 0
                    ? t(
                        'pages.k8s.forms.workload.storage.configResource.select',
                        { label: resourceLabel },
                      )
                    : t('pages.k8s.forms.common.noResources')
                }
              />
            }
            showSearch={{ optionFilterProp: 'searchLabel' }}
            onChange={() => {
              form.setFieldValue('specificKeyPaths', []);
              activateMounts('config');
            }}
          />
        </Form.Item>
      </div>
    );
  };

  const renderVolumeFields = () => {
    if (storageType === 'volumeClaimTemplate') {
      return null;
    }

    if (volumeType === 'persistentVolumeClaim') {
      return renderPvcSelector();
    }

    if (volumeType === 'hostPath') {
      return (
        <>
          <Alert
            className={styles.info}
            title={t('pages.k8s.forms.workload.storage.hostPath.info')}
            showIcon={false}
            type="info"
          />
          <div className={styles.formGrid}>
            <Form.Item
              label={t('pages.k8s.forms.workload.storage.volumeName')}
              name="volumeName"
              rules={[
                {
                  required: true,
                  message: t('pages.k8s.forms.common.volumeName.required'),
                },
                {
                  max: 63,
                  message: t(
                    'pages.k8s.forms.workload.storage.volumeName.maxLength',
                  ),
                },
                {
                  pattern: KUBERNETES_NAME_PATTERN,
                  message: t(
                    'pages.k8s.forms.workload.storage.volumeName.pattern',
                  ),
                },
              ]}
            >
              <Input
                placeholder={t('pages.k8s.forms.common.volumeName.required')}
              />
            </Form.Item>
            <Form.Item
              label={t('pages.k8s.forms.workload.storage.hostPath')}
              name="hostPath"
              rules={[
                {
                  required: true,
                  message: t(
                    'pages.k8s.forms.workload.storage.hostPath.required',
                  ),
                },
                {
                  pattern: ABSOLUTE_PATH_PATTERN,
                  message: t('pages.k8s.forms.workload.storage.absolutePath'),
                },
              ]}
            >
              <Input
                placeholder={t(
                  'pages.k8s.forms.workload.storage.hostPath.required',
                )}
              />
            </Form.Item>
          </div>
        </>
      );
    }

    return (
      <div className={styles.formGrid}>
        <Form.Item
          label={t('pages.k8s.forms.workload.storage.volumeName')}
          name="volumeName"
          rules={[
            {
              required: true,
              message: t('pages.k8s.forms.common.volumeName.required'),
            },
            {
              max: 63,
              message: t(
                'pages.k8s.forms.workload.storage.volumeName.maxLength',
              ),
            },
            {
              pattern: KUBERNETES_NAME_PATTERN,
              message: t('pages.k8s.forms.workload.storage.volumeName.pattern'),
            },
          ]}
        >
          <Input
            placeholder={t('pages.k8s.forms.common.volumeName.required')}
          />
        </Form.Item>
        <Form.Item
          label={t('pages.k8s.forms.workload.storage.sizeLimit')}
          name="emptyDirSizeLimit"
          rules={[
            {
              required: true,
              message: t('pages.k8s.forms.workload.storage.sizeLimit.required'),
            },
            {
              pattern: STORAGE_QUANTITY_PATTERN,
              message: t('pages.k8s.forms.workload.storage.quantity.invalid'),
            },
          ]}
          tooltip={t('pages.k8s.forms.workload.storage.sizeLimit.tip')}
        >
          <Input
            placeholder={t(
              'pages.k8s.forms.workload.storage.quantity.placeholder',
            )}
          />
        </Form.Item>
      </div>
    );
  };

  const renderVolumeClaimTemplateFields = () => (
    <div className={styles.templatePanel}>
      <div className={styles.templateFormGrid}>
        <Form.Item
          className={styles.templateField}
          tooltip={t('pages.k8s.forms.workload.storage.pvcPrefix.tip')}
          label={t('pages.k8s.forms.workload.storage.pvcPrefix')}
          name="pvcNamePrefix"
          rules={[
            {
              required: true,
              message: t('pages.k8s.forms.workload.storage.pvcPrefix.required'),
            },
            {
              max: 253,
              message: t(
                'pages.k8s.forms.workload.storage.pvcPrefix.maxLength',
              ),
            },
            {
              pattern: KUBERNETES_NAME_PATTERN,
              message: t('pages.k8s.forms.workload.storage.pvcPrefix.pattern'),
            },
          ]}
        >
          <Input
            placeholder={t(
              'pages.k8s.forms.workload.storage.pvcPrefix.required',
            )}
          />
        </Form.Item>
        <Form.Item
          className={styles.templateField}
          tooltip={t('pages.k8s.forms.workload.storage.storageClass.tip')}
          label={t('pages.k8s.forms.common.storageClass')}
          name="pvcStorageClassName"
          rules={[
            {
              required: true,
              message: t(
                'pages.k8s.forms.workload.storage.storageClass.required',
              ),
            },
          ]}
        >
          <Select
            allowClear
            loading={resourceLoading}
            notFoundContent={
              resourceLoading ? (
                <Spin size="small" />
              ) : (
                t('pages.k8s.forms.workload.storage.storageClass.empty')
              )
            }
            options={storageClassOptions}
            placeholder={t(
              'pages.k8s.forms.workload.storage.storageClass.required',
            )}
            showSearch
          />
        </Form.Item>
        <Form.Item
          className={styles.templateField}
          tooltip={t('pages.k8s.forms.workload.storage.accessMode.tip')}
          label={t('pages.k8s.forms.common.accessMode')}
          name="pvcAccessModes"
          rules={[
            {
              required: true,
              message: t('pages.k8s.forms.common.accessMode.required'),
            },
          ]}
        >
          <Select
            mode="multiple"
            options={accessModeOptions}
            placeholder={t('pages.k8s.forms.common.accessMode.required')}
          />
        </Form.Item>
        <Form.Item
          className={styles.capacityFormItem}
          label={t('pages.k8s.forms.workload.storage.volumeCapacity')}
          required
        >
          <div className={styles.capacityRow}>
            <Slider
              className={styles.capacitySlider}
              marks={{
                0: '0',
                512: '512Gi',
                1024: '1024Gi',
                1536: '1536Gi',
                2048: '2048Gi',
              }}
              max={2048}
              min={0}
              value={pvcSizeGi ?? 10}
              onChange={(value) =>
                form.setFieldValue('pvcSizeGi', Math.max(value, 1))
              }
            />
            <InputNumber
              className={styles.capacityInput}
              controls={false}
              max={2048}
              min={1}
              placeholder={t(
                'pages.k8s.forms.workload.storage.volumeCapacity.required',
              )}
              suffix="Gi"
              value={pvcSizeGi ?? 10}
              onChange={(value) => form.setFieldValue('pvcSizeGi', value || 1)}
            />
          </div>
        </Form.Item>
      </div>
    </div>
  );

  const renderSubPathEditor = () => (
    <div className={styles.subPathEditor}>
      <div className={styles.subPathHeader}>
        <div className={styles.subPathTitle}>
          {t('pages.k8s.forms.workload.storage.subPath.title')}
        </div>
        <div className={styles.subPathDescription}>
          {t('pages.k8s.forms.workload.storage.subPath.description')}
        </div>
      </div>
      <Input
        autoFocus
        placeholder={t('pages.k8s.forms.workload.storage.subPath')}
        prefix={<FolderOpenOutlined />}
        status={subPathEditor?.error ? 'error' : undefined}
        value={subPathEditor?.value}
        onChange={(event) =>
          setSubPathEditor((current) =>
            current
              ? {
                  ...current,
                  error: undefined,
                  value: event.target.value,
                }
              : current,
          )
        }
        onPressEnter={confirmSubPathEditor}
      />
      {subPathEditor?.error && (
        <div className={styles.subPathError}>{subPathEditor.error}</div>
      )}
      <div className={styles.subPathFooter}>
        <Button onClick={cancelSubPathEditor}>
          {t('common.action.cancel')}
        </Button>
        <Button type="primary" onClick={confirmSubPathEditor}>
          {t('common.action.confirm')}
        </Button>
      </div>
    </div>
  );

  const renderContainerMountRows = () => {
    if (containers.length === 0) {
      return (
        <Empty
          className={styles.empty}
          description={t('pages.k8s.forms.workload.storage.containersFirst')}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      );
    }

    return (
      <div className={styles.mountRows}>
        {containerMounts.map((item, index) => {
          const mountMode = item.mountMode || 'none';
          const disabled = mountMode === 'none';
          const mountPath = item.mountPath?.trim();
          const subPath = item.subPath?.trim();
          const subPathDisabled = disabled || !mountPath;

          return (
            <div className={styles.mountRow} key={item.id}>
              <div className={styles.containerIdentity}>
                <DockerOutlined className={styles.containerIcon} />
                <Typography.Text ellipsis>
                  {item.containerName || `container-${index + 1}`}
                </Typography.Text>
              </div>
              <Form.Item name={['containerMounts', index, 'mountMode']}>
                <Select
                  className={styles.mountControl}
                  options={getMountModeOptions(storageCategory).map(
                    (option) => ({
                      label: t(option.labelId),
                      value: option.value,
                    }),
                  )}
                  placeholder={t(
                    'pages.k8s.forms.workload.storage.mountMode.placeholder',
                  )}
                />
              </Form.Item>
              <Form.Item
                name={['containerMounts', index, 'mountPath']}
                dependencies={[['containerMounts', index, 'mountMode']]}
                rules={
                  disabled
                    ? []
                    : [
                        {
                          required: true,
                          message: t(
                            'pages.k8s.forms.workload.storage.mountPath.required',
                          ),
                        },
                        {
                          pattern: ABSOLUTE_PATH_PATTERN,
                          message: t(
                            'pages.k8s.forms.workload.storage.absolutePath',
                          ),
                        },
                      ]
                }
              >
                <Input
                  className={styles.mountControl}
                  disabled={disabled}
                  placeholder={t('pages.k8s.forms.workload.storage.mountPath')}
                  prefix={<SettingOutlined />}
                  suffix={
                    <Popover
                      arrow
                      content={renderSubPathEditor()}
                      open={subPathEditor?.index === index}
                      placement="topRight"
                      trigger="click"
                      onOpenChange={(open) => {
                        if (open) {
                          openSubPathEditor(index);
                          return;
                        }
                        cancelSubPathEditor();
                      }}
                    >
                      <Tooltip
                        title={t(
                          'pages.k8s.forms.workload.storage.subPath.title',
                        )}
                      >
                        <Button
                          aria-label={t(
                            'pages.k8s.forms.workload.storage.subPath.title',
                          )}
                          className={[
                            styles.subPathTrigger,
                            subPath ? styles.subPathTriggerActive : '',
                          ].join(' ')}
                          disabled={subPathDisabled}
                          icon={<FolderOpenOutlined />}
                          size="small"
                          type="text"
                        />
                      </Tooltip>
                    </Popover>
                  }
                />
              </Form.Item>
              <Form.Item
                hidden
                name={['containerMounts', index, 'subPath']}
                rules={[
                  {
                    validator: (_, value) =>
                      !value || isVolumeItemPath(value)
                        ? Promise.resolve()
                        : Promise.reject(
                            new Error(
                              t(
                                'pages.k8s.forms.workload.storage.subPath.invalid',
                              ),
                            ),
                          ),
                  },
                ]}
              >
                <Input placeholder={inputPlaceholder()} />
              </Form.Item>
            </div>
          );
        })}
      </div>
    );
  };

  const renderSpecificKeyPaths = () => {
    if (!selectSpecificKeys) {
      return null;
    }

    // 键读不到（无权限等）时不限制数量，键名可直接输入
    const addDisabled =
      (selectedKeys.length > 0 &&
        specificKeyPaths.length >= selectedKeys.length) ||
      specificKeyPaths.some((item) => !item.keyName || !item.path?.trim());

    return (
      <div className={styles.keyRows}>
        <div className={styles.keyEditor}>
          {specificKeyPaths.map((item, index) => (
            <div className={styles.keyRow} key={item.id}>
              <Form.Item
                name={['specificKeyPaths', index, 'keyName']}
                rules={[
                  {
                    required: true,
                    message: t('pages.k8s.forms.workload.storage.key.required'),
                  },
                ]}
              >
                <CreatableSelect
                  items={getAvailableKeys(
                    selectedKeys,
                    specificKeyPaths,
                    item.keyName,
                  )}
                  placeholder={t('pages.k8s.form.key')}
                />
              </Form.Item>
              <Form.Item
                className={styles.keyValueField}
                name={['specificKeyPaths', index, 'path']}
                rules={[
                  {
                    required: true,
                    message: t(
                      'pages.k8s.forms.workload.storage.path.required',
                    ),
                  },
                  {
                    validator: (_, value) =>
                      isRelativeVolumeItemPath(value)
                        ? Promise.resolve()
                        : Promise.reject(
                            new Error(
                              t(
                                'pages.k8s.forms.workload.storage.relativePath.required',
                              ),
                            ),
                          ),
                  },
                ]}
              >
                <Input
                  placeholder={t(
                    'pages.k8s.forms.workload.storage.relativePath',
                  )}
                />
              </Form.Item>
              <Button
                aria-label={t(
                  'pages.k8s.forms.workload.storage.keyPath.delete',
                )}
                className={styles.deleteButton}
                icon={<DeleteOutlined />}
                type="text"
                onClick={() => removeSpecificKeyPath(index)}
              />
            </div>
          ))}
        </div>
        <div className={styles.keyFooter}>
          <Button disabled={addDisabled} onClick={addSpecificKeyPath}>
            <PlusOutlined />
            {t('pages.k8s.form.add')}
          </Button>
        </div>
      </div>
    );
  };

  const renderSpecificKeySelector = () => {
    if (storageCategory !== 'config') {
      return null;
    }

    return (
      <div className={styles.specificPanel}>
        <div className={styles.specificHeader}>
          <Form.Item name="selectSpecificKeys" valuePropName="checked">
            <Checkbox />
          </Form.Item>
          <div>
            <div className={styles.specificText}>
              {t('pages.k8s.forms.workload.storage.specificKeys')}
            </div>
            <div className={styles.specificDescription}>
              {t('pages.k8s.forms.workload.storage.specificKeys.description')}
            </div>
          </div>
        </div>
        {renderSpecificKeyPaths()}
      </div>
    );
  };

  const renderVolumeTypeTabs = () => (
    <div className={styles.typeTabs}>
      {volumeTypeOptions.map((option) => (
        <button
          aria-pressed={option.value === volumeType}
          className={[
            styles.typeTab,
            option.value === volumeType ? styles.typeTabActive : '',
          ].join(' ')}
          key={option.value}
          type="button"
          onClick={() => handleVolumeTypeChange(option.value)}
        >
          {t(option.labelId)}
        </button>
      ))}
    </div>
  );

  const renderConfigResourceTypeTabs = () => (
    <div className={styles.typeTabs}>
      {configResourceTypeOptions.map((option) => (
        <button
          aria-pressed={option.value === configResourceType}
          className={[
            styles.typeTab,
            option.value === configResourceType ? styles.typeTabActive : '',
          ].join(' ')}
          key={option.value}
          type="button"
          onClick={() => handleConfigResourceTypeChange(option.value)}
        >
          {t(option.labelId)}
        </button>
      ))}
    </div>
  );

  const renderSelectedStorage = () => (
    <>
      {storageType !== 'volumeClaimTemplate' &&
        (storageCategory === 'volume'
          ? renderVolumeTypeTabs()
          : renderConfigResourceTypeTabs())}
      <div className={styles.panel}>
        {storageType === 'volumeClaimTemplate'
          ? renderVolumeClaimTemplateFields()
          : storageCategory === 'volume'
            ? renderVolumeFields()
            : renderConfigResourceSelector()}
        {renderContainerMountRows()}
        {renderSpecificKeySelector()}
      </div>
    </>
  );

  const getConfiguredStorageTitle = (item?: WorkloadStorageConfigItem) => {
    const currentStorageType = item?.storageType || storageType;
    const currentStorageCategory = item?.storageCategory || storageCategory;

    if (currentStorageType === 'volumeClaimTemplate') {
      return t('pages.k8s.forms.workload.storage.volumeClaimTemplate');
    }
    if (currentStorageCategory === 'volume') {
      return t('pages.k8s.forms.workload.storage.volume.mount');
    }
    return t('pages.k8s.forms.workload.storage.config.mount');
  };

  const addStorageActions = {
    onAddVolumeMount: () =>
      openStorageModal(() => selectStorageCategory('volume')),
    onAddConfigMount: () =>
      openStorageModal(() => selectStorageCategory('config')),
    onAddClaimTemplate: () => openStorageModal(selectVolumeClaimTemplate),
  };

  return (
    <div>
      {storageItems.length === 0 ? (
        <>
          <div className={styles.storageTitle}>
            {t('pages.k8s.forms.common.storage')}
          </div>
          <StorageEntry type={type} {...addStorageActions} />
        </>
      ) : (
        <StorageCardList
          type={type}
          items={storageItems}
          onEdit={editStorageConfig}
          onDelete={deleteStorageConfig}
          {...addStorageActions}
        />
      )}
      <Modal
        destroyOnHidden
        keyboard={false}
        mask={{ closable: false }}
        open={storageModalOpen}
        title={getConfiguredStorageTitle()}
        width={960}
        onCancel={cancelStorageModal}
        onOk={confirmStorageModal}
      >
        {storageCategory &&
          storageCategory !== 'none' &&
          renderSelectedStorage()}
      </Modal>
    </div>
  );
};

export default StorageSettings;
