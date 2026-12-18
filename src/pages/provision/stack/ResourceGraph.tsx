/**
 * 栈内资源的依赖关系图：节点 = 资源地址（同一地址的多个实例合并成一个节点），边 = 状态里记下的依赖，
 * 从被依赖的资源指向依赖它的资源。按依赖深度从左到右分列（最长路径分层），手写 SVG、不引图库。
 * 悬停一个节点时高亮它的上下游、其余淡出。只读：数据来自栈当前的状态，画多少由调用方决定。
 */
import { Empty, theme } from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import type { ProvisionStackResource } from '@/services/provision/typings';
import { useT } from '@/utils/i18n';
import { useProvisionStyles } from '../components/styles';

const NODE_W = 240;
const NODE_H = 44;
const GAP_X = 72;
const GAP_Y = 12;
const PAD = 12;
/** 名称一行放得下的字符数（等宽估算，超出截断并在 title 里给全名） */
const NAME_CHARS = 30;

interface GraphNode {
  key: string;
  type: string;
  /** 去掉类型之后的部分（模块路径 + 资源名） */
  name: string;
  count: number;
  deps: string[];
  layer: number;
  row: number;
}

/** 去掉地址里的实例下标（[0]、["a"]）：依赖是按不带下标的地址记的 */
export const stripIndex = (address: string): string =>
  address.replace(/\[[^\]]*\]/g, '');

const clip = (text: string, max: number): string =>
  text.length > max ? `${text.slice(0, max - 1)}…` : text;

/** 把资源列表折成节点并分层；成环（状态损坏才会有）时环上的边不参与分层，不会死循环 */
function buildGraph(resources: ProvisionStackResource[]): GraphNode[] {
  const nodes = new Map<string, GraphNode>();
  for (const r of resources) {
    const key = stripIndex(r.address);
    let node = nodes.get(key);
    if (!node) {
      const type = r.type ?? '';
      const at = type ? key.lastIndexOf(`${type}.`) : -1;
      node = {
        key,
        type,
        name:
          at >= 0 ? key.slice(0, at) + key.slice(at + type.length + 1) : key,
        count: 0,
        deps: [],
        layer: -1,
        row: 0,
      };
      nodes.set(key, node);
    }
    node.count += 1;
    for (const dep of r.dependsOn ?? []) {
      const depKey = stripIndex(dep);
      if (depKey !== key && !node.deps.includes(depKey)) node.deps.push(depKey);
    }
  }
  // 只保留指向图内节点的依赖（依赖的资源可能不在本次取到的范围里）
  for (const node of nodes.values()) {
    node.deps = node.deps.filter((d) => nodes.has(d));
  }
  const visiting = new Set<string>();
  const layerOf = (node: GraphNode): number => {
    if (node.layer >= 0) return node.layer;
    if (visiting.has(node.key)) return 0;
    visiting.add(node.key);
    let layer = 0;
    for (const dep of node.deps) {
      const d = nodes.get(dep);
      if (d) layer = Math.max(layer, layerOf(d) + 1);
    }
    visiting.delete(node.key);
    node.layer = layer;
    return layer;
  };
  const list = [...nodes.values()];
  for (const node of list) layerOf(node);
  // 列内顺序：先按地址，再按上游的平均位置排一遍，减少连线交叉
  const layers: GraphNode[][] = [];
  for (const node of list) {
    layers[node.layer] ??= [];
    layers[node.layer].push(node);
  }
  for (const [i, layer] of layers.entries()) {
    layer.sort((a, b) => a.key.localeCompare(b.key));
    if (i > 0) {
      const weight = (n: GraphNode): number =>
        n.deps.length === 0
          ? Number.MAX_SAFE_INTEGER
          : n.deps.reduce((sum, d) => sum + (nodes.get(d)?.row ?? 0), 0) /
            n.deps.length;
      layer.sort((a, b) => weight(a) - weight(b));
    }
    for (const [row, node] of layer.entries()) node.row = row;
  }
  return list;
}

export const ResourceGraph: React.FC<{
  resources: ProvisionStackResource[];
}> = ({ resources }) => {
  const t = useT();
  const { token } = theme.useToken();
  const { styles } = useProvisionStyles();
  const [hover, setHover] = useState<string>();

  const { nodes, byKey, width, height, downstream } = useMemo(() => {
    const list = buildGraph(resources);
    const map = new Map(list.map((n) => [n.key, n]));
    const layerCount = list.reduce((m, n) => Math.max(m, n.layer + 1), 0);
    const rowCount = list.reduce((m, n) => Math.max(m, n.row + 1), 0);
    const down = new Map<string, string[]>();
    for (const n of list) {
      for (const d of n.deps) {
        const arr = down.get(d);
        if (arr) arr.push(n.key);
        else down.set(d, [n.key]);
      }
    }
    return {
      nodes: list,
      byKey: map,
      downstream: down,
      width:
        PAD * 2 + layerCount * NODE_W + Math.max(0, layerCount - 1) * GAP_X,
      height: PAD * 2 + rowCount * NODE_H + Math.max(0, rowCount - 1) * GAP_Y,
    };
  }, [resources]);

  if (nodes.length === 0) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  const x = (n: GraphNode) => PAD + n.layer * (NODE_W + GAP_X);
  const y = (n: GraphNode) => PAD + n.row * (NODE_H + GAP_Y);
  const hovered = hover ? byKey.get(hover) : undefined;
  const near = hovered
    ? new Set([
        hovered.key,
        ...hovered.deps,
        ...(downstream.get(hovered.key) ?? []),
      ])
    : undefined;
  const dim = (key: string) => (near && !near.has(key) ? 0.25 : 1);

  return (
    <div>
      <div
        style={{
          overflow: 'auto',
          maxHeight: 560,
          border: `1px solid ${token.colorBorderSecondary}`,
          borderRadius: token.borderRadius,
          background: token.colorFillQuaternary,
        }}
      >
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={t('pages.provision.resource.view.graph')}
        >
          <defs>
            <marker
              id="provision-dep-arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" fill={token.colorTextQuaternary} />
            </marker>
          </defs>
          {nodes.flatMap((n) =>
            n.deps.map((depKey) => {
              const d = byKey.get(depKey);
              if (!d) return null;
              // 成环或同列的依赖：从右侧绕出去再回来，免得直线压在节点上
              const back = d.layer >= n.layer;
              const x1 = x(d) + NODE_W;
              const y1 = y(d) + NODE_H / 2;
              const x2 = back ? x(n) + NODE_W : x(n);
              const y2 = y(n) + NODE_H / 2;
              const bend = back ? GAP_X / 2 : (x2 - x1) / 2;
              const path = back
                ? `M${x1},${y1} C${x1 + bend},${y1} ${x2 + bend},${y2} ${x2},${y2}`
                : `M${x1},${y1} C${x1 + bend},${y1} ${x2 - bend},${y2} ${x2},${y2}`;
              const active =
                hovered && (hovered.key === n.key || hovered.key === d.key);
              return (
                <path
                  key={`${depKey}>${n.key}`}
                  d={path}
                  fill="none"
                  stroke={
                    active ? token.colorPrimary : token.colorTextQuaternary
                  }
                  strokeWidth={active ? 1.5 : 1}
                  opacity={hovered && !active ? 0.2 : 1}
                  markerEnd="url(#provision-dep-arrow)"
                />
              );
            }),
          )}
          {nodes.map((n) => (
            <g
              key={n.key}
              transform={`translate(${x(n)},${y(n)})`}
              opacity={dim(n.key)}
              onMouseEnter={() => setHover(n.key)}
              onMouseLeave={() => setHover(undefined)}
            >
              <title>
                {n.count > 1
                  ? `${n.key} · ${t('pages.provision.resource.graph.instances', { count: n.count })}`
                  : n.key}
              </title>
              <rect
                width={NODE_W}
                height={NODE_H}
                rx={token.borderRadiusSM}
                fill={token.colorBgContainer}
                stroke={
                  hover === n.key ? token.colorPrimary : token.colorBorder
                }
              />
              <text
                x={10}
                y={18}
                fontSize={11}
                fill={token.colorTextTertiary}
                fontFamily={token.fontFamilyCode}
              >
                {clip(n.type, NAME_CHARS + 4)}
              </text>
              <text
                x={10}
                y={34}
                fontSize={12}
                fill={token.colorText}
                fontFamily={token.fontFamilyCode}
              >
                {clip(n.name, n.count > 1 ? NAME_CHARS - 5 : NAME_CHARS)}
              </text>
              {n.count > 1 && (
                <text
                  x={NODE_W - 10}
                  y={34}
                  fontSize={11}
                  textAnchor="end"
                  fill={token.colorTextSecondary}
                >
                  ×{n.count}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
      <div className={styles.hint} style={{ marginTop: 8 }}>
        {t('pages.provision.resource.graph.hint')}
      </div>
    </div>
  );
};
