/**
 * 模型关系图：有关联的模型按关系方向从左到右分层排布（最长路径分层 + 重心法减少交叉，
 * 跨层的边经占位槽绕开中间列），未建立关联的模型收拢到下方网格；节点 = 模型卡片，
 * 边 = 关联类型（正向名 + 基数）。手写 SVG（不引图库）。
 * 交互：悬停聚焦（邻接高亮、其余淡出）、关键字搜索高亮、浮层详情；
 * 支持滚轮缩放 / 拖拽平移 / 适应画布，点击节点回调。
 * 节点身份不靠颜色（名称 + 图标 + 分组名）；图标徽标底色仅区分内置 / 自定义（工具栏图例），
 * 配色全部走主题 token；画布为随视口平移 / 缩放的点阵底。
 */
import { SearchOutlined } from '@ant-design/icons';
import { Empty, Input, Tooltip } from 'antd';
import { useTheme } from 'antd-style';
import type React from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSize } from '@/components/Charts';
import { IconGlyph } from '@/components/IconPicker';
import { useT } from '@/utils/i18n';
import { UiIcon } from './icons';
import {
  buildLayout,
  CARDINALITY_TEXT,
  clamp,
  type GraphModel,
  type GraphRelation,
  LABEL_ALWAYS_MAX,
  NODE_H,
  NODE_W,
  textWidth,
  truncate,
} from './modelGraphLayout';
import { useStyles } from './modelGraphStyles';

type HoverTarget = { kind: 'node' | 'edge'; key: string };

export const ModelGraph: React.FC<{
  models: GraphModel[];
  relations: GraphRelation[];
  /** 分组 code → 展示名 */
  groupNames?: Record<string, string>;
  /** 分组展示顺序；缺省按首次出现 */
  groupOrder?: string[];
  onSelectModel?: (code: string) => void;
  height?: number;
  /** 无障碍标题（svg title） */
  title?: string;
}> = ({
  models,
  relations,
  groupNames = {},
  groupOrder,
  onSelectModel,
  height = 520,
  title,
}) => {
  const { styles, cx } = useStyles();
  const token = useTheme();
  const t = useT();
  const [wrapRef, { width }] = useSize<HTMLDivElement>();
  const hasGraph = models.length > 0;
  const [view, setView] = useState({ k: 1, x: 0, y: 0 });
  const [keyword, setKeyword] = useState('');
  const [hover, setHover] = useState<HoverTarget | null>(null);
  const dragRef = useRef<{
    px: number;
    py: number;
    vx: number;
    vy: number;
  } | null>(null);
  /** 拖拽过则吞掉随后的 click（不用指针捕获：捕获会把 click 改派给容器） */
  const movedRef = useRef(false);
  // 浮层定位：跟随指针的最近位置（不触发渲染，直接改 style）
  const tipRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  // 左→右 / 上→下两种分层方向各算一遍，取在当前画布里缩放更大的（持平时左→右）
  const layout = useMemo(() => {
    const a = buildLayout(models, relations, groupOrder, 'LR');
    if (!width) return a;
    const b = buildLayout(models, relations, groupOrder, 'TB');
    const scaleOf = (l: typeof a) =>
      Math.min(width / l.contentW, height / l.contentH, 1.1);
    return scaleOf(b) > scaleOf(a) + 0.01 ? b : a;
  }, [models, relations, groupOrder, width, height]);

  const fitView = useCallback(() => {
    if (!width || !layout.contentW || !layout.contentH) return;
    // 整图可见并居中；内容少时不过度放大（上限 1.1），保持卡片的正常观感
    const k = clamp(
      Math.min(width / layout.contentW, height / layout.contentH),
      0.4,
      1.1,
    );
    setView({
      k,
      x: (width - layout.contentW * k) / 2,
      y: (height - layout.contentH * k) / 2,
    });
  }, [width, height, layout.contentW, layout.contentH]);

  const zoomAt = useCallback((sx: number, sy: number, factor: number) => {
    setView((v) => {
      const k = Math.min(2.5, Math.max(0.4, v.k * factor));
      return {
        k,
        x: sx - ((sx - v.x) * k) / v.k,
        y: sy - ((sy - v.y) * k) / v.k,
      };
    });
  }, []);

  // 滚轮缩放（需 non-passive 才能 preventDefault）
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      zoomAt(
        e.clientX - rect.left,
        e.clientY - rect.top,
        e.deltaY < 0 ? 1.12 : 1 / 1.12,
      );
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // 画布容器只在有模型时渲染：随其出现 / 消失重新挂载监听
  }, [wrapRef, zoomAt, hasGraph]);

  // 布局或容器变化后回到适应画布
  useEffect(() => {
    fitView();
  }, [fitView]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    movedRef.current = false;
    dragRef.current = {
      px: e.clientX,
      py: e.clientY,
      vx: view.x,
      vy: view.y,
    };
    setHover(null);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.px;
    const dy = e.clientY - d.py;
    if (Math.abs(dx) + Math.abs(dy) > 3) movedRef.current = true;
    if (movedRef.current)
      setView((v) => ({ ...v, x: d.vx + dx, y: d.vy + dy }));
  };
  const endDrag = () => {
    dragRef.current = null;
  };

  const clickNode = (code: string) => {
    if (movedRef.current) return;
    onSelectModel?.(code);
  };

  // ===== 悬停聚焦 + 搜索高亮 =====
  const hoverNode = hover?.kind === 'node' ? hover.key : null;
  const hoverEdge =
    hover?.kind === 'edge'
      ? layout.edges.find((e) => e.rel.code === hover.key)
      : undefined;
  // 邻接表
  const adjacency = useMemo(() => {
    const m = new Map<string, Set<string>>();
    const add = (a: string, b: string) => {
      const s = m.get(a) ?? new Set<string>();
      s.add(b);
      m.set(a, s);
    };
    for (const e of layout.edges) {
      add(e.rel.srcModel, e.rel.dstModel);
      add(e.rel.dstModel, e.rel.srcModel);
    }
    return m;
  }, [layout.edges]);
  // 高亮集：悬停节点 → 其自身 + 邻居；悬停边 → 两端
  const activeNodes = useMemo(() => {
    if (hoverNode)
      return new Set<string>([hoverNode, ...(adjacency.get(hoverNode) ?? [])]);
    if (hoverEdge)
      return new Set<string>([hoverEdge.rel.srcModel, hoverEdge.rel.dstModel]);
    return null;
  }, [hoverNode, hoverEdge, adjacency]);
  // 搜索匹配集（名称 / 标识包含关键字，忽略大小写）
  const kw = keyword.trim().toLowerCase();
  const matchSet = useMemo(() => {
    if (!kw) return null;
    return new Set(
      models
        .filter(
          (m) =>
            m.name.toLowerCase().includes(kw) ||
            m.code.toLowerCase().includes(kw),
        )
        .map((m) => m.code),
    );
  }, [kw, models]);

  /** 节点透明度：悬停聚焦优先，其次搜索匹配 */
  const nodeOpacity = (code: string) => {
    if (activeNodes) return activeNodes.has(code) ? 1 : 0.3;
    if (matchSet) return matchSet.has(code) ? 1 : 0.25;
    return 1;
  };
  /** 边透明度：悬停时只亮相关边；搜索时两端均命中才全亮 */
  const edgeOpacity = (src: string, dst: string) => {
    if (hoverNode) return src === hoverNode || dst === hoverNode ? 1 : 0.12;
    if (hoverEdge)
      return hoverEdge.rel.srcModel === src && hoverEdge.rel.dstModel === dst
        ? 1
        : 0.12;
    if (matchSet) {
      const a = matchSet.has(src);
      const b = matchSet.has(dst);
      return a && b ? 1 : a || b ? 0.3 : 0.08;
    }
    return 1;
  };
  const edgeActive = (code: string, src: string, dst: string) =>
    (!!hoverNode && (src === hoverNode || dst === hoverNode)) ||
    hoverEdge?.rel.code === code;

  // ===== 浮层定位 =====
  const placeTip = useCallback(() => {
    const tip = tipRef.current;
    const box = wrapRef.current;
    if (!tip || !box) return;
    // 默认在指针上方，贴近画布顶部时翻到下方；水平限制在容器内
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const { x, y } = pointerRef.current;
    tip.style.left = `${clamp(x - w / 2, 8, Math.max(8, box.clientWidth - w - 8))}px`;
    tip.style.top = `${y - h - 14 < 8 ? y + 18 : y - h - 14}px`;
  }, [wrapRef]);
  const trackPointer = useCallback(
    (e: React.PointerEvent) => {
      if (dragRef.current) return;
      const box = wrapRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      placeTip();
    },
    [placeTip],
  );
  useEffect(() => {
    if (hover) placeTip();
  }, [hover, placeTip]);
  /** 键盘聚焦节点：浮层摆到节点当前屏幕位置（含缩放） */
  const focusNode = (code: string) => {
    const n = layout.nodes.get(code);
    const box = wrapRef.current;
    if (!n || !box) return;
    pointerRef.current = {
      x: view.x + (n.x + NODE_W / 2) * view.k,
      y: view.y + n.y * view.k,
    };
    setHover({ kind: 'node', key: code });
  };

  if (!hasGraph) {
    return (
      <div className={styles.container}>
        <div className={styles.wrap} style={{ height }}>
          <div className={styles.empty}>
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
          </div>
        </div>
      </div>
    );
  }

  const modelName = (code: string) =>
    layout.nodes.get(code)?.model.name ?? code;
  const labelsAlways = layout.edges.length <= LABEL_ALWAYS_MAX;
  // 点阵间距随缩放；缩得太小时间距翻倍，避免点阵过密
  let gridStep = 20 * view.k;
  while (gridStep < 14) gridStep *= 2;

  const controlBtn = (
    key: string,
    label: string,
    icon: 'plus' | 'minus' | 'fit',
    onClick: () => void,
  ) => (
    <Tooltip key={key} title={label} placement="left">
      <button
        type="button"
        className={styles.controlBtn}
        aria-label={label}
        onClick={onClick}
      >
        <UiIcon name={icon} />
      </button>
    </Tooltip>
  );

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <Input
          className={styles.search}
          allowClear
          prefix={<SearchOutlined />}
          placeholder={t('pages.cmdb.modelGraph.search.placeholder')}
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <span className={styles.spacer} />
        <span className={styles.summary}>
          {t('pages.cmdb.modelGraph.summary', {
            models: models.length,
            relations: layout.edges.length,
          })}
        </span>
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <i className={styles.legendBadgeBuiltin} />
            {t('pages.cmdb.model.tag.builtin')}
          </span>
          <span className={styles.legendItem}>
            <i className={styles.legendBadgeCustom} />
            {t('pages.cmdb.model.tag.custom')}
          </span>
        </div>
      </div>
      <div
        ref={wrapRef}
        className={styles.wrap}
        style={{
          height,
          backgroundSize: `${gridStep}px ${gridStep}px`,
          backgroundPosition: `${view.x}px ${view.y}px`,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => {
          endDrag();
          setHover(null);
        }}
      >
        <svg width={width} height={height}>
          <title>{title ?? ''}</title>
          <defs>
            <marker
              id="cmdb-mg-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="8"
              markerHeight="8"
              markerUnits="userSpaceOnUse"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1.5 L 9 5 L 1 8.5 z"
                fill={token.colorTextQuaternary}
              />
            </marker>
            <marker
              id="cmdb-mg-arrow-on"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="9"
              markerHeight="9"
              markerUnits="userSpaceOnUse"
              orient="auto-start-reverse"
            >
              <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={token.colorPrimary} />
            </marker>
            <filter
              id="cmdb-mg-shadow"
              x="-20%"
              y="-40%"
              width="140%"
              height="200%"
            >
              <feDropShadow
                dx="0"
                dy="1"
                stdDeviation="2"
                floodColor="#000"
                floodOpacity="0.06"
              />
            </filter>
          </defs>
          <g transform={`translate(${view.x},${view.y}) scale(${view.k})`}>
            {/* 未关联区：标题 + 分隔线 */}
            {layout.section?.showHead &&
              (() => {
                const sec = layout.section;
                const text = `${t('pages.cmdb.modelGraph.unlinked')} · ${sec.count}`;
                const tw = textWidth(text, 12) + 12;
                return (
                  <g pointerEvents="none">
                    <text
                      className={styles.sectionLabel}
                      x={sec.x}
                      y={sec.y + 12}
                    >
                      {text}
                    </text>
                    <line
                      className={styles.sectionLine}
                      x1={sec.x + tw}
                      x2={sec.x + sec.w}
                      y1={sec.y + 8}
                      y2={sec.y + 8}
                    />
                  </g>
                );
              })()}
            {/* 关系边 */}
            {layout.edges.map(({ rel, d, reversed }) => {
              const on = edgeActive(rel.code, rel.srcModel, rel.dstModel);
              const marker = `url(#cmdb-mg-arrow${on ? '-on' : ''})`;
              return (
                <g
                  key={rel.code}
                  className={styles.edge}
                  style={{ opacity: edgeOpacity(rel.srcModel, rel.dstModel) }}
                >
                  <path
                    className={cx(styles.edgePath, on && styles.edgeOn)}
                    d={d}
                    markerStart={reversed ? marker : undefined}
                    markerEnd={reversed ? undefined : marker}
                  />
                  <path
                    className={styles.edgeHit}
                    d={d}
                    onPointerEnter={(e) => {
                      if (dragRef.current) return;
                      trackPointer(e);
                      setHover({ kind: 'edge', key: rel.code });
                    }}
                    onPointerMove={trackPointer}
                    onPointerLeave={() => setHover(null)}
                  />
                </g>
              );
            })}
            {/* 模型节点 */}
            {[...layout.nodes.values()].map(({ model, x, y }) => {
              const countText =
                model.ciCount !== undefined
                  ? Number(model.ciCount).toLocaleString()
                  : null;
              const chipW = countText
                ? Math.max(30, textWidth(countText, 11) + 14)
                : 0;
              const textBudget = NODE_W - 52 - (chipW ? chipW + 22 : 12);
              const disabled = model.status === 2;
              const groupLabel = groupNames[model.category] ?? model.category;
              return (
                <g
                  key={model.code}
                  className={styles.nodeG}
                  transform={`translate(${x},${y})`}
                  style={{ opacity: nodeOpacity(model.code) }}
                  onPointerEnter={(e) => {
                    if (dragRef.current) return;
                    trackPointer(e);
                    setHover({ kind: 'node', key: model.code });
                  }}
                  onPointerMove={trackPointer}
                  onPointerLeave={() => setHover(null)}
                >
                  <a
                    className={styles.nodeLink}
                    href={`/cmdb/model/${model.code}`}
                    aria-label={`${model.name}（${model.code}），${groupLabel}，${
                      model.builtin
                        ? t('pages.cmdb.model.tag.builtin')
                        : t('pages.cmdb.model.tag.custom')
                    }`}
                    onFocus={() => focusNode(model.code)}
                    onBlur={() => setHover(null)}
                    onClick={(e) => {
                      // 修饰键交给浏览器（新标签打开）；拖拽平移不触发跳转
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
                        return;
                      e.preventDefault();
                      clickNode(model.code);
                    }}
                  >
                    <rect
                      className={styles.nodeCard}
                      width={NODE_W}
                      height={NODE_H}
                      rx={10}
                      filter="url(#cmdb-mg-shadow)"
                      stroke={
                        activeNodes?.has(model.code)
                          ? token.colorPrimary
                          : undefined
                      }
                      strokeDasharray={disabled ? '4 3' : undefined}
                    />
                    {/* 图标徽标：内置中性底 / 自定义主色底（与图例一致） */}
                    <rect
                      x={11}
                      y={(NODE_H - 30) / 2}
                      width={30}
                      height={30}
                      rx={8}
                      fill={
                        model.builtin
                          ? token.colorFillTertiary
                          : token.colorPrimaryBg
                      }
                      pointerEvents="none"
                    />
                    <g
                      transform={`translate(17,${(NODE_H - 18) / 2})`}
                      style={{
                        color: model.builtin
                          ? token.colorTextSecondary
                          : token.colorPrimary,
                      }}
                      pointerEvents="none"
                    >
                      <IconGlyph icon={model.icon} size={18} />
                    </g>
                    <text
                      className={styles.nodeName}
                      x={52}
                      y={22}
                      pointerEvents="none"
                    >
                      {truncate(model.name, textBudget, 13)}
                    </text>
                    <text
                      className={styles.nodeCode}
                      x={52}
                      y={40}
                      pointerEvents="none"
                    >
                      {truncate(
                        `${groupLabel} · ${model.code}`,
                        textBudget,
                        11,
                      )}
                    </text>
                    {countText && (
                      <>
                        <rect
                          className={styles.nodeCountChip}
                          x={NODE_W - 11 - chipW}
                          y={(NODE_H - 20) / 2}
                          width={chipW}
                          height={20}
                          rx={10}
                          pointerEvents="none"
                        />
                        <text
                          className={styles.nodeCountText}
                          x={NODE_W - 11 - chipW / 2}
                          y={NODE_H / 2}
                          dy="0.32em"
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {countText}
                        </text>
                      </>
                    )}
                  </a>
                </g>
              );
            })}
            {/* 关系标签（正向名 · 基数）：关联少时常显，否则仅高亮的边显示 */}
            {layout.edges.map(({ rel, mid, label, labelW: lw }) => {
              const on = edgeActive(rel.code, rel.srcModel, rel.dstModel);
              const op = edgeOpacity(rel.srcModel, rel.dstModel);
              if (!on && (!labelsAlways || op < 1)) return null;
              return (
                <g
                  key={rel.code}
                  transform={`translate(${mid.x},${mid.y})`}
                  pointerEvents="none"
                >
                  <rect
                    className={cx(
                      styles.edgeLabelBg,
                      on && styles.edgeLabelBgOn,
                    )}
                    x={-lw / 2}
                    y={-10}
                    width={lw}
                    height={20}
                    rx={10}
                  />
                  <text
                    className={cx(
                      styles.edgeLabelText,
                      on && styles.edgeLabelTextOn,
                    )}
                    textAnchor="middle"
                    dy="0.34em"
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
        {/* 悬停浮层：模型详情 / 关系详情 */}
        {hover && (
          <div ref={tipRef} className={styles.tooltip}>
            {hover.kind === 'node'
              ? (() => {
                  const n = layout.nodes.get(hover.key);
                  if (!n) return null;
                  const m = n.model;
                  return (
                    <>
                      <div className={styles.tooltipTitle}>{m.name}</div>
                      <div className={styles.tooltipRow}>
                        <span>{t('pages.cmdb.modelGraph.tooltip.code')}</span>
                        <span className={styles.tooltipVal}>{m.code}</span>
                      </div>
                      <div className={styles.tooltipRow}>
                        <span>{t('pages.cmdb.modelGraph.tooltip.group')}</span>
                        <span className={styles.tooltipVal}>
                          {groupNames[m.category] ?? m.category}
                        </span>
                      </div>
                      {m.ciCount !== undefined && (
                        <div className={styles.tooltipRow}>
                          <span>
                            {t('pages.cmdb.modelGraph.tooltip.instances')}
                          </span>
                          <span className={styles.tooltipVal}>
                            {Number(m.ciCount).toLocaleString()}
                          </span>
                        </div>
                      )}
                      <div className={styles.tooltipRow}>
                        <span>{t('pages.cmdb.modelGraph.tooltip.type')}</span>
                        <span className={styles.tooltipVal}>
                          {m.builtin
                            ? t('pages.cmdb.model.tag.builtin')
                            : t('pages.cmdb.model.tag.custom')}
                        </span>
                      </div>
                      {m.status === 2 && (
                        <div className={styles.tooltipRow}>
                          <span>{t('common.column.status')}</span>
                          <span className={styles.tooltipVal}>
                            {t('pages.cmdb.modelGraph.tooltip.disabled')}
                          </span>
                        </div>
                      )}
                      <div className={styles.tooltipHint}>
                        {t('pages.cmdb.modelGraph.tooltip.view')}
                      </div>
                    </>
                  );
                })()
              : (() => {
                  const e = hoverEdge;
                  if (!e) return null;
                  return (
                    <>
                      <div className={styles.tooltipTitle}>
                        {e.rel.forwardName}
                      </div>
                      <div className={styles.tooltipRow}>
                        <span>
                          {modelName(e.rel.srcModel)} →{' '}
                          {modelName(e.rel.dstModel)}
                        </span>
                      </div>
                      <div className={styles.tooltipRow}>
                        <span>
                          {t('pages.cmdb.modelGraph.tooltip.cardinality')}
                        </span>
                        <span className={styles.tooltipVal}>
                          {CARDINALITY_TEXT[e.rel.cardinality]}
                        </span>
                      </div>
                    </>
                  );
                })()}
          </div>
        )}
        <div className={styles.controls}>
          {controlBtn('in', t('pages.cmdb.topology.zoomIn'), 'plus', () =>
            zoomAt(width / 2, height / 2, 1.2),
          )}
          {controlBtn('out', t('pages.cmdb.topology.zoomOut'), 'minus', () =>
            zoomAt(width / 2, height / 2, 1 / 1.2),
          )}
          {controlBtn('fit', t('pages.cmdb.topology.fit'), 'fit', fitView)}
        </div>
        <div className={styles.hint}>{t('pages.cmdb.topology.hint')}</div>
      </div>
    </div>
  );
};

export default ModelGraph;
