import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  hero: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.paddingLG}px;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${token.marginLG}px;
    padding: ${token.paddingXS}px 0;
  `,
  who: css`
    display: flex;
    gap: ${token.padding}px;
    align-items: center;
    min-width: 0;
  `,
  greeting: css`
    color: ${token.colorTextHeading};
    font-weight: 600;
    font-size: ${token.fontSizeHeading4}px;
    line-height: ${token.lineHeightHeading4};
  `,
  sub: css`
    margin-top: ${token.marginXXS}px;
    color: ${token.colorTextTertiary};
  `,
  stats: css`
    display: flex;
    flex-wrap: wrap;
  `,
  stat: css`
    min-width: 112px;
    padding: 0 ${token.paddingLG}px;
    color: inherit;
    text-align: end;
    border-inline-start: 1px solid ${token.colorBorderSecondary};

    &:first-child {
      border-inline-start: none;
    }

    &:last-child {
      padding-inline-end: 0;
    }

    &:hover .home-stat-value {
      color: ${token.colorPrimary};
    }
  `,
  statLabel: css`
    color: ${token.colorTextTertiary};
  `,
  statValue: css`
    color: ${token.colorTextHeading};
    font-weight: 600;
    font-size: ${token.fontSizeHeading3}px;
    line-height: ${token.lineHeightHeading3};
    transition: color ${token.motionDurationMid};
  `,
  panel: css`
    margin-bottom: ${token.margin}px;
  `,
  row: css`
    display: flex;
    gap: ${token.padding}px;
    align-items: center;
    justify-content: space-between;
    padding: ${token.paddingSM}px 0;
    border-bottom: 1px solid ${token.colorBorderSecondary};

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      padding-bottom: 0;
      border-bottom: none;
    }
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

    &:hover {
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
  links: css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: ${token.marginXS}px;
  `,
  link: css`
    display: flex;
    gap: ${token.marginXS}px;
    align-items: center;
    padding: ${token.paddingXS}px ${token.paddingSM}px;
    overflow: hidden;
    color: ${token.colorText};
    white-space: nowrap;
    border-radius: ${token.borderRadius}px;
    transition: background ${token.motionDurationMid};

    &:hover {
      color: ${token.colorPrimary};
      background: ${token.colorPrimaryBg};
    }

    .anticon {
      color: ${token.colorPrimary};
      font-size: ${token.fontSizeLG}px;
    }
  `,
}));
