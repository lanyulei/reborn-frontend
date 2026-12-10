import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css, responsive }) => ({
  /* ---------- 问候横幅 ---------- */
  /** 浅主题色渐变的大卡片：左边问候语与统计小卡，右边一组装饰。
      整块都带主题色（左浅右深），白底的统计小卡才能从底上分出来 */
  hero: css`
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 284px;
    container-type: inline-size;
    margin-bottom: ${token.margin}px;
    padding: 36px 32px 28px;
    overflow: hidden;
    background: linear-gradient(
      115deg,
      color-mix(in srgb, ${token.colorPrimaryBg} 60%, ${token.colorBgContainer}) 0%,
      ${token.colorPrimaryBg} 55%,
      ${token.colorPrimaryBgHover} 100%
    );
    border: 1px solid
      color-mix(in srgb, ${token.colorBorder} 25%, ${token.colorBorderSecondary});
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: 0 2px 10px -4px
      color-mix(in srgb, ${token.colorPrimary} 14%, transparent);
    ${responsive.sm} {
      min-height: auto;
      padding: 24px 20px 20px;
    }
  `,
  greeting: css`
    position: relative;
    color: ${token.colorTextHeading};
    font-weight: 600;
    font-size: 28px;
    line-height: 1.3;
  `,
  sub: css`
    position: relative;
    margin-top: ${token.marginXS}px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeLG}px;
  `,
  stats: css`
    position: relative;
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginSM}px;
    margin-top: auto;
    padding-top: 36px;
  `,
  stat: css`
    width: 148px;
    padding: 14px 16px 12px;
    color: inherit;
    background: ${token.colorBgContainer};
    border: 1px solid color-mix(in srgb, ${token.colorPrimary} 12%, transparent);
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: 0 8px 18px -8px
      color-mix(in srgb, ${token.colorPrimary} 40%, transparent);

    &:hover .home-stat-value {
      color: ${token.colorPrimary};
    }
    ${responsive.sm} {
      flex: 1 1 40%;
      width: auto;
    }
  `,
  statLabel: css`
    overflow: hidden;
    color: ${token.colorTextSecondary};
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  statValue: css`
    margin-top: ${token.marginXS}px;
    color: ${token.colorTextHeading};
    font-weight: 600;
    font-size: 28px;
    line-height: 1.2;
  `,

  /* 横幅右侧的装饰：三圈倾斜的光环、中间一块设备图标、四周浮着几个图标块 */
  art: css`
    position: absolute;
    top: 50%;
    right: 0;
    width: 440px;
    height: 280px;
    transform: translateY(-50%);
    pointer-events: none;
    &::before {
      position: absolute;
      inset: 10% 14%;
      background: radial-gradient(
        closest-side,
        color-mix(in srgb, ${token.colorPrimary} 26%, transparent),
        transparent
      );
      content: '';
    }
    /* 横幅不够宽时装饰会压到统计小卡：按横幅自身的宽度（容器查询）决定显不显示 */
    @container (max-width: 900px) {
      display: none;
    }
  `,
  ring: css`
    position: absolute;
    top: 50%;
    left: 50%;
    border: 1.5px solid color-mix(in srgb, ${token.colorPrimary} 28%, transparent);
    border-radius: 50%;
    transform: translate(-50%, -50%) rotate(-14deg);
  `,
  ringOuter: css`
    width: 430px;
    height: 198px;
    border-color: color-mix(in srgb, ${token.colorPrimary} 12%, transparent);
  `,
  ringMiddle: css`
    width: 336px;
    height: 152px;
    border-color: color-mix(in srgb, ${token.colorPrimary} 22%, transparent);
  `,
  ringInner: css`
    width: 236px;
    height: 106px;
    background: color-mix(in srgb, ${token.colorBgContainer} 45%, transparent);
    border-color: color-mix(in srgb, ${token.colorPrimary} 34%, transparent);
  `,
  core: css`
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 96px;
    height: 96px;
    color: ${token.colorWhite};
    font-size: 44px;
    background: linear-gradient(
      140deg,
      color-mix(in srgb, ${token.colorPrimary} 70%, ${token.colorWhite}),
      ${token.colorPrimary}
    );
    border-radius: 24px;
    box-shadow: 0 18px 32px -12px
      color-mix(in srgb, ${token.colorPrimary} 70%, transparent);
    transform: translate(-50%, -54%);
  `,
  chip: css`
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    color: ${token.colorWhite};
    font-size: 20px;
    background: linear-gradient(
      140deg,
      color-mix(in srgb, ${token.colorPrimary} 55%, ${token.colorWhite}),
      color-mix(in srgb, ${token.colorPrimary} 88%, ${token.colorWhite})
    );
    border-radius: 14px;
    box-shadow: 0 10px 18px -8px
      color-mix(in srgb, ${token.colorPrimary} 60%, transparent);
  `,
  chipA: css`
    top: 12%;
    left: 20%;
  `,
  chipB: css`
    top: 16%;
    right: 12%;
  `,
  chipC: css`
    bottom: 14%;
    left: 16%;
  `,
  chipD: css`
    right: 20%;
    bottom: 8%;
  `,

  /* ---------- 卡片 ---------- */
  /** 首页的卡片标题下不画分割线，标题与内容连成一块（全局的卡片内边距见 global.less） */
  panel: css`
    margin-bottom: ${token.margin}px;
    &&& .ant-card-head {
      min-height: 52px;
      border-bottom: 0;
    }
    &&& .ant-card-body {
      padding-top: ${token.paddingXXS}px;
      padding-bottom: ${token.paddingLG}px;
    }
  `,
  row: css`
    display: flex;
    gap: ${token.paddingSM}px;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;

    &:first-child {
      padding-top: ${token.paddingXXS}px;
    }

    &:last-child {
      padding-bottom: 0;
    }
  `,
  /** 行首的图标块 */
  rowIcon: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: ${token.colorPrimary};
    font-size: ${token.fontSizeLG}px;
    background: ${token.colorPrimaryBg};
    border-radius: ${token.borderRadius}px;
  `,
  rowMain: css`
    flex: 1;
    min-width: 0;
  `,
  rowTitle: css`
    display: block;
    overflow: hidden;
    color: ${token.colorText};
    white-space: nowrap;
    text-overflow: ellipsis;

    a&:hover {
      color: ${token.colorPrimary};
    }
  `,
  rowMeta: css`
    margin-top: ${token.marginXXS}px;
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  rowSide: css`
    display: flex;
    flex: none;
    flex-direction: column;
    gap: ${token.marginXXS}px;
    align-items: flex-end;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,

  /* ---------- 常用入口：图标在上、文字在下的一格 ---------- */
  links: css`
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: ${token.marginSM}px ${token.marginXS}px;
    ${responsive.md} {
      grid-template-columns: repeat(4, 1fr);
    }
    ${responsive.sm} {
      grid-template-columns: repeat(3, 1fr);
    }
  `,
  link: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginXS}px;
    align-items: center;
    min-width: 0;
    padding: ${token.paddingXS}px ${token.paddingXXS}px;
    color: ${token.colorText};
    border-radius: ${token.borderRadiusLG}px;

    &:hover {
      color: ${token.colorPrimary};
    }
    &:hover .home-link-icon {
      color: ${token.colorWhite};
      background: ${token.colorPrimary};
    }
  `,
  linkIcon: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    color: ${token.colorPrimary};
    font-size: 22px;
    background: ${token.colorPrimaryBg};
    border-radius: 14px;
    transition:
      color ${token.motionDurationMid},
      background ${token.motionDurationMid};
  `,
  linkLabel: css`
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,

  /* ---------- 我的值班：今天的日期 + 本周条 + 班次 ---------- */
  today: css`
    color: ${token.colorText};
  `,
  week: css`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    margin: ${token.marginSM}px 0 ${token.marginXS}px;
    padding-bottom: ${token.paddingSM}px;
    border-bottom: 1px solid ${token.colorBorderSecondary};
  `,
  weekDay: css`
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: center;
  `,
  weekName: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  weekDate: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    color: ${token.colorText};
    border-radius: 50%;
  `,
  weekToday: css`
    color: ${token.colorWhite};
    background: ${token.colorPrimary};
  `,
  /** 有班次的日子下面的点；没有班次时占位不显示，七格等高 */
  weekDot: css`
    width: 4px;
    height: 4px;
    border-radius: 50%;
  `,
  weekDotOn: css`
    background: ${token.colorPrimary};
  `,
  shift: css`
    display: flex;
    gap: ${token.paddingSM}px;
    align-items: center;
    padding: 10px 0 10px ${token.paddingSM}px;
    border-inline-start: 2px solid ${token.colorBorderSecondary};

    & + & {
      margin-top: ${token.marginXS}px;
    }
  `,
  /** 正在值的班：左侧的竖线是主题色 */
  shiftOn: css`
    border-inline-start-color: ${token.colorPrimary};
  `,
  /** 班次名后面的值班角色 */
  shiftRole: css`
    margin-inline-start: ${token.marginXS}px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
}));
