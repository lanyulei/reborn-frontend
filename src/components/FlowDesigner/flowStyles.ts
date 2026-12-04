/** 流程画布与节点卡片的样式（FlowCanvas 与 RawGraphView 共用） */
import { createStyles } from 'antd-style';

/** 画布与节点卡片的样式；通用流程图的只读视图（RawGraphView）共用同一套卡片外观 */
export const useFlowStyles = createStyles(({ token, css }) => ({
  canvas: css`
    display: flex;
    /* 内容按自身高度排布：缺省的拉伸会把内容列锁成画布高度，节点多时列内元素被压缩
       （「发起人」卡片带 overflow: hidden，会被压到 0 高），底部留白也随之丢失 */
    align-items: flex-start;
    justify-content: safe center;
    box-sizing: border-box;
    height: 100%;
    padding: 24px 32px 40px;
    overflow: auto;
    background-color: ${token.colorFillQuaternary};
    background-image: radial-gradient(
      ${token.colorBorderSecondary} 1px,
      transparent 1px
    );
    background-size: 16px 16px;
    border-radius: ${token.borderRadiusLG}px;
  `,
  column: css`
    display: flex;
    flex-direction: column;
    align-items: center;
  `,
  /** 连线：竖线，中间可放「+」 */
  wire: css`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2px;
    min-height: 44px;
    background: ${token.colorBorder};
  `,
  wireGrow: css`
    flex: 1;
  `,
  add: css`
    position: absolute;
    z-index: 1;
    box-shadow: ${token.boxShadowTertiary};

    /* antd 的圆形按钮选择器带三个类，宽度会被它盖回 32px 而成椭圆，这里抬高优先级 */
    &&&& {
      width: 22px;
      min-width: 22px;
      height: 22px;
      padding: 0;
      font-size: 12px;
      border-radius: 50%;
    }
  `,
  card: css`
    position: relative;
    width: 220px;
    overflow: hidden;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadowTertiary};
    transition:
      border-color ${token.motionDurationMid},
      box-shadow ${token.motionDurationMid};
  `,
  clickable: css`
    cursor: pointer;
    &:hover {
      border-color: ${token.colorPrimaryBorderHover};
      box-shadow: ${token.boxShadowSecondary};
    }
    &:hover .flow-remove,
    &:focus-within .flow-remove {
      opacity: 1;
    }
    &:focus-visible {
      border-color: ${token.colorPrimaryBorderHover};
      outline: 2px solid ${token.colorPrimaryBorder};
      outline-offset: 1px;
    }
  `,
  selected: css`
    border-color: ${token.colorPrimary};
    box-shadow: 0 0 0 2px ${token.colorPrimaryBg};
  `,
  invalid: css`
    border-color: ${token.colorErrorBorderHover};
  `,
  stateActive: css`
    border-color: ${token.colorPrimary};
    box-shadow: 0 0 0 2px ${token.colorPrimaryBg};
  `,
  stateDone: css`
    border-color: ${token.colorSuccessBorderHover};
  `,
  stateRejected: css`
    border-color: ${token.colorErrorBorderHover};
  `,
  stateIdle: css`
    opacity: 0.6;
  `,
  /** 版本对比：新增 / 删除 / 修改的元素用柔和的底色区分 */
  markAdded: css`
    background: ${token.colorSuccessBg};
    border-color: ${token.colorSuccessBorder};
  `,
  markRemoved: css`
    background: ${token.colorErrorBg};
    border-color: ${token.colorErrorBorder};
  `,
  markModified: css`
    background: ${token.colorWarningBg};
    border-color: ${token.colorWarningBorder};
  `,
  cardHead: css`
    display: flex;
    gap: 6px;
    align-items: center;
    height: 28px;
    padding: 0 10px;
    font-weight: 500;
    font-size: ${token.fontSizeSM}px;
  `,
  headStart: css`
    color: ${token.colorTextSecondary};
    background: ${token.colorFillTertiary};
  `,
  headTask: css`
    color: ${token.colorPrimaryText};
    background: ${token.colorPrimaryBg};
  `,
  headCc: css`
    color: ${token.colorInfoText};
    background: ${token.colorFillSecondary};
  `,
  headBranch: css`
    color: ${token.colorWarningText};
    background: ${token.colorWarningBg};
  `,
  /** 系统自动处理的节点（定时 / 自动任务 / 子流程）：中性色，与需要人处理的节点区分 */
  headAuto: css`
    color: ${token.colorTextSecondary};
    background: ${token.colorFillSecondary};
  `,
  headTitle: css`
    flex: 1;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  remove: css`
    color: ${token.colorTextTertiary};
    opacity: 0;
    transition: opacity ${token.motionDurationMid};
    &:hover,
    &:focus-visible {
      color: ${token.colorError};
    }
  `,
  /** 卡片头部的非破坏性动作（复制）：与删除同样悬停才出现，悬停为主色 */
  headAction: css`
    color: ${token.colorTextTertiary};
    opacity: 0;
    transition: opacity ${token.motionDurationMid};
    &:hover,
    &:focus-visible {
      color: ${token.colorPrimary};
    }
  `,
  cardBody: css`
    min-height: 40px;
    padding: 8px 10px;
    color: ${token.colorText};
    font-size: ${token.fontSizeSM}px;
    line-height: 1.6;
    word-break: break-all;
  `,
  placeholder: css`
    color: ${token.colorTextQuaternary};
  `,
  problem: css`
    color: ${token.colorErrorHover};
  `,
  terminal: css`
    padding: 4px 16px;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    background: ${token.colorFillSecondary};
    border-radius: 999px;
  `,
  group: css`
    display: flex;
    flex-direction: column;
    align-items: center;
  `,
  /** 分支组顶部的一排小按钮（添加分支 / 复制 / 折叠），压在分叉横线上 */
  groupBar: css`
    z-index: 1;
    display: flex;
    gap: 6px;
    align-items: center;
    margin-bottom: -13px;
  `,
  groupHead: css`
    display: flex;
    gap: 4px;
    align-items: center;
    height: 26px;
    padding: 0 10px;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorder};
    border-radius: 999px;
  `,
  groupHeadAction: css`
    font-family: inherit;
    line-height: inherit;
    cursor: pointer;
    &:hover,
    &:focus-visible {
      color: ${token.colorPrimary};
      border-color: ${token.colorPrimaryBorderHover};
      outline: none;
    }
  `,
  branches: css`
    display: flex;
    align-items: stretch;
  `,
  /** 一条分支：上下各有一段横线把同组分支连起来，首尾分支只画半段 */
  branch: css`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 20px;
    &::before,
    &::after {
      position: absolute;
      right: 0;
      left: 0;
      height: 2px;
      background: ${token.colorBorder};
      content: '';
    }
    &::before {
      top: 0;
    }
    &::after {
      bottom: 0;
    }
    &:first-child::before,
    &:first-child::after {
      left: 50%;
    }
    &:last-child::before,
    &:last-child::after {
      right: 50%;
    }
    &:only-child::before,
    &:only-child::after {
      display: none;
    }
  `,
  /** 分支不汇合（跳转 / 结束）：不画底部横线 */
  branchOpen: css`
    &::after {
      display: none;
    }
  `,
  endTag: css`
    margin: 0;
  `,
}));
