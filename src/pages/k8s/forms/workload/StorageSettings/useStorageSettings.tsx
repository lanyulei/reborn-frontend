// 存储设置的状态与操作：表单监听、候选资源、挂载归一化、存储弹窗的开关 / 确认 / 编辑 / 删除
import { HddOutlined } from '@ant-design/icons';
import type { FormInstance } from 'antd';
import { App, Form } from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useT } from '@/utils/i18n';
import { useWizardScope } from '../context';
import {
  useConfigResourceKeys,
  useConfigResources,
  useVolumeCandidates,
} from '../resources';
import type {
  CreateWorkloadContainerValues,
  CreateWorkloadFormValues,
  WorkloadConfigResourceType,
  WorkloadContainerMountItem,
  WorkloadStorageCategory,
  WorkloadStorageConfigItem,
  WorkloadStorageKeyPathItem,
  WorkloadVolumeType,
} from '../types';
import {
  ABSOLUTE_PATH_PATTERN,
  activateEmptyMounts,
  createStorageKeyPathItem,
  isVolumeItemPath,
  normalizeContainerMounts,
} from './helpers';
import {
  getConfigResourceLabel,
  getPvcMetrics,
  getResourceIcon,
  ResourceOptionContent,
} from './resourceOptions';
import {
  createStorageConfigId,
  getInitialStorageDraftValues,
  storageFieldNames,
} from './storageDraft';

type SubPathEditorState = {
  index: number;
  value: string;
  error?: string;
};

export const useStorageSettings = (
  form: FormInstance<CreateWorkloadFormValues>,
) => {
  const { message } = App.useApp();
  const t = useT();
  const { clusterId } = useWizardScope();
  const storageSnapshotRef = useRef<Partial<CreateWorkloadFormValues> | null>(
    null,
  );
  const [storageModalOpen, setStorageModalOpen] = useState(false);
  const [editingStorageIndex, setEditingStorageIndex] = useState<number | null>(
    null,
  );
  const [subPathEditor, setSubPathEditor] = useState<SubPathEditorState | null>(
    null,
  );
  const namespace = Form.useWatch('namespace', {
    form,
    preserve: true,
  });
  const containers =
    (Form.useWatch('containers', {
      form,
      preserve: true,
    }) as CreateWorkloadContainerValues[]) || [];
  const storageCategory = Form.useWatch('storageCategory', {
    form,
    preserve: true,
  });
  const volumeType = Form.useWatch('volumeType', {
    form,
    preserve: true,
  });
  const storageType = Form.useWatch('storageType', {
    form,
    preserve: true,
  });
  const configResourceType = Form.useWatch('configResourceType', {
    form,
    preserve: true,
  });
  const containerMounts =
    (Form.useWatch('containerMounts', {
      form,
      preserve: true,
    }) as WorkloadContainerMountItem[]) || [];
  const storageItems =
    (Form.useWatch('storageItems', {
      form,
      preserve: true,
    }) as WorkloadStorageConfigItem[]) || [];
  const selectSpecificKeys = Form.useWatch('selectSpecificKeys', {
    form,
    preserve: true,
  });
  const specificKeyPaths =
    (Form.useWatch('specificKeyPaths', {
      form,
      preserve: true,
    }) as WorkloadStorageKeyPathItem[]) || [];
  const configResourceName = Form.useWatch('configResourceName', {
    form,
    preserve: true,
  });
  const pvcSizeGi = Form.useWatch('pvcSizeGi', {
    form,
    preserve: true,
  });
  const {
    pvcs,
    storageClasses,
    loading: volumeLoading,
  } = useVolumeCandidates(clusterId, namespace, storageCategory, storageType);
  const {
    configMaps,
    secrets,
    loading: configLoading,
  } = useConfigResources(clusterId, namespace, storageCategory === 'config');
  const { keys: selectedKeys } = useConfigResourceKeys(
    clusterId,
    namespace,
    storageCategory === 'config' ? configResourceType : undefined,
    configResourceName,
  );
  const resourceLoading = volumeLoading || configLoading;

  const selectedConfigResources =
    configResourceType === 'secret' ? secrets : configMaps;

  const pvcOptions = useMemo(
    () =>
      pvcs.map((item) => ({
        label: (
          <ResourceOptionContent
            description={
              item.storageClassName ||
              t('pages.k8s.forms.workload.storage.defaultStorageClass')
            }
            icon={<HddOutlined />}
            metrics={getPvcMetrics(item, t)}
            title={item.name}
          />
        ),
        searchLabel: item.name,
        value: item.name,
      })),
    [pvcs, t],
  );

  const storageClassOptions = useMemo(
    () =>
      storageClasses.map((item) => ({
        label: item,
        value: item,
      })),
    [storageClasses],
  );

  const configResourceOptions = useMemo(
    () =>
      selectedConfigResources.map((item) => ({
        label: (
          <ResourceOptionContent
            description={getConfigResourceLabel(configResourceType, t)}
            icon={getResourceIcon(configResourceType)}
            title={item}
          />
        ),
        searchLabel: item,
        value: item,
      })),
    [configResourceType, selectedConfigResources, t],
  );

  const normalizeMounts = useCallback(
    (category = storageCategory) =>
      normalizeContainerMounts(
        containers,
        (form.getFieldValue('containerMounts') ||
          []) as WorkloadContainerMountItem[],
        category,
      ),
    [containers, form, storageCategory],
  );

  const updateMounts = useCallback(
    (nextMounts: WorkloadContainerMountItem[]) => {
      form.setFieldValue('containerMounts', nextMounts);
    },
    [form],
  );

  const openSubPathEditor = (index: number) => {
    const mount = form.getFieldValue(['containerMounts', index]);

    setSubPathEditor({
      index,
      value: mount?.subPath || '',
    });
  };

  const cancelSubPathEditor = () => {
    setSubPathEditor(null);
  };

  const confirmSubPathEditor = () => {
    if (!subPathEditor) {
      return;
    }

    const nextValue = subPathEditor.value.trim();

    if (nextValue && !isVolumeItemPath(nextValue)) {
      setSubPathEditor({
        ...subPathEditor,
        error: t('pages.k8s.forms.workload.storage.subPath.invalid'),
      });
      return;
    }

    form.setFieldValue(
      ['containerMounts', subPathEditor.index, 'subPath'],
      nextValue || undefined,
    );
    setSubPathEditor(null);
  };

  const activateMounts = useCallback(
    (category = storageCategory) => {
      updateMounts(activateEmptyMounts(normalizeMounts(category), category));
    },
    [normalizeMounts, storageCategory, updateMounts],
  );

  const getStorageSnapshot = useCallback(() => {
    const snapshot: Partial<CreateWorkloadFormValues> = {};

    storageFieldNames.forEach((fieldName) => {
      snapshot[fieldName] = structuredClone(form.getFieldValue(fieldName));
    });

    return snapshot;
  }, [form]);

  const restoreStorageSnapshot = useCallback(() => {
    const snapshot = storageSnapshotRef.current;

    if (!snapshot) {
      return;
    }

    form.setFieldsValue(snapshot);
    updateMounts(
      (snapshot.containerMounts || []) as WorkloadContainerMountItem[],
    );
    storageSnapshotRef.current = null;
  }, [form, updateMounts]);

  const openStorageModal = useCallback(
    (setupStorage: () => void) => {
      storageSnapshotRef.current = getStorageSnapshot();
      setEditingStorageIndex(null);
      setSubPathEditor(null);
      form.setFieldsValue(getInitialStorageDraftValues());
      setupStorage();
      setStorageModalOpen(true);
    },
    [form, getStorageSnapshot],
  );

  useEffect(() => {
    const normalized = normalizeMounts();
    const currentValue = JSON.stringify(
      containerMounts.map((item) => ({
        containerId: item.containerId,
        containerName: item.containerName,
        id: item.id,
        mountMode: item.mountMode,
        mountPath: item.mountPath,
        subPath: item.subPath,
      })),
    );
    const nextValue = JSON.stringify(
      normalized.map((item) => ({
        containerId: item.containerId,
        containerName: item.containerName,
        id: item.id,
        mountMode: item.mountMode,
        mountPath: item.mountPath,
        subPath: item.subPath,
      })),
    );

    if (currentValue !== nextValue) {
      updateMounts(normalized);
    }
  }, [containerMounts, normalizeMounts, updateMounts]);

  useEffect(() => {
    if (storageItems.length === 0) {
      return;
    }

    const normalizedItems = storageItems.map((item) => ({
      ...item,
      containerMounts: normalizeContainerMounts(
        containers,
        item.containerMounts || [],
        item.storageCategory,
      ),
    }));
    const currentValue = JSON.stringify(
      storageItems.map((item) => item.containerMounts || []),
    );
    const nextValue = JSON.stringify(
      normalizedItems.map((item) => item.containerMounts || []),
    );

    if (currentValue !== nextValue) {
      form.setFieldValue('storageItems', normalizedItems);
    }
  }, [containers, form, storageItems]);

  useEffect(() => {
    if (
      storageType === 'volumeClaimTemplate' &&
      storageClasses.length > 0 &&
      !form.getFieldValue('pvcStorageClassName')
    ) {
      form.setFieldValue('pvcStorageClassName', storageClasses[0]);
    }
  }, [form, storageClasses, storageType]);

  useEffect(() => {
    if (!selectSpecificKeys) {
      return;
    }

    if (specificKeyPaths.length === 0) {
      form.setFieldValue('specificKeyPaths', [createStorageKeyPathItem()]);
    }
  }, [form, selectSpecificKeys, specificKeyPaths.length]);

  const selectStorageCategory = (
    category: Exclude<WorkloadStorageCategory, 'none'>,
  ) => {
    const nextType =
      category === 'volume' ? 'persistentVolumeClaim' : 'configMap';

    form.setFieldsValue({
      storageCategory: category,
      storageType: nextType,
      volumeType: category === 'volume' ? 'persistentVolumeClaim' : volumeType,
      configResourceType:
        category === 'config' ? 'configMap' : configResourceType,
      configResourceName: undefined,
      claimName: undefined,
      claimStorageClassName: undefined,
      claimCapacity: undefined,
      claimAccessModes: undefined,
      pvcNamePrefix: undefined,
      pvcStorageClassName: undefined,
      pvcAccessModes: ['ReadWriteOnce'],
      pvcSizeGi: 10,
      selectSpecificKeys: false,
      specificKeyPaths: [],
    });
    updateMounts(normalizeMounts(category));
  };

  const resetStorageCategory = () => {
    form.setFieldsValue({
      storageCategory: 'none',
      storageType: 'none',
      volumeType: 'persistentVolumeClaim',
      configResourceType: 'configMap',
      claimName: undefined,
      claimStorageClassName: undefined,
      claimCapacity: undefined,
      claimAccessModes: undefined,
      pvcNamePrefix: undefined,
      pvcStorageClassName: undefined,
      pvcAccessModes: ['ReadWriteOnce'],
      pvcSizeGi: 10,
      configResourceName: undefined,
      selectSpecificKeys: false,
      specificKeyPaths: [],
    });
    updateMounts(normalizeMounts('none'));
  };

  const handleVolumeTypeChange = (nextVolumeType: WorkloadVolumeType) => {
    form.setFieldsValue({
      storageType: nextVolumeType,
      volumeType: nextVolumeType,
      claimName: undefined,
      claimStorageClassName: undefined,
      claimCapacity: undefined,
      claimAccessModes: undefined,
    });

    if (nextVolumeType !== 'persistentVolumeClaim') {
      activateMounts('volume');
    }
  };

  const selectVolumeClaimTemplate = () => {
    form.setFieldsValue({
      storageCategory: 'volume',
      storageType: 'volumeClaimTemplate',
      volumeType: 'persistentVolumeClaim',
      claimName: undefined,
      claimStorageClassName: undefined,
      claimCapacity: undefined,
      claimAccessModes: undefined,
      pvcNamePrefix: form.getFieldValue('pvcNamePrefix') || '',
      pvcStorageClassName: form.getFieldValue('pvcStorageClassName'),
      pvcAccessModes: form.getFieldValue('pvcAccessModes') || ['ReadWriteOnce'],
      pvcSizeGi: form.getFieldValue('pvcSizeGi') || 10,
      selectSpecificKeys: false,
      specificKeyPaths: [],
    });
    activateMounts('volume');
  };

  const handleConfigResourceTypeChange = (
    nextResourceType: WorkloadConfigResourceType,
  ) => {
    form.setFieldsValue({
      configResourceName: undefined,
      configResourceType: nextResourceType,
      selectSpecificKeys: false,
      specificKeyPaths: [],
      storageType: nextResourceType,
    });
    activateMounts('config');
  };

  const addSpecificKeyPath = () => {
    const hasIncompleteItem = specificKeyPaths.some(
      (item) => !item.keyName || !item.path?.trim(),
    );

    if (
      hasIncompleteItem ||
      (selectedKeys.length > 0 &&
        specificKeyPaths.length >= selectedKeys.length)
    ) {
      return;
    }

    form.setFieldValue('specificKeyPaths', [
      ...specificKeyPaths,
      createStorageKeyPathItem(),
    ]);
  };

  const removeSpecificKeyPath = (index: number) => {
    form.setFieldValue(
      'specificKeyPaths',
      specificKeyPaths.filter((_, itemIndex) => itemIndex !== index),
    );
  };

  const cancelStorageModal = () => {
    restoreStorageSnapshot();
    setEditingStorageIndex(null);
    setSubPathEditor(null);
    setStorageModalOpen(false);
  };

  const validateContainerMountFields = async () => {
    const mounts =
      (form.getFieldValue('containerMounts') as WorkloadContainerMountItem[]) ||
      [];
    const fieldErrors = mounts.flatMap((mount, index) => {
      const mountMode = mount.mountMode || 'none';

      if (mountMode === 'none') {
        return [
          {
            errors: [],
            name: ['containerMounts', index, 'mountPath'],
          },
          {
            errors: [],
            name: ['containerMounts', index, 'subPath'],
          },
        ];
      }

      const mountPath = mount.mountPath?.trim();
      const subPath = mount.subPath?.trim();
      const errors: { errors: string[]; name: (number | string)[] }[] = [];

      if (!mountPath) {
        errors.push({
          errors: [t('pages.k8s.forms.workload.storage.mountPath.required')],
          name: ['containerMounts', index, 'mountPath'],
        });
      } else if (!ABSOLUTE_PATH_PATTERN.test(mountPath)) {
        errors.push({
          errors: [t('pages.k8s.forms.workload.storage.absolutePath')],
          name: ['containerMounts', index, 'mountPath'],
        });
      } else {
        errors.push({
          errors: [],
          name: ['containerMounts', index, 'mountPath'],
        });
      }

      if (subPath && !isVolumeItemPath(subPath)) {
        errors.push({
          errors: [t('pages.k8s.forms.workload.storage.subPath.invalid')],
          name: ['containerMounts', index, 'subPath'],
        });
      } else {
        errors.push({
          errors: [],
          name: ['containerMounts', index, 'subPath'],
        });
      }

      return errors;
    });
    const hasErrors = fieldErrors.some((field) => field.errors.length > 0);

    if (!hasErrors) {
      form.setFields(fieldErrors as Parameters<typeof form.setFields>[0]);
      return;
    }

    form.setFields(fieldErrors as Parameters<typeof form.setFields>[0]);
    const incomplete = t(
      'pages.k8s.forms.workload.storage.mountPath.incomplete',
    );
    message.warning(incomplete);
    throw new Error(incomplete);
  };

  const confirmStorageModal = async () => {
    try {
      await form.validateFields(storageFieldNames);
      await validateContainerMountFields();
    } catch {
      // 校验未通过：字段已就地标红（挂载路径另有提示），停在弹窗里
      return;
    }
    const selectedPvc = pvcs.find(
      (item) => item.name === form.getFieldValue('claimName'),
    );
    const nextItem: WorkloadStorageConfigItem = {
      id:
        editingStorageIndex === null
          ? createStorageConfigId()
          : storageItems[editingStorageIndex]?.id || createStorageConfigId(),
      storageCategory,
      storageType,
      volumeType,
      configResourceType,
      volumeName: form.getFieldValue('volumeName'),
      emptyDirSizeLimit: form.getFieldValue('emptyDirSizeLimit'),
      hostPath: form.getFieldValue('hostPath'),
      claimName: form.getFieldValue('claimName'),
      claimStorageClassName: selectedPvc?.storageClassName,
      claimCapacity: selectedPvc?.capacity,
      claimAccessModes: selectedPvc?.accessModes,
      pvcNamePrefix: form.getFieldValue('pvcNamePrefix'),
      pvcStorageClassName: form.getFieldValue('pvcStorageClassName'),
      pvcAccessModes: form.getFieldValue('pvcAccessModes'),
      pvcSizeGi: form.getFieldValue('pvcSizeGi'),
      configResourceName: form.getFieldValue('configResourceName'),
      containerMounts: form.getFieldValue('containerMounts'),
      selectSpecificKeys: form.getFieldValue('selectSpecificKeys'),
      specificKeyPaths: form.getFieldValue('specificKeyPaths'),
    };
    const nextItems = [...storageItems];

    if (editingStorageIndex === null) {
      nextItems.push(nextItem);
    } else {
      nextItems[editingStorageIndex] = nextItem;
    }

    form.setFieldValue('storageItems', nextItems);
    storageSnapshotRef.current = null;
    setEditingStorageIndex(null);
    setSubPathEditor(null);
    resetStorageCategory();
    setStorageModalOpen(false);
  };

  const editStorageConfig = (
    item: WorkloadStorageConfigItem,
    index: number,
  ) => {
    storageSnapshotRef.current = getStorageSnapshot();
    setEditingStorageIndex(index);
    form.setFieldsValue({
      storageCategory: item.storageCategory,
      storageType: item.storageType,
      volumeType: item.volumeType,
      configResourceType: item.configResourceType,
      volumeName: item.volumeName,
      emptyDirSizeLimit: item.emptyDirSizeLimit,
      hostPath: item.hostPath,
      claimName: item.claimName,
      claimStorageClassName: item.claimStorageClassName,
      claimCapacity: item.claimCapacity,
      claimAccessModes: item.claimAccessModes,
      pvcNamePrefix: item.pvcNamePrefix,
      pvcStorageClassName: item.pvcStorageClassName,
      pvcAccessModes: item.pvcAccessModes,
      pvcSizeGi: item.pvcSizeGi,
      configResourceName: item.configResourceName,
      containerMounts: item.containerMounts,
      selectSpecificKeys: item.selectSpecificKeys,
      specificKeyPaths: item.specificKeyPaths,
    });
    setSubPathEditor(null);
    setStorageModalOpen(true);
  };

  const deleteStorageConfig = (index: number) => {
    form.setFieldValue(
      'storageItems',
      storageItems.filter((_, itemIndex) => itemIndex !== index),
    );
  };

  return {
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
  };
};
