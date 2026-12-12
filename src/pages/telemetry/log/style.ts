/** 日志检索页的共享样式：版面骨架与级别配色。颜色与字号全部来自主题 token，深浅主题通用。 */
import { createStyles } from 'antd-style';
import type { LevelTone } from './lib/rows';

/** 级别配色用到的主题色 */
export interface ToneTokens {
  colorError: string;
  colorWarning: string;
  colorSuccess: string;
  colorInfo: string;
  colorTextQuaternary: string;
}

/** 级别色调 → 主题色：错误红、警告黄、信息绿、调试蓝、其它灰 */
export const toneColor = (token: ToneTokens, tone: LevelTone): string => {
  switch (tone) {
    case 'error':
      return token.colorError;
    case 'warn':
      return token.colorWarning;
    case 'info':
      return token.colorSuccess;
    case 'debug':
      return token.colorInfo;
    default:
      return token.colorTextQuaternary;
  }
};

export const useLogPageStyles = createStyles(({ token, css }) => ({
  /** 查询栏、直方图、结果区自上而下排开 */
  stack: css`
    display: flex;
    flex-direction: column;
    gap: ${token.margin}px;
  `,
  /** 结果区：左侧字段侧栏 + 右侧列表 */
  body: css`
    display: flex;
    gap: ${token.margin}px;
    align-items: stretch;
    min-width: 0;
  `,
  main: css`
    flex: 1;
    min-width: 0;
  `,
  /** 辅助说明文字 */
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  /** 就地的错误提示（时间跨度超限等） */
  problem: css`
    color: ${token.colorError};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  /** 行内等宽文本（字段名、语法示例） */
  code: css`
    padding: 0 4px;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    background: ${token.colorFillTertiary};
    border-radius: ${token.borderRadiusSM}px;
    word-break: break-all;
  `,
}));
