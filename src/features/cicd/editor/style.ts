/** 画布编辑器样式：阶段列、作业卡、步骤行、空态与工具条。 */
import { createStyles } from 'antd-style';

export const useEditorStyles = createStyles(({ token, css }) => ({
  canvas: css`
    display: flex;
    gap: 16px;
    align-items: flex-start;
    padding: 8px 4px 12px;
    overflow-x: auto;
  `,
  stage: css`
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 10px;
    width: 260px;
    padding: 10px;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
  `,
  stageHead: css`
    display: flex;
    gap: 4px;
    align-items: center;
    min-height: 28px;
    .ant-typography {
      flex: 1;
      min-width: 0;
      margin: 0;
      font-weight: 600;
    }
  `,
  stageEmpty: css`
    padding: 16px 8px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    text-align: center;
    border: 1px dashed ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
  `,
  job: css`
    padding: 8px 10px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    transition: border-color ${token.motionDurationMid};
    &:hover {
      border-color: ${token.colorPrimaryBorderHover};
    }
  `,
  jobHead: css`
    display: flex;
    gap: 4px;
    align-items: center;
    cursor: pointer;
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
    margin-top: 2px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  steps: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 8px;
  `,
  step: css`
    display: flex;
    gap: 4px;
    align-items: center;
    padding: 2px 4px 2px 8px;
    font-size: ${token.fontSizeSM}px;
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    &:hover {
      background: ${token.colorFillQuaternary};
    }
  `,
  stepName: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  stepUses: css`
    color: ${token.colorTextTertiary};
    font-family: ${token.fontFamilyCode};
  `,
  addStage: css`
    flex: none;
    width: 200px;
  `,
  /** 行内的小图标按钮组：悬停才显示 */
  tools: css`
    display: inline-flex;
    flex: none;
    opacity: 0.35;
    transition: opacity ${token.motionDurationMid};
    *:hover > & {
      opacity: 1;
    }
  `,
  mono: css`
    font-family: ${token.fontFamilyCode};
  `,
}));
