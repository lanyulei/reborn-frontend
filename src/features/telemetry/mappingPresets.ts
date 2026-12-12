/**
 * 字段映射预设：常见采集器写出来的缺省字段名，数据源表单里一键填充（后端只存结果）。
 * 同一个采集器写到不同后端的字段名不一样，所以按「采集器 × 数据源类型」给；没有给出的组合不提供该预设。
 * 这些只是各采集器缺省配置下的字段名，实际部署改过字段名时要以后端里真实的字段为准。
 */
import type {
  TelemetryKind,
  TelemetryMapping,
} from '@/services/telemetry/typings';

export type MappingPresetKey = 'fluentbit' | 'vector' | 'promtail' | 'otel';

export interface MappingPreset {
  key: MappingPresetKey;
  /** 名称的 i18n 键 */
  textId: string;
  /** 各数据源类型下的缺省字段名 */
  mappings: Partial<Record<TelemetryKind, TelemetryMapping>>;
}

/** OpenTelemetry 语义约定里的资源属性（链路数据源、ClickHouse 的 Map 列） */
const OTEL_RESOURCE: TelemetryMapping = {
  cluster: 'k8s.cluster.name',
  namespace: 'k8s.namespace.name',
  pod: 'k8s.pod.name',
  host: 'k8s.node.name',
};

export const MAPPING_PRESETS: readonly MappingPreset[] = [
  {
    key: 'fluentbit',
    textId: 'pages.telemetry.mapping.preset.fluentbit',
    mappings: {
      // kubernetes 过滤器 + es 输出的缺省结构
      elasticsearch: {
        time: '@timestamp',
        level: 'level',
        message: 'log',
        service: 'kubernetes.labels.app',
        namespace: 'kubernetes.namespace_name',
        pod: 'kubernetes.pod_name',
        host: 'kubernetes.host',
        traceId: 'trace_id',
      },
    },
  },
  {
    key: 'vector',
    textId: 'pages.telemetry.mapping.preset.vector',
    mappings: {
      // kubernetes_logs 源的缺省结构
      elasticsearch: {
        time: 'timestamp',
        level: 'level',
        message: 'message',
        service: 'kubernetes.pod_labels.app',
        namespace: 'kubernetes.pod_namespace',
        pod: 'kubernetes.pod_name',
        host: 'kubernetes.pod_node_name',
        traceId: 'trace_id',
      },
      clickhouse: {
        time: 'timestamp',
        level: 'level',
        message: 'message',
        service: 'service',
        namespace: 'namespace',
        pod: 'pod',
        host: 'host',
        traceId: 'trace_id',
      },
    },
  },
  {
    key: 'promtail',
    textId: 'pages.telemetry.mapping.preset.promtail',
    mappings: {
      // kubernetes 服务发现的常用标签；时间与正文是 Loki 行本身，不需要映射
      loki: {
        level: 'level',
        service: 'app',
        cluster: 'cluster',
        namespace: 'namespace',
        pod: 'pod',
        host: 'node_name',
        traceId: 'trace_id',
      },
    },
  },
  {
    key: 'otel',
    textId: 'pages.telemetry.mapping.preset.otel',
    mappings: {
      elasticsearch: {
        time: '@timestamp',
        level: 'severity_text',
        message: 'body.text',
        service: 'resource.attributes.service.name',
        cluster: 'resource.attributes.k8s.cluster.name',
        namespace: 'resource.attributes.k8s.namespace.name',
        pod: 'resource.attributes.k8s.pod.name',
        host: 'resource.attributes.k8s.node.name',
        traceId: 'trace_id',
      },
      // OTLP 写入 Loki 时资源属性变成下划线形式的标签
      loki: {
        level: 'severity_text',
        service: 'service_name',
        cluster: 'k8s_cluster_name',
        namespace: 'k8s_namespace_name',
        pod: 'k8s_pod_name',
        host: 'k8s_node_name',
        traceId: 'trace_id',
      },
      // Collector clickhouse 导出器的 otel_logs 表
      clickhouse: {
        time: 'Timestamp',
        level: 'SeverityText',
        message: 'Body',
        service: 'ServiceName',
        ...OTEL_RESOURCE,
        traceId: 'TraceId',
      },
      jaeger: OTEL_RESOURCE,
      tempo: OTEL_RESOURCE,
    },
  },
];

/** 某个数据源类型可选的预设 */
export const mappingPresetsOf = (kind: TelemetryKind): MappingPreset[] =>
  MAPPING_PRESETS.filter((preset) => preset.mappings[kind]);
