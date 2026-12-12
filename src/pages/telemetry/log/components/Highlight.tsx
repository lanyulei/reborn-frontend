/**
 * 关键字高亮：把命中的片段包进 <mark>，其余照常输出。逐段输出文本节点，不拼 HTML——日志内容不可信。
 */
import type React from 'react';
import { memo } from 'react';
import { splitByKeyword } from '../lib/rows';

/** 把关键字命中的片段标出来（逐段输出文本节点） */
export const Highlight: React.FC<{
  text: string;
  keyword?: string;
  markClassName: string;
}> = memo(({ text, keyword, markClassName }) => {
  if (!keyword) return <>{text}</>;
  const segments = splitByKeyword(text, keyword);
  let offset = 0;
  return (
    <>
      {segments.map((segment) => {
        const key = offset;
        offset += segment.text.length;
        return segment.hit ? (
          <mark key={key} className={markClassName}>
            {segment.text}
          </mark>
        ) : (
          segment.text
        );
      })}
    </>
  );
});
