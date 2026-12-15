/** 帮助文档的样式：首页、阅读页的三栏、搜索弹窗、正文排版。颜色与字号全部来自主题 token。 */
import { createGlobalStyle, createStyles } from 'antd-style';

/** 阅读页的标记类名：布局内容区靠它认出「里面是铺满的帮助文档」 */
export const HELP_READER_CLASS = 'help-reader';

/**
 * 阅读页铺满内容区：去掉布局给内容区的四周留白（留白随屏宽变化，所以不用负边距去抵）。
 * 只在阅读页挂载时生效（见 Reader）。
 */
export const HelpFullBleed = createGlobalStyle`
  .ant-pro-layout-content:has(.${HELP_READER_CLASS}) {
    padding: 0;
  }
`;

export const useHelpStyles = createStyles(({ token, css }) => ({
  /* ---------- 通用 ---------- */
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 搜索入口：长得像输入框的按钮，点击（或 Ctrl / ⌘ K）打开搜索弹窗 */
  searchTrigger: css`
    display: inline-flex;
    gap: 8px;
    align-items: center;
    width: 240px;
    max-width: 100%;
    height: 32px;
    padding: 0 8px 0 12px;
    color: ${token.colorTextTertiary};
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    transition: all ${token.motionDurationMid};
    &:hover, &:focus-visible {
      color: ${token.colorTextSecondary};
      background: ${token.colorBgContainer};
      border-color: ${token.colorPrimaryBorderHover};
      outline: none;
    }
  `,
  searchTriggerLarge: css`
    width: 480px;
    height: 44px;
    padding: 0 12px 0 16px;
    font-size: ${token.fontSizeLG}px;
    background: ${token.colorBgContainer};
    border-color: ${token.colorBorder};
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadowTertiary};
  `,
  searchTriggerText: css`
    flex: auto;
    overflow: hidden;
    text-align: start;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  kbd: css`
    padding: 0 6px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    font-family: ${token.fontFamilyCode};
    line-height: 20px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusSM}px;
  `,

  /* ---------- 首页 ---------- */
  hero: css`
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
    padding: 56px 24px 48px;
    text-align: center;
    background: linear-gradient(
      180deg,
      ${token.colorPrimaryBg} 0%,
      ${token.colorBgContainer} 100%
    );
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
  `,
  heroTitle: css`
    margin: 0;
    color: ${token.colorText};
    font-weight: 600;
    font-size: ${token.fontSizeHeading2}px;
    line-height: 1.3;
  `,
  heroSub: css`
    max-width: 560px;
    margin-bottom: 12px;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeLG}px;
  `,
  cardGrid: css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
    margin-top: 16px;
  `,
  sectionCard: css`
    display: flex;
    flex-direction: column;
    padding: 24px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    transition: all ${token.motionDurationMid};
    &:hover {
      border-color: ${token.colorPrimaryBorder};
      box-shadow: ${token.boxShadowTertiary};
    }
  `,
  /** 卡片头部：图标在左，标题与简介在右，整体垂直居中 */
  sectionHead: css`
    display: flex;
    gap: ${token.margin}px;
    align-items: center;
    min-height: 50px;
  `,
  sectionIcon: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: ${token.colorPrimary};
    font-size: ${token.fontSizeXL}px;
    background: ${token.colorPrimaryBg};
    border-radius: ${token.borderRadiusLG}px;
  `,
  sectionTitle: css`
    margin: 0 0 4px;
    color: ${token.colorText};
    font-weight: 600;
    font-size: ${token.fontSizeLG}px;
  `,
  sectionDesc: css`
    color: ${token.colorTextSecondary};
  `,
  sectionLinks: css`
    flex: auto;
    margin: 16px 0;
    padding: 12px 0 0;
    list-style: none;
    border-top: 1px solid ${token.colorBorderSecondary};
    li {
      padding: 4px 0;
    }
    a {
      color: ${token.colorText};
      &:hover {
        color: ${token.colorPrimary};
      }
    }
  `,

  /* ---------- 阅读页 ---------- */
  /**
   * 铺满内容区、自己不铺底：页签栏与目录直接落在页面底上（与布局的顶栏、侧栏一致），
   * 正文与本页目录在一张卡片里。至少占满顶栏以下的一屏（--help-header 见 Reader）
   */
  panel: css`
    display: flex;
    flex-direction: column;
    min-height: calc(100vh - var(--help-header));
  `,
  topbar: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    align-items: center;
    justify-content: space-between;
    min-height: 52px;
    padding: 0 24px;
    /* 宽屏下页签栏吸在固定顶栏下面；窄屏会折行、高度不定，不吸顶 */
    @media (min-width: 768px) {
      position: sticky;
      top: var(--help-header);
      z-index: 10;
      /* 与顶栏一样按视口定位铺页面底的那张渐变（--shell-bg 见 global.less）：
         两条栏与页面底连成一整片，内容滚到下面不透出 */
      background: var(--shell-bg);
      background-attachment: fixed;
    }
  `,
  tabs: css`
    display: flex;
    gap: 28px;
    align-self: stretch;
  `,
  tab: css`
    display: inline-flex;
    align-items: center;
    min-height: 52px;
    color: ${token.colorTextSecondary};
    border-bottom: 2px solid transparent;
    transition: color ${token.motionDurationMid};
    &:hover {
      color: ${token.colorText};
    }
  `,
  tabActive: css`
    color: ${token.colorPrimary} !important;
    border-bottom-color: ${token.colorPrimary};
  `,
  sidebar: css`
    padding: 8px 12px 16px;
  `,
  /** 正文与本页目录所在的卡片：边框、圆角、投影与全局的内容卡片一致（见 global.less） */
  card: css`
    display: flex;
    flex: 1;
    min-width: 0;
    margin: 0 16px 16px;
    background: ${token.colorBgContainer};
    border: 1px solid
      color-mix(in srgb, ${token.colorBorder} 25%, ${token.colorBorderSecondary});
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: 0 2px 10px -4px
      color-mix(in srgb, ${token.colorPrimary} 14%, transparent);
    @media (min-width: 768px) {
      margin: 8px 24px 24px 12px;
    }
  `,
  /** 目录与大纲在宽屏下吸顶；--help-top 是让开固定顶栏之后的位置（见 Reader） */
  sticky: css`
    @media (min-width: 768px) {
      position: sticky;
      top: var(--help-top);
      max-height: calc(100vh - var(--help-top) - 16px);
      overflow: auto;
    }
  `,
  group: css`
    & + & {
      margin-top: 20px;
    }
  `,
  groupTitle: css`
    padding: 4px 12px 6px;
    color: ${token.colorText};
    font-weight: 600;
  `,
  navItem: css`
    display: block;
    margin-bottom: 2px;
    padding: 6px 12px;
    overflow: hidden;
    color: ${token.colorTextSecondary};
    text-overflow: ellipsis;
    white-space: nowrap;
    border-radius: ${token.borderRadius}px;
    /* 不做过渡（与布局侧栏一致）：选中底是渐变，只能瞬间切换；antd 给 a 的 color 0.3s 过渡会让
       文字慢半拍——灰字落在蓝底上闪一下 */
    transition: none;
    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillTertiary};
    }
  `,
  /** 与布局侧栏的选中项同一种样式：实心主题色渐变 + 白字（见 global.less） */
  navItemActive: css`
    color: ${token.colorWhite} !important;
    background: linear-gradient(
      90deg,
      ${token.colorPrimary},
      color-mix(in srgb, ${token.colorPrimary} 82%, ${token.colorWhite})
    ) !important;
    box-shadow: 0 4px 10px -4px
      color-mix(in srgb, ${token.colorPrimary} 55%, transparent);
  `,
  content: css`
    padding: 32px 24px 24px;
    @media (min-width: 992px) {
      padding: 36px 48px 24px;
    }
  `,
  contentInner: css`
    max-width: 820px;
    margin: 0 auto;
  `,
  aside: css`
    padding: 36px 16px 24px 0;
  `,
  asideTitle: css`
    margin-bottom: 8px;
    padding-inline-start: 16px;
    color: ${token.colorText};
    font-weight: 600;
    font-size: ${token.fontSizeSM}px;
  `,
  pager: css`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 48px;
  `,
  pagerCard: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 12px 16px;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
    transition: all ${token.motionDurationMid};
    &:hover {
      border-color: ${token.colorPrimary};
    }
  `,
  pagerNext: css`
    grid-column: 2;
    align-items: flex-end;
    text-align: end;
  `,
  pagerLabel: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  pagerTitle: css`
    max-width: 100%;
    overflow: hidden;
    color: ${token.colorPrimary};
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  footer: css`
    margin-top: 24px;
    padding-top: 12px;
    border-top: 1px solid ${token.colorBorderSecondary};
  `,

  /* ---------- 搜索弹窗 ---------- */
  searchModal: css`
    .ant-modal-container, .ant-modal-content {
      padding: 0;
      overflow: hidden;
    }
  `,
  searchInput: css`
    padding: 12px 16px;
    border-bottom: 1px solid ${token.colorBorderSecondary};
    .ant-input-affix-wrapper {
      outline: none !important;
    }
  `,
  hitList: css`
    max-height: min(56vh, 480px);
    padding: 8px;
    overflow: auto;
  `,
  hit: css`
    display: block;
    padding: 8px 12px;
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
  `,
  hitActive: css`
    background: ${token.colorPrimaryBg};
  `,
  hitTitle: css`
    overflow: hidden;
    color: ${token.colorText};
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  hitSnippet: css`
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    text-overflow: ellipsis;
    white-space: nowrap;
    mark {
      padding: 0;
      color: ${token.colorPrimary};
      background: transparent;
    }
  `,
  searchEmpty: css`
    padding: 40px 16px;
    color: ${token.colorTextTertiary};
    text-align: center;
  `,
  searchFoot: css`
    display: flex;
    gap: 16px;
    padding: 8px 16px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    border-top: 1px solid ${token.colorBorderSecondary};
  `,

  /* ---------- 正文 ---------- */
  markdown: css`
    color: ${token.colorText};
    line-height: 1.75;
    word-break: break-word;
    h1, h2, h3, h4 {
      font-weight: 600;
      line-height: 1.4;
      scroll-margin-top: var(--help-top, 16px);
    }
    h1 {
      margin: 0 0 16px;
      font-size: ${token.fontSizeHeading2}px;
    }
    h2 {
      margin: 40px 0 16px;
      padding-top: 24px;
      font-size: ${token.fontSizeHeading4}px;
      border-top: 1px solid ${token.colorBorderSecondary};
    }
    h3 {
      margin: 28px 0 12px;
      font-size: ${token.fontSizeLG}px;
    }
    h4 {
      margin: 20px 0 8px;
    }
    p {
      margin: 12px 0;
    }
    ul, ol {
      margin: 12px 0;
      padding-inline-start: 1.6em;
    }
    ul {
      list-style: disc;
    }
    ol {
      list-style: decimal;
    }
    li {
      margin: 4px 0;
    }
    a {
      color: ${token.colorPrimary};
      &:hover {
        text-decoration: underline;
      }
    }
    /* 标题后的「#」：悬停标题时出现，点它得到这一节的链接 */
    .help-anchor {
      margin-inline-start: 8px;
      color: ${token.colorTextQuaternary};
      font-weight: normal;
      text-decoration: none;
      opacity: 0;
      transition: opacity ${token.motionDurationMid};
      &:hover, &:focus-visible {
        color: ${token.colorPrimary};
        opacity: 1;
      }
    }
    h2:hover .help-anchor, h3:hover .help-anchor, h4:hover .help-anchor {
      opacity: 1;
    }
    pre {
      margin: 0;
      padding: 12px 16px;
      overflow: auto;
      line-height: 1.6;
    }
    code {
      font-size: ${token.fontSizeSM}px;
      font-family: ${token.fontFamilyCode};
    }
    /* 开头的 & 不能省：以冒号开头的选择器会被当成接在父选择器上的伪类 */
    & :not(pre) > code {
      padding: 2px 5px;
      background: ${token.colorFillTertiary};
      border-radius: ${token.borderRadiusSM}px;
    }
    blockquote {
      margin: 16px 0;
      padding: 4px 16px;
      color: ${token.colorTextSecondary};
      border-inline-start: 3px solid ${token.colorBorder};
    }
    table {
      display: block;
      max-width: 100%;
      margin: 16px 0;
      overflow-x: auto;
      border-collapse: collapse;
      th, td {
        padding: 8px 12px;
        border: 1px solid ${token.colorBorderSecondary};
      }
      th {
        font-weight: 600;
        text-align: start;
        background: ${token.colorFillQuaternary};
      }
      tr:hover td {
        background: ${token.colorFillQuaternary};
      }
    }
    img {
      max-width: 100%;
      margin: 8px 0;
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: ${token.borderRadiusLG}px;
      box-shadow: ${token.boxShadowTertiary};
    }
    hr {
      margin: 32px 0;
      border: none;
      border-top: 1px solid ${token.colorBorderSecondary};
    }
    /* 代码高亮（highlight.js 的类名）：颜色取主题 token，明暗主题通用 */
    .hljs-comment, .hljs-quote, .hljs-meta {
      color: ${token.colorTextTertiary};
    }
    .hljs-keyword, .hljs-selector-tag, .hljs-literal, .hljs-built_in, .hljs-type {
      color: ${token.colorPrimary};
    }
    .hljs-string, .hljs-regexp, .hljs-addition {
      color: ${token.colorSuccessText};
    }
    .hljs-number, .hljs-symbol, .hljs-bullet, .hljs-variable, .hljs-template-variable {
      color: ${token.colorWarningText};
    }
    .hljs-attr, .hljs-attribute, .hljs-name, .hljs-section, .hljs-title {
      color: ${token.colorInfoText};
    }
    .hljs-deletion {
      color: ${token.colorErrorText};
    }
  `,
  /** 代码块：顶上一条显示语言与复制按钮 */
  code: css`
    margin: 16px 0;
    overflow: hidden;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
  `,
  codeHead: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 32px;
    padding: 0 6px 0 16px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    font-family: ${token.fontFamilyCode};
    border-bottom: 1px solid ${token.colorBorderSecondary};
  `,
  /** 提示块：`> [!TIP]`、`> [!NOTE]`、`> [!WARNING]` */
  callout: css`
    margin: 16px 0;
    padding: 12px 16px;
    border-inline-start: 3px solid;
    border-radius: ${token.borderRadius}px;
    p {
      margin: 4px 0;
    }
  `,
  calloutTitle: css`
    font-weight: 500;
  `,
  tip: css`
    background: ${token.colorSuccessBg};
    border-color: ${token.colorSuccess};
    .help-callout-title { color: ${token.colorSuccessText}; }
  `,
  note: css`
    background: ${token.colorInfoBg};
    border-color: ${token.colorInfo};
    .help-callout-title { color: ${token.colorInfoText}; }
  `,
  warning: css`
    background: ${token.colorWarningBg};
    border-color: ${token.colorWarning};
    .help-callout-title { color: ${token.colorWarningText}; }
  `,
}));
