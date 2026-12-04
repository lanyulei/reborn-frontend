/** 模型详情页专用样式：概要头元信息栅格、字段卡片及其标记 / 悬停操作。 */
import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  /** 概要头：本页的上下内边距比共用样式（20px）收紧一档；&& 提高优先级以覆盖共用类 */
  summaryHeader: css`
    && {
      padding: 16px 24px;
    }
  `,
  /** 概要头右侧元信息栅格（标签在上、取值在下） */
  metaGrid: css`
    display: grid;
    grid-template-columns: repeat(2, minmax(110px, auto));
    gap: 4px 40px;
  `,
  metaLabel: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  metaValue: css`
    color: ${token.colorText};
    white-space: nowrap;
  `,
  /** 字段卡片：类型图标 + 名称/编码；标记在右上角，操作悬停显现 */
  fieldCard: css`
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 10px 14px;
    background: ${token.colorBgContainer};
    border: 1px solid color-mix(in srgb, ${token.colorBorder} 25%, ${token.colorBorderSecondary});
    border-radius: ${token.borderRadiusLG}px;
    transition: border-color ${token.motionDurationMid};
    &:hover,
    &:focus-within {
      border-color: ${token.colorPrimary};
    }
    &:hover .cmdb-field-actions,
    &:focus-within .cmdb-field-actions {
      opacity: 1;
    }
  `,
  fieldCardMuted: css`
    background: ${token.colorFillQuaternary};
  `,
  fieldBody: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  `,
  fieldName: css`
    overflow: hidden;
    color: ${token.colorText};
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  /** 字段标记（唯一 / 同步只读 / 已废弃）：紧贴边框内侧（右上角），不压边框线 */
  fieldMarks: css`
    position: absolute;
    top: 0;
    right: 0;
    display: flex;
    overflow: hidden;
    border-radius: 0 ${token.borderRadiusLG}px 0 ${token.borderRadiusSM}px;
  `,
  fieldMark: css`
    padding: 0 6px;
    color: ${token.colorPrimary};
    font-size: 11px;
    line-height: 16px;
    background: ${token.colorPrimaryBg};
  `,
  fieldMarkMuted: css`
    color: ${token.colorTextTertiary};
    background: ${token.colorFillTertiary};
  `,
  fieldActions: css`
    display: flex;
    flex: none;
    gap: 10px;
    padding-inline-start: 8px;
    font-size: ${token.fontSizeSM}px;
    opacity: 0;
    transition: opacity ${token.motionDurationMid};
  `,
  requiredMark: css`
    color: ${token.colorError};
  `,
}));
