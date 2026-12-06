/**
 * 内置步骤（builtin/<name>@1）与平台作业（platform/<name>@1）的表单结构：画布编辑器按此渲染 with 表单。
 * 键名以执行节点的实现为准（backend/cicd/internal/runner/builtin.go 与 core/internal/biz/cicd/platform.go）。
 * builtin/checkout@1 在作业开始时隐式执行，不在这里提供。
 */

export type BuiltinFieldType =
  | 'string'
  | 'textarea'
  | 'number'
  | 'bool'
  | 'enum';

export interface BuiltinField {
  key: string;
  type: BuiltinFieldType;
  /** 文案键 pages.cicd.builtin.<uses>.<key> */
  labelId: string;
  tooltipId?: string;
  required?: boolean;
  default?: string;
  placeholder?: string;
  options?: string[];
}

export interface BuiltinMeta {
  uses: string;
  labelId: string;
  fields: BuiltinField[];
  /** 是否出现在「添加」菜单里（platform/observe 只能由模板写出） */
  offered?: boolean;
}

export const BUILTIN_STEPS: BuiltinMeta[] = [
  {
    uses: 'builtin/build-image@1',
    labelId: 'pages.cicd.builtin.build-image',
    fields: [
      {
        key: 'context',
        type: 'string',
        labelId: 'pages.cicd.builtin.build-image.context',
        default: '.',
      },
      {
        key: 'dockerfile',
        type: 'string',
        labelId: 'pages.cicd.builtin.build-image.dockerfile',
        default: 'Dockerfile',
      },
      {
        key: 'tags',
        type: 'string',
        labelId: 'pages.cicd.builtin.build-image.tags',
        tooltipId: 'pages.cicd.builtin.build-image.tags.tooltip',
        placeholder: `\${IMAGE}:\${VERSION}`,
      },
      {
        key: 'build_args',
        type: 'textarea',
        labelId: 'pages.cicd.builtin.build-image.build_args',
        tooltipId: 'pages.cicd.builtin.build-image.build_args.tooltip',
        placeholder: 'KEY=VALUE,KEY2=VALUE2',
      },
      {
        key: 'push',
        type: 'bool',
        labelId: 'pages.cicd.builtin.build-image.push',
        default: 'true',
      },
    ],
  },
  {
    uses: 'builtin/cache@1',
    labelId: 'pages.cicd.builtin.cache',
    fields: [
      {
        key: 'key',
        type: 'string',
        labelId: 'pages.cicd.builtin.cache.key',
        required: true,
        placeholder: `go-\${hash(go.sum)}`,
      },
      {
        key: 'paths',
        type: 'textarea',
        labelId: 'pages.cicd.builtin.cache.paths',
        tooltipId: 'pages.cicd.builtin.cache.paths.tooltip',
        required: true,
      },
      {
        key: 'restore_keys',
        type: 'textarea',
        labelId: 'pages.cicd.builtin.cache.restore_keys',
        tooltipId: 'pages.cicd.builtin.cache.restore_keys.tooltip',
        placeholder: 'go-',
      },
    ],
  },
  {
    uses: 'builtin/junit-report@1',
    labelId: 'pages.cicd.builtin.junit-report',
    fields: [
      {
        key: 'path',
        type: 'string',
        labelId: 'pages.cicd.builtin.junit-report.path',
        default: '**/junit*.xml',
      },
    ],
  },
  {
    uses: 'builtin/coverage-report@1',
    labelId: 'pages.cicd.builtin.coverage-report',
    fields: [
      {
        key: 'path',
        type: 'string',
        labelId: 'pages.cicd.builtin.coverage-report.path',
        required: true,
      },
      {
        key: 'format',
        type: 'enum',
        labelId: 'pages.cicd.builtin.coverage-report.format',
        tooltipId: 'pages.cicd.builtin.coverage-report.format.tooltip',
        options: ['lcov', 'cobertura', 'go', 'percent'],
      },
    ],
  },
  {
    uses: 'builtin/trivy@1',
    labelId: 'pages.cicd.builtin.trivy',
    fields: [
      {
        key: 'image',
        type: 'string',
        labelId: 'pages.cicd.builtin.trivy.image',
        tooltipId: 'pages.cicd.builtin.trivy.image.tooltip',
      },
      {
        key: 'fail_on',
        type: 'enum',
        labelId: 'pages.cicd.builtin.trivy.fail_on',
        options: ['critical', 'high', 'none'],
        default: 'critical',
      },
    ],
  },
  {
    uses: 'builtin/sbom@1',
    labelId: 'pages.cicd.builtin.sbom',
    fields: [
      {
        key: 'image',
        type: 'string',
        labelId: 'pages.cicd.builtin.sbom.image',
        tooltipId: 'pages.cicd.builtin.sbom.image.tooltip',
        placeholder: `\${IMAGE}@\${IMAGE_DIGEST}`,
      },
      {
        key: 'artifact',
        type: 'string',
        labelId: 'pages.cicd.builtin.sbom.artifact',
        tooltipId: 'pages.cicd.builtin.sbom.artifact.tooltip',
        default: 'sbom',
      },
      {
        key: 'format',
        type: 'enum',
        labelId: 'pages.cicd.builtin.sbom.format',
        options: ['cyclonedx-json'],
      },
    ],
  },
  {
    uses: 'builtin/sign@1',
    labelId: 'pages.cicd.builtin.sign',
    fields: [
      {
        key: 'key',
        type: 'string',
        labelId: 'pages.cicd.builtin.sign.key',
        tooltipId: 'pages.cicd.builtin.sign.key.tooltip',
        required: true,
        placeholder: 'COSIGN_KEY',
      },
      {
        key: 'key_password',
        type: 'string',
        labelId: 'pages.cicd.builtin.sign.key_password',
        tooltipId: 'pages.cicd.builtin.sign.key_password.tooltip',
        placeholder: 'COSIGN_PASSWORD',
      },
      {
        key: 'image',
        type: 'string',
        labelId: 'pages.cicd.builtin.sign.image',
        tooltipId: 'pages.cicd.builtin.sign.image.tooltip',
        placeholder: `\${IMAGE}@\${IMAGE_DIGEST}`,
      },
      {
        // 缺省由节点判断（本作业前面生成过同一摘要的 SBOM 即附上），所以不用开关
        key: 'attest_sbom',
        type: 'enum',
        labelId: 'pages.cicd.builtin.sign.attest_sbom',
        tooltipId: 'pages.cicd.builtin.sign.attest_sbom.tooltip',
        options: ['true', 'false'],
      },
      {
        key: 'attest_provenance',
        type: 'bool',
        labelId: 'pages.cicd.builtin.sign.attest_provenance',
        tooltipId: 'pages.cicd.builtin.sign.attest_provenance.tooltip',
        default: 'true',
      },
      {
        key: 'tlog',
        type: 'bool',
        labelId: 'pages.cicd.builtin.sign.tlog',
        tooltipId: 'pages.cicd.builtin.sign.tlog.tooltip',
        default: 'false',
      },
    ],
  },
  {
    uses: 'builtin/upload-artifact@1',
    labelId: 'pages.cicd.builtin.upload-artifact',
    fields: [
      {
        key: 'name',
        type: 'string',
        labelId: 'pages.cicd.builtin.upload-artifact.name',
        tooltipId: 'pages.cicd.builtin.upload-artifact.name.tooltip',
        required: true,
        placeholder: 'dist',
      },
      {
        key: 'paths',
        type: 'textarea',
        labelId: 'pages.cicd.builtin.upload-artifact.paths',
        tooltipId: 'pages.cicd.builtin.cache.paths.tooltip',
        required: true,
      },
    ],
  },
  {
    uses: 'builtin/download-artifact@1',
    labelId: 'pages.cicd.builtin.download-artifact',
    fields: [
      {
        key: 'name',
        type: 'string',
        labelId: 'pages.cicd.builtin.download-artifact.name',
        tooltipId: 'pages.cicd.builtin.download-artifact.name.tooltip',
        required: true,
        placeholder: 'dist',
      },
      {
        key: 'path',
        type: 'string',
        labelId: 'pages.cicd.builtin.download-artifact.path',
        tooltipId: 'pages.cicd.builtin.download-artifact.path.tooltip',
        placeholder: '.',
      },
    ],
  },
];

export const PLATFORM_JOBS: BuiltinMeta[] = [
  {
    uses: 'platform/deploy@1',
    labelId: 'pages.cicd.builtin.deploy',
    offered: true,
    fields: [
      {
        key: 'environment',
        type: 'string',
        labelId: 'pages.cicd.builtin.deploy.environment',
        required: true,
      },
    ],
  },
  {
    uses: 'platform/wait@1',
    labelId: 'pages.cicd.builtin.wait',
    offered: true,
    fields: [
      {
        key: 'seconds',
        type: 'number',
        labelId: 'pages.cicd.builtin.wait.seconds',
        required: true,
      },
    ],
  },
  {
    uses: 'platform/observe@1',
    labelId: 'pages.cicd.builtin.observe',
    fields: [
      {
        key: 'timeout',
        type: 'number',
        labelId: 'pages.cicd.builtin.observe.timeout',
      },
    ],
  },
];

export const findBuiltin = (
  uses: string | undefined,
): BuiltinMeta | undefined =>
  uses
    ? [...BUILTIN_STEPS, ...PLATFORM_JOBS].find((m) => m.uses === uses)
    : undefined;
