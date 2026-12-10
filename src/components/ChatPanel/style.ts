import { createStyles } from 'antd-style';

/** 消息列与输入框共同的最大宽度（px） */
export const CONTENT_MAX_WIDTH = 880;

export const useStyles = createStyles(({ css, token }) => ({
  layout: css`
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  `,

  /* 会话侧栏：比主区低一档的底色；当前会话是淡主题色底 */
  sidebar: css`
    flex: none;
    width: 264px;
    background: ${token.colorBgLayout};
    border-right: 1px solid ${token.colorBorderSecondary};
    display: flex;
    flex-direction: column;
    overflow: hidden;

    .ant-conversations {
      flex: 1;
      min-height: 0;
      padding: ${token.paddingSM}px;
      scrollbar-width: thin;
    }
    .ant-conversations .ant-conversations-creation {
      height: ${token.controlHeightLG}px;
      align-items: center;
      margin-block-end: ${token.marginXS}px;
      color: ${token.colorText};
      background: ${token.colorBgContainer};
      border: 1px solid ${token.colorBorder};
      box-shadow: ${token.boxShadowTertiary};
      &:not(.ant-conversations-creation-disabled):hover {
        color: ${token.colorPrimary};
        background: ${token.colorBgContainer};
        border-color: ${token.colorPrimary};
      }
    }
    .ant-conversations .ant-conversations-group-title {
      height: ${token.controlHeight}px;
      min-height: ${token.controlHeight}px;
      margin-block-start: ${token.marginXS}px;
      color: ${token.colorTextTertiary};
      font-size: ${token.fontSizeSM}px;
    }
    .ant-conversations .ant-conversations-item {
      height: 36px;
      min-height: 36px;
      padding-inline: ${token.paddingSM}px ${token.paddingXS}px;
      border-radius: ${token.borderRadius}px;
      .ant-conversations-label {
        color: ${token.colorTextSecondary};
      }
      &:hover .ant-conversations-label {
        color: ${token.colorText};
      }
    }
    /* 当前会话：淡主题色底 + 主题色文字（与顶栏分组的选中态同一档）。会话列表紧挨布局侧栏，
       侧栏的选中项已是实心主题色，这里再用实心会并排两块重色，所以低一档 */
    .ant-conversations .ant-conversations-item-active {
      background: color-mix(in srgb, ${token.colorPrimary} 12%, transparent);
      &:not(.ant-conversations-item-disabled):hover {
        background: color-mix(in srgb, ${token.colorPrimary} 12%, transparent);
      }
      .ant-conversations-label,
      &:hover .ant-conversations-label {
        color: ${token.colorPrimary};
      }
    }
  `,

  main: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
    background: ${token.colorBgContainer};
  `,

  /* 品牌标识：欢迎页大图标与助手消息头像共用 */
  mark: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    color: ${token.colorWhite};
    font-size: 18px;
    background: linear-gradient(135deg, ${token.colorPrimary} 0%, ${token.cyan5} 100%);
    border-radius: ${token.borderRadiusLG}px;
  `,
  markLarge: css`
    width: 52px;
    height: 52px;
    font-size: 28px;
    border-radius: 16px;
    box-shadow: 0 8px 20px -6px color-mix(in srgb, ${token.colorPrimary} 55%, transparent);
  `,

  /* 消息区：滚动盒铺满主区（滚动条贴右缘），消息列居中限宽；
     消息列是容器查询上下文（确认卡宽度按它取） */
  messages: css`
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .ant-bubble-list {
      height: 100%;
    }
    .ant-bubble-list .ant-bubble-list-scroll-box {
      height: 100%;
    }
    .ant-bubble-list .ant-bubble-list-scroll-content {
      align-self: center;
      max-width: ${CONTENT_MAX_WIDTH + token.paddingLG * 2}px;
      padding: ${token.paddingSM}px ${token.paddingLG}px ${token.paddingXS}px;
      container-type: inline-size;
    }
    .ant-bubble-list .ant-bubble {
      padding-block: ${token.paddingSM}px;
    }
    /* 正文列可收缩：长代码行在代码块内部滚动，不把消息撑出消息列 */
    .ant-bubble-list .ant-bubble-body {
      min-width: 0;
    }
    /* 助手回答不套气泡，占满消息列；用户消息靠右、主色浅底 */
    .ant-bubble-list .ant-bubble-start .ant-bubble-body {
      flex: 1;
    }
    .ant-bubble-list .ant-bubble-start:not(.ant-bubble-divider):not(.ant-bubble-system) {
      padding-inline-end: 0;
    }
    .ant-bubble-list .ant-bubble-end .ant-bubble-content-filled {
      color: ${token.colorText};
      background: ${token.colorPrimaryBg};
      border-radius: ${token.borderRadiusLG * 2}px;
      border-start-end-radius: ${token.borderRadiusSM}px;
    }
    .ant-bubble-list .ant-bubble-start .ant-bubble-content-borderless {
      min-height: 32px;
      padding-block-start: 5px;
    }
  `,

  /* 「回到底部」：悬浮在消息区底部居中，不占布局、不随内容滚动 */
  scrollBottom: css`
    && {
      position: absolute;
      bottom: ${token.padding}px;
      left: 50%;
      transform: translateX(-50%);
      box-shadow: ${token.boxShadowSecondary};
    }
  `,

  /* 消息下方的操作（复制 / 重新编辑）：弱化显示，悬停时恢复 */
  messageActions: css`
    opacity: 0.55;
    transition: opacity ${token.motionDurationMid};
    &:hover,
    &:focus-within {
      opacity: 1;
    }
  `,

  /* 欢迎态：问候 + 输入框 + 能力卡片整体居中略偏上；内容超出视口时可滚动（上下伪元素分配余量） */
  welcome: css`
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: ${token.paddingLG}px;
    overflow-y: auto;
    background: radial-gradient(
      50% 300px at 50% 0%,
      color-mix(in srgb, ${token.colorPrimary} 6%, transparent),
      transparent
    );
    &::before {
      flex: 2;
      content: '';
    }
    &::after {
      flex: 3;
      content: '';
    }
  `,

  hero: css`
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: center;
    margin-block-end: ${token.marginXL}px;
    text-align: center;
    animation: chat-panel-rise 0.4s ${token.motionEaseOut} both;

    @keyframes chat-panel-rise {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,
  heroTitle: css`
    margin: ${token.marginMD}px 0 ${token.marginXS}px;
    color: ${token.colorTextHeading};
    font-weight: 600;
    font-size: ${token.fontSizeHeading2}px;
    line-height: ${token.lineHeightHeading2};
  `,
  heroDesc: css`
    max-width: 560px;
    color: ${token.colorTextSecondary};
    text-wrap: balance;
    font-size: ${token.fontSize}px;
  `,

  /* 对话态：输入框停靠底部，上缘用渐隐衔接消息区（不画分隔线） */
  dock: css`
    position: relative;
    flex: none;
    display: flex;
    justify-content: center;
    padding: 0 ${token.paddingLG}px ${token.paddingSM}px;
    &::before {
      position: absolute;
      inset: -${token.paddingLG}px 0 auto;
      height: ${token.paddingLG}px;
      background: linear-gradient(to bottom, transparent, ${token.colorBgContainer});
      content: '';
      pointer-events: none;
    }
  `,

  /* 输入框所在列：与消息列同宽 */
  column: css`
    display: flex;
    flex: none;
    flex-direction: column;
    gap: ${token.marginSM}px;
    width: 100%;
    max-width: ${CONTENT_MAX_WIDTH}px;
  `,

  sender: css`
    &&.ant-sender {
      width: 100%;
      background: ${token.colorBgContainer};
      border-color: ${token.colorBorder};
      border-radius: ${token.borderRadiusLG * 2}px;
      box-shadow: 0 2px 12px -2px color-mix(in srgb, ${token.colorTextBase} 8%, transparent);
      transition:
        border-color ${token.motionDurationMid},
        box-shadow ${token.motionDurationMid};
    }
    &&.ant-sender:focus-within {
      border-color: ${token.colorPrimary};
      box-shadow: 0 0 0 3px ${token.controlOutline};
    }
    .ant-sender-content {
      padding: ${token.padding}px ${token.padding}px ${token.paddingXXS}px;
    }
    .ant-sender-footer {
      padding: 0 ${token.paddingSM}px ${token.paddingSM}px ${token.padding}px;
    }
  `,
  senderFooter: css`
    display: flex;
    gap: ${token.marginSM}px;
    align-items: center;
    justify-content: space-between;
  `,
  senderHint: css`
    min-width: 0;
    overflow: hidden;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,

  disclaimer: css`
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    text-align: center;
  `,

  /* 欢迎页快捷提问：能力卡片（预置）+ 最近提问（胶囊） */
  prompts: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginSM}px;
    margin-top: ${token.marginSM}px;
    container-type: inline-size;
    animation: chat-panel-rise 0.4s ${token.motionEaseOut} 0.08s both;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,
  promptGrid: css`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${token.marginSM}px;
    @container (max-width: 640px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    @container (max-width: 400px) {
      grid-template-columns: minmax(0, 1fr);
    }
  `,
  promptCard: css`
    display: flex;
    gap: ${token.marginSM}px;
    align-items: center;
    padding: ${token.paddingSM}px;
    color: inherit;
    font: inherit;
    text-align: start;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    cursor: pointer;
    transition:
      border-color ${token.motionDurationMid},
      box-shadow ${token.motionDurationMid},
      transform ${token.motionDurationMid};
    &:hover {
      border-color: ${token.colorPrimaryBorderHover};
      box-shadow: ${token.boxShadowTertiary};
      transform: translateY(-1px);
    }
    &:focus-visible {
      outline: 2px solid ${token.colorPrimaryBorder};
      outline-offset: 1px;
    }
  `,
  promptIcon: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    font-size: ${token.fontSizeLG}px;
    border-radius: ${token.borderRadius}px;
  `,
  promptBody: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  `,
  promptLabel: css`
    color: ${token.colorTextHeading};
    font-weight: 500;
    font-size: ${token.fontSize}px;
    line-height: ${token.lineHeight};
  `,
  promptText: css`
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  recentRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXS}px;
    align-items: center;
    margin-top: ${token.marginXXS}px;
  `,
  recentTitle: css`
    flex: none;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  recentChip: css`
    display: inline-flex;
    gap: 6px;
    align-items: center;
    max-width: 260px;
    height: 28px;
    padding: 0 ${token.paddingSM}px;
    color: ${token.colorTextSecondary};
    font: inherit;
    font-size: ${token.fontSizeSM}px;
    background: ${token.colorFillQuaternary};
    border: 0;
    border-radius: 14px;
    cursor: pointer;
    transition:
      color ${token.motionDurationMid},
      background ${token.motionDurationMid};
    &:hover {
      color: ${token.colorPrimary};
      background: ${token.colorPrimaryBg};
    }
    &:focus-visible {
      outline: 2px solid ${token.colorPrimaryBorder};
      outline-offset: 1px;
    }
    > span:last-child {
      min-width: 0;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  `,

  /* 助手消息正文：覆盖 x-markdown 缺省样式，按主题 token 分层（标题/段落/列表/表格/代码/引用） */
  markdown: css`
    font-size: ${token.fontSize}px;
    line-height: 1.75;
    color: ${token.colorText};

    .x-markdown {
      --margin-block: 0 0 0.75em 0;
    }

    h1, h2, h3, h4, h5, h6 {
      margin: 1.1em 0 0.5em;
      font-weight: 600;
      line-height: 1.4;
      color: ${token.colorTextHeading};
    }
    h1 { font-size: 1.45em; }
    h2 {
      font-size: 1.25em;
      padding-bottom: 0.3em;
      border-bottom: 1px solid ${token.colorBorderSecondary};
    }
    h3 { font-size: 1.1em; }
    h4, h5, h6 { font-size: 1em; }
    > .x-markdown > :first-child,
    h1:first-child, h2:first-child, h3:first-child { margin-top: 0; }

    p { margin: 0 0 0.75em; }
    p:last-child { margin-bottom: 0; }
    strong { font-weight: 600; color: ${token.colorTextHeading}; }

    ul, ol {
      margin: 0 0 0.75em;
      padding-left: 1.5em;
    }
    li { margin: 0.3em 0; }
    li > p { margin-bottom: 0.25em; }
    ul ul, ol ol, ul ol, ol ul { margin-bottom: 0; }

    a {
      color: ${token.colorLink};
      text-decoration: none;
      &:hover { color: ${token.colorLinkHover}; text-decoration: underline; }
    }

    blockquote {
      margin: 0.75em 0;
      padding: 6px 14px;
      color: ${token.colorTextSecondary};
      background: ${token.colorFillQuaternary};
      border-left: 3px solid ${token.colorPrimary};
      border-radius: 0 ${token.borderRadiusSM}px ${token.borderRadiusSM}px 0;
      > p:last-child { margin-bottom: 0; }
    }

    hr {
      height: 0;
      margin: 1.2em 0;
      border: 0;
      border-top: 1px solid ${token.colorBorderSecondary};
    }

    code {
      padding: 0.15em 0.45em;
      margin: 0 0.15em;
      font-family: ${token.fontFamilyCode};
      font-size: 0.88em;
      color: ${token.colorText};
      background: ${token.colorFillTertiary};
      border-radius: ${token.borderRadiusSM}px;
    }

    pre {
      margin: 0.75em 0;
      padding: 12px 14px;
      overflow: auto;
      font-family: ${token.fontFamilyCode};
      font-size: ${token.fontSizeSM}px;
      line-height: 1.6;
      background: ${token.colorFillQuaternary};
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${token.borderRadiusLG}px;
      code {
        padding: 0;
        margin: 0;
        font-size: inherit;
        background: transparent;
        border-radius: 0;
      }
    }

    table {
      display: block;
      max-width: 100%;
      margin: 0.75em 0;
      overflow-x: auto;
      font-size: ${token.fontSizeSM}px;
      border-collapse: separate;
      border-spacing: 0;
      border: 1px solid ${token.colorBorder};
      border-radius: ${token.borderRadiusLG}px;
      th, td {
        padding: 8px 12px;
        border-right: 1px solid ${token.colorBorder};
        border-bottom: 1px solid ${token.colorBorder};
      }
      th:last-child, td:last-child { border-right: 0; }
      thead th {
        font-weight: 600;
        text-align: left;
        color: ${token.colorTextHeading};
        background: ${token.colorFillTertiary};
        white-space: nowrap;
      }
      td { vertical-align: top; }
      tbody tr:last-child td { border-bottom: 0; }
      tbody tr:hover td { background: ${token.colorFillTertiary}; }
    }

    img {
      max-width: 100%;
      border-radius: ${token.borderRadius}px;
    }
  `,

  /* 助手消息里的操作步骤（ThoughtChain）：仅在聊天面板内生效的节点高度覆盖 */
  steps: css`
    .ant-thought-chain .ant-thought-chain-node {
      min-height: 50px;
    }
    /* 描述与下方内容的间距：收起时为 0；展开（内容区在 DOM 中）时 12px */
    .ant-thought-chain .ant-thought-chain-node .ant-thought-chain-node-description {
      margin-block-end: 0;
    }
    .ant-thought-chain
      .ant-thought-chain-node:has(.ant-thought-chain-node-content)
      .ant-thought-chain-node-description {
      margin-block-end: 12px;
    }
  `,

  /* 步骤摘要行：步骤多时默认只显示这一行，点击展开列表 */
  stepsSummary: css`
    display: flex;
    gap: 8px;
    align-items: center;
    width: 100%;
    padding: 6px 12px;
    color: ${token.colorText};
    font-size: ${token.fontSize}px;
    line-height: 22px;
    text-align: start;
    background: ${token.colorFillQuaternary};
    border: 0;
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    transition: background ${token.motionDurationMid};
    &:hover {
      background: ${token.colorFillTertiary};
    }
  `,
  stepsText: css`
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  stepsFailed: css`
    flex: none;
    color: ${token.colorError};
  `,
  stepsMeta: css`
    flex: none;
    color: ${token.colorTextTertiary};
    font-variant-numeric: tabular-nums;
  `,
  stepsIconDone: css`
    color: ${token.colorSuccess};
  `,
  stepsIconFailed: css`
    color: ${token.colorError};
  `,
  stepsIconRunning: css`
    color: ${token.colorPrimary};
  `,
  stepsArrow: css`
    flex: none;
    margin-inline-start: auto;
    color: ${token.colorTextTertiary};
    font-size: 12px;
    transition: transform ${token.motionDurationMid};
  `,
  stepsArrowOpen: css`
    transform: rotate(90deg);
  `,
  /* 展开后的步骤列表：限高，内部滚动 */
  stepsList: css`
    max-height: 320px;
    margin-top: 8px;
    padding-inline-end: 4px;
    overflow-y: auto;
    scrollbar-width: thin;
  `,

  /* 写操作确认卡：警示色系（与输入框上方的待确认提示一致），在白色面板与灰色气泡上都有清晰轮廓；
     宽度至少为消息列宽度的 40%（消息列为容器查询上下文） */
  confirmCard: css`
    min-width: 40cqw;
    max-width: 100%;
    background: ${token.colorWarningBg};
    border: 1px solid ${token.colorWarningBorder};
    /* 全局样式加深了卡片边框色（global.less），提高优先级保住警示色 */
    &&& {
      border-color: ${token.colorWarningBorder};
    }
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadowTertiary};

    .ant-card-body {
      padding: ${token.paddingSM}px ${token.padding}px;
    }

    /* 卡内参数代码块：在警示底色上加深一档并用更明显的边框，拉开对比 */
    pre {
      background: ${token.colorFillSecondary};
      border-color: ${token.colorBorder};
    }
  `,

  confirmTitle: css`
    display: flex;
    align-items: center;
    gap: ${token.marginXS}px;
    font-weight: 600;
    color: ${token.colorTextHeading};

    .anticon {
      color: ${token.colorWarning};
      font-size: ${token.fontSizeLG}px;
    }
  `,
}));
