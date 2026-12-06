/** 画布编辑器样式：阶段列、作业节点与连线、抽屉里的步骤列表。 */
import { createStyles } from 'antd-style';

/** 节点行高、行距与括线缩进（连线位置都由这三个数推出） */
const ROW = 40;
const GAP = 20;
const INSET = 20;

export const useEditorStyles = createStyles(({ token, css }) => ({
  canvasHead: css`
    display: flex;
    gap: 12px;
    align-items: center;
    justify-content: flex-end;
    min-height: 22px;
    margin-bottom: 8px;
    color: ${token.colorError};
    font-size: ${token.fontSizeSM}px;
  `,
  canvasNote: css`
    margin-inline-end: auto;
    color: ${token.colorTextTertiary};
  `,
  canvas: css`
    display: flex;
    align-items: stretch;
    min-height: 320px;
    overflow-x: auto;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
  `,
  /** 阶段列：列与列之间一条竖线 */
  stage: css`
    position: relative;
    display: flex;
    flex: none;
    flex-direction: column;
    min-width: 300px;
    padding-bottom: 32px;
    &:not(:first-child) {
      border-inline-start: 1px solid ${token.colorBorderSecondary};
    }
  `,
  stageSource: css`
    min-width: 240px;
  `,
  stageGhost: css`
    flex: 1 0 260px;
  `,
  stageHead: css`
    display: flex;
    gap: 4px;
    align-items: center;
    height: 56px;
    padding: 0 24px;
    color: ${token.colorTextTertiary};
    .ant-typography {
      min-width: 0;
      max-width: 180px;
      margin: 0;
      color: ${token.colorTextSecondary};
    }
    .ant-typography-edit {
      opacity: 0;
      transition: opacity ${token.motionDurationMid};
    }
    &:hover .ant-typography-edit {
      opacity: 1;
    }
  `,
  stageTools: css`
    display: inline-flex;
    margin-inline-start: auto;
    opacity: 0;
    transition: opacity ${token.motionDurationMid};
    *:hover > & {
      opacity: 1;
    }
  `,
  /** 列分隔线上的「在此插入阶段」 */
  insert: css`
    position: absolute;
    top: ${56 + ROW / 2 - 10}px;
    inset-inline-start: -10px;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    padding: 0;
    color: ${token.colorTextLightSolid};
    font-size: 12px;
    /* 半透明的文字色用内阴影叠在不透明底上：颜色够深、不透出后面的连线，悬停变色也能平滑过渡（渐变背景过渡时会闪） */
    background: ${token.colorBgContainer};
    box-shadow: inset 0 0 0 12px ${token.colorTextSecondary};
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    transition: box-shadow ${token.motionDurationMid};
    &:hover {
      box-shadow: inset 0 0 0 12px ${token.colorPrimary};
    }
  `,
  rows: css`
    display: flex;
    flex-direction: column;
    gap: ${GAP}px;
  `,
  /** 一行一个作业：圆形类型标 + 胶囊节点，连线画在行的伪元素上 */
  row: css`
    position: relative;
    display: flex;
    gap: 24px;
    align-items: center;
    height: ${ROW}px;
    padding: 0 ${INSET + 24}px;
    &::before {
      position: absolute;
      inset-inline: 0;
      top: 50%;
      border-top: 1px solid ${token.colorBorder};
      content: '';
    }
    & > * {
      position: relative;
      z-index: 1;
    }
    /* 并行行：从上一行的连线向下拉一条括线 */
    &:not(:first-child)::before {
      inset-inline: ${INSET}px;
      top: -${GAP + ROW / 2}px;
      height: ${GAP + ROW}px;
      border: 1px solid ${token.colorBorder};
      border-top: 0;
      border-radius: 0 0 ${token.borderRadiusLG}px ${token.borderRadiusLG}px;
    }
    /* 下面还接着一行时括线用直角：下一行的竖线正好从这个角接出去，圆角会留缝。只有最下面一条括线是圆角 */
    &:not(:first-child):has(+ &)::before {
      border-radius: 0;
    }
    /* 下面是隐藏着的「并行作业」行时，这一行就是看得见的最后一行，保持圆角；那一行显示出来后再变直角 */
    &:not(:first-child):has(+ .cicd-row-add)::before {
      border-radius: 0 0 ${token.borderRadiusLG}px ${token.borderRadiusLG}px;
    }
    *:hover > * > &:not(:first-child):has(+ .cicd-row-add)::before,
    &:not(:first-child):has(+ .cicd-row-add .ant-dropdown-open)::before {
      border-radius: 0;
    }
  `,
  /** 不分阶段的作业：各自独立，不画连线 */
  rowLoose: css`
    padding-inline: 24px;
    &&::before {
      display: none;
    }
  `,
  rowPlain: css`
    padding-inline: 24px;
  `,
  /** 「并行作业」行：鼠标悬停在该阶段（或它的添加菜单开着）时才显示，位置始终保留，不引起跳动 */
  rowParallel: css`
    opacity: 0;
    pointer-events: none;
    transition: opacity ${token.motionDurationMid};
    *:hover > * > &,
    &:has(.ant-dropdown-open) {
      opacity: 1;
      pointer-events: auto;
    }
  `,
  /** 末尾的「新阶段」列：连线只到节点为止 */
  rowEnd: css`
    padding-inline: 24px;
    &::before {
      inset-inline-end: auto;
      width: 48px;
    }
  `,
  /** 泳道内的串行位：节点之间与末尾的小「+」，悬停该行（或它的菜单开着）才显示 */
  serial: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    margin-inline: -12px;
    padding: 0;
    color: ${token.colorTextLightSolid};
    font-size: 12px;
    background: ${token.colorBgContainer};
    box-shadow: inset 0 0 0 12px ${token.colorText};
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    transition: opacity ${token.motionDurationMid}, box-shadow ${token.motionDurationMid};
    *:hover > &,
    &.ant-dropdown-open {
      opacity: 1;
    }
    &:hover,
    &.ant-dropdown-open {
      box-shadow: inset 0 0 0 12px ${token.colorPrimary};
    }
  `,
  serialEnd: css`
    margin-inline-end: 0;
  `,
  nodeWrap: css`
    position: relative;
    display: inline-flex;
    flex: none;
  `,
  /** 节点右上角的删除：悬停节点才显示 */
  nodeRemove: css`
    position: absolute;
    top: -6px;
    inset-inline-end: -6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0;
    color: ${token.colorTextLightSolid};
    font-size: 10px;
    background: ${token.colorBgContainer};
    box-shadow: inset 0 0 0 12px ${token.colorText};
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    transition: opacity ${token.motionDurationMid}, box-shadow ${token.motionDurationMid};
    *:hover > & {
      opacity: 1;
    }
    &:hover {
      box-shadow: inset 0 0 0 12px ${token.colorError};
    }
  `,
  nodeIcon: css`
    flex: none;
    color: ${token.colorTextTertiary};
  `,
  node: css`
    display: inline-flex;
    flex: none;
    gap: 8px;
    align-items: center;
    max-width: 260px;
    height: ${ROW}px;
    padding: 0 20px;
    color: ${token.colorText};
    background: ${token.colorBgContainer};
    border: 1px solid transparent;
    border-radius: ${ROW / 2}px;
    box-shadow: ${token.boxShadowTertiary};
    cursor: pointer;
    transition: border-color ${token.motionDurationMid}, box-shadow ${token.motionDurationMid};
    &:hover {
      border-color: ${token.colorPrimaryBorderHover};
    }
  `,
  nodeActive: css`
    border-color: ${token.colorPrimary};
  `,
  /** 鼠标停在某个作业上时，它依赖的作业 */
  nodeDep: css`
    border-color: ${token.colorPrimaryBorder};
    background: ${token.colorPrimaryBg};
  `,
  nodeBadge: css`
    flex: none;
    color: ${token.colorPrimary};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 类型说明可能是一段 uses 原文，太长时截断 */
  nodeKind: css`
    flex: 0 1 auto;
    min-width: 0;
    max-width: 120px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  nodeError: css`
    border-color: ${token.colorError};
    &:hover {
      border-color: ${token.colorErrorHover};
    }
  `,
  nodeStatic: css`
    cursor: default;
    &:hover {
      border-color: transparent;
    }
  `,
  nodeAdd: css`
    color: ${token.colorTextSecondary};
    border-color: ${token.colorBorder};
    &:hover {
      color: ${token.colorPrimary};
    }
  `,
  nodeName: css`
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  nodeMeta: css`
    flex: none;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  nodeIssue: css`
    flex: none;
    color: ${token.colorError};
  `,
  /** 行尾的上移 / 下移（整条泳道）：悬停该行才显示 */
  rowTools: css`
    display: inline-flex;
    flex: none;
    gap: 2px;
    padding: 2px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    opacity: 0;
    transition: opacity ${token.motionDurationMid};
    *:hover > & {
      opacity: 1;
    }
  `,
  /** 作业抽屉里的步骤列表 */
  sectionHead: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 4px 0 12px;
    & > div {
      margin: 0;
    }
  `,
  sectionHint: css`
    margin: -4px 0 12px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  stepList: css`
    margin-bottom: 24px;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
  `,
  step: css`
    display: flex;
    gap: 8px;
    align-items: center;
    min-height: 44px;
    padding: 4px 8px 4px 12px;
    cursor: pointer;
    transition: background ${token.motionDurationMid};
    & + & {
      border-top: 1px solid ${token.colorSplit};
    }
    &:hover {
      background: ${token.colorFillQuaternary};
    }
  `,
  stepIndex: css`
    flex: none;
    width: 16px;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    font-variant-numeric: tabular-nums;
  `,
  stepName: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  stepUses: css`
    flex: none;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    font-family: ${token.fontFamilyCode};
  `,
  stepEmpty: css`
    padding: 20px 12px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    text-align: center;
  `,
  mono: css`
    font-family: ${token.fontFamilyCode};
  `,
}));
