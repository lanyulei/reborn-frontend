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
    margin: 0;
    font-size: ${token.fontSizeHeading4}px;
  `,
  headMeta: css`
    margin-top: 16px;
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
    width: 8px;
    height: 18px;
    border-radius: 2px;
    cursor: pointer;
  `,
  /** 环境泳道：横向排列的环境卡 */
  lanes: css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 16px;
  `,
  lane: css`
    display: flex;
    flex-direction: column;
    min-height: 200px;
    padding: 16px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
  `,
  laneHead: css`
    display: flex;
    gap: 8px;
    align-items: center;
    margin-bottom: 12px;
  `,
  laneName: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  laneVersion: css`
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeLG}px;
    word-break: break-all;
  `,
  laneMeta: css`
    margin-top: 4px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  laneBody: css`
    flex: 1;
  `,
  laneFoot: css`
    display: flex;
    gap: 8px;
    margin-top: 12px;
  `,
  laneUnbound: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 8px;
    align-items: center;
    justify-content: center;
    color: ${token.colorTextTertiary};
    border: 1px dashed ${token.colorBorder};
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
    padding: 8px 0;
    border-bottom: 1px solid ${token.colorSplit};
    &:last-child {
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
