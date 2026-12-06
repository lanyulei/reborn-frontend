/** 持续交付页面共享样式：等宽文本、提示、环境泳道卡、作业图、运行状态条。 */
import { createStyles } from 'antd-style';

export const useCicdStyles = createStyles(({ token, css }) => ({
  code: css`
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    word-break: break-all;
  `,
  codeBlock: css`
    margin: 0;
    padding: 8px 12px;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    white-space: pre-wrap;
    word-break: break-all;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
  `,
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  secondary: css`
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
  `,
  tabular: css`
    font-variant-numeric: tabular-nums;
  `,
  /** 详情页头：标题 / 元信息 */
  headTitle: css`
    /* 双写类名提高优先级：antd 标题自带的下边距会盖过单个类名的 margin: 0，让同一行的图标对不齐 */
    &&& {
      margin: 0;
    }
    font-size: ${token.fontSizeHeading4}px;
  `,
  /** 页头左侧：标题行、标签行、说明各占一行，行距统一 */
  headMain: css`
    display: flex;
    flex: 1 1 320px;
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
    min-width: 0;
  `,
  /** 页头的基本信息：各列等宽，长内容在本列内换行，不把其它列挤变形 */
  headMeta: css`
    margin-top: 16px;
    .ant-descriptions-view > table {
      width: 100%;
      table-layout: fixed;
    }
    .ant-descriptions-item-content {
      min-width: 0;
      overflow-wrap: anywhere;
    }
  `,
  /** 页签内的表格：去掉表格卡片自带的内边距，与页签左右对齐 */
  tabTable: css`
    .ant-pro-card-body {
      padding: 0;
    }
  `,
  /** 可滚动的列表（工作台待办）：超出高度在卡片内滚动 */
  scrollList: css`
    max-height: 560px;
    margin-inline-end: -8px;
    padding-inline-end: 8px;
    overflow-y: auto;
  `,
  /** 至多两行的次要说明，长串（地址、报错）在卡片内换行 */
  clamp2: css`
    display: -webkit-box;
    overflow: hidden;
    word-break: break-all;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  `,
  /** 列表里的两行单元格：名称 + 次要说明。名称用常规字重（列表里的数据不加粗），与下一行的次要说明靠颜色和字号区分 */
  cellTitle: css`
    font-weight: normal;
  `,
  cellSub: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 最近运行的状态条：一格一次运行 */
  history: css`
    display: inline-flex;
    gap: 3px;
    align-items: center;
  `,
  historyCell: css`
    display: inline-block;
    width: 6px;
    height: 16px;
    border-radius: 3px;
    opacity: 0.85;
    cursor: pointer;
    transition: opacity ${token.motionDurationMid}, transform ${token.motionDurationMid};
    &:hover {
      opacity: 1;
      transform: scaleY(1.2);
    }
  `,
  /** 环境泳道：横向排列的环境卡 */
  lanes: css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 20px;
  `,
  /** 环境卡片：头（名称 / 状态）、当前版本、部署信息、底部操作，各区之间用留白与细线分开 */
  lane: css`
    display: flex;
    flex-direction: column;
    min-height: 248px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    transition: border-color ${token.motionDurationMid}, box-shadow ${token.motionDurationMid};
    &:hover {
      border-color: ${token.colorBorder};
      box-shadow: ${token.boxShadowTertiary};
    }
  `,
  laneHead: css`
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 16px 12px 0 20px;
  `,
  laneName: css`
    min-width: 0;
    overflow: hidden;
    font-weight: 600;
    font-size: ${token.fontSizeLG}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  laneHeadExtra: css`
    display: flex;
    flex: 1;
    gap: 8px;
    align-items: center;
    justify-content: flex-end;
  `,
  laneBody: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 16px;
    padding: 16px 20px 20px;
  `,
  laneLabel: css`
    margin-bottom: 4px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  laneVersion: css`
    font-weight: 500;
    font-size: ${token.fontSizeHeading5}px;
    font-family: ${token.fontFamilyCode};
    line-height: 1.4;
    word-break: break-all;
  `,
  laneMeta: css`
    margin-top: 4px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 进行中的发布：一行浅色提示 */
  laneActive: css`
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 8px 12px;
    background: ${token.colorInfoBg};
    border-radius: ${token.borderRadius}px;
  `,
  /** 部署信息：左标签右内容 */
  laneInfo: css`
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 6px 16px;
    margin: 0;
    font-size: ${token.fontSizeSM}px;
    dt {
      color: ${token.colorTextTertiary};
    }
    dd {
      min-width: 0;
      margin: 0;
      color: ${token.colorTextSecondary};
      overflow-wrap: anywhere;
    }
  `,
  laneFoot: css`
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 12px 20px;
    border-top: 1px solid ${token.colorBorderSecondary};
  `,
  laneUnbound: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 12px;
    align-items: center;
    justify-content: center;
    margin: 16px 20px 20px;
    color: ${token.colorTextTertiary};
    background: ${token.colorFillQuaternary};
    border-radius: ${token.borderRadius}px;
  `,
  /** 作业图：阶段列 → 作业卡 */
  graph: css`
    display: flex;
    gap: 24px;
    align-items: flex-start;
    padding: 8px 4px;
    overflow-x: auto;
  `,
  stage: css`
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 12px;
    width: 220px;
  `,
  stageTitle: css`
    overflow: hidden;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  jobCard: css`
    position: relative;
    padding: 10px 12px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    transition: border-color ${token.motionDurationMid}, box-shadow ${token.motionDurationMid};
    &:hover {
      border-color: ${token.colorPrimaryBorderHover};
    }
  `,
  jobCardActive: css`
    border-color: ${token.colorPrimary};
    box-shadow: 0 0 0 2px ${token.controlOutline};
  `,
  jobCardHead: css`
    display: flex;
    gap: 8px;
    align-items: center;
  `,
  jobName: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    font-weight: 500;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  jobMeta: css`
    margin-top: 4px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    font-variant-numeric: tabular-nums;
  `,
  jobSteps: css`
    display: flex;
    gap: 3px;
    margin-top: 8px;
  `,
  jobStep: css`
    flex: 1;
    height: 4px;
    border-radius: 2px;
    background: ${token.colorFillSecondary};
  `,
  /** 矩阵作业：一组组合框在一起，组头是原作业名，组内每张卡用取值标签代替作业名 */
  matrixGroup: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px;
    border: 1px dashed ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
  `,
  matrixHead: css`
    display: flex;
    gap: 8px;
    align-items: baseline;
  `,
  matrixTags: css`
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    gap: 4px;
    min-width: 0;
  `,
  /** 步骤列表（运行详情左侧） */
  stepRow: css`
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 6px 8px;
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    &:hover {
      background: ${token.colorFillQuaternary};
    }
  `,
  stepRowActive: css`
    background: ${token.colorFillTertiary};
  `,
  stepName: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  /** 工作台待办项 */
  pendingItem: css`
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid ${token.colorSplit};
    &:first-child {
      padding-top: 0;
    }
    &:last-child {
      padding-bottom: 0;
      border-bottom: 0;
    }
  `,
  /** 模板卡片（接入向导） */
  templateCard: css`
    height: 100%;
    cursor: pointer;
    border: 1px solid ${token.colorBorderSecondary};
    &:hover {
      border-color: ${token.colorPrimaryBorderHover};
    }
  `,
  templateCardActive: css`
    border-color: ${token.colorPrimary};
    box-shadow: 0 0 0 2px ${token.controlOutline};
  `,
}));
