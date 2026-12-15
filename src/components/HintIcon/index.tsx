/**
 * 说明图标：页面 / 卡片上常驻的说明文字（规则说明、接入前注意事项）收进一个黄色问号，
 * 悬停或键盘聚焦时展开，不再用整块 Alert 占版面。
 * 只用于静态说明；随状态出现的提示（报错、校验结果、一次性令牌警告）仍用 Alert。
 */
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Popover } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';

const useStyles = createStyles(({ token, css }) => ({
  icon: css`
    color: ${token.colorWarning};
    font-size: ${token.fontSizeLG}px;
    cursor: help;
  `,
  content: css`
    max-width: 420px;
    color: ${token.colorText};
    font-weight: normal;
    font-size: ${token.fontSize}px;
    line-height: ${token.lineHeight};
    ul {
      margin: 0;
      padding-inline-start: 18px;
      list-style: disc;
    }
  `,
}));

export const HintIcon: React.FC<{
  /** 气泡标题（可省略） */
  title?: React.ReactNode;
  /** 说明正文 */
  children: React.ReactNode;
}> = ({ title, children }) => {
  const { styles } = useStyles();
  return (
    <Popover
      title={title}
      content={<div className={styles.content}>{children}</div>}
      trigger={['hover', 'focus']}
      placement="bottomLeft"
    >
      <QuestionCircleOutlined className={styles.icon} tabIndex={0} />
    </Popover>
  );
};

export default HintIcon;
