/**
 * 输入框的历史提问：发送过的内容按用户存 localStorage（最近 50 条、去重），
 * 输入框为空时按 ↑ 调出上一条，翻阅中 ↑/↓ 前后切换，↓ 翻过最新一条回到空输入。
 * 一旦改动了调出的内容即退出翻阅，方向键恢复为移动光标，不干扰多行编辑。
 */
import type React from 'react';
import { useCallback, useRef, useState } from 'react';

const MAX_ENTRIES = 50;

const read = (key: string): string[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(parsed)
      ? parsed.filter((e): e is string => typeof e === 'string')
      : [];
  } catch {
    return [];
  }
};

export const useInputHistory = (
  userId: string | undefined,
  value: string,
  setValue: (value: string) => void,
) => {
  const storageKey = `reborn:assistant-input-history:${userId ?? ''}`;
  /** 从旧到新 */
  const [entries, setEntries] = useState(() => read(storageKey));
  /** 翻阅位置（entries 下标）；null = 未在翻阅 */
  const cursorRef = useRef<number | null>(null);

  const push = useCallback(
    (text: string) => {
      const entry = text.trim();
      cursorRef.current = null;
      if (!entry) return;
      const next = [...entries.filter((e) => e !== entry), entry].slice(
        -MAX_ENTRIES,
      );
      setEntries(next);
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // 存储不可用 / 已满：仅本次页面内有效
      }
    },
    [entries, storageKey],
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      if (
        e.nativeEvent.isComposing ||
        e.shiftKey ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      ) {
        return;
      }
      const cursor = cursorRef.current;
      // 调出的内容被改动过即视为退出翻阅
      const browsing = cursor !== null && entries[cursor] === value;
      if (!browsing) cursorRef.current = null;

      if (e.key === 'ArrowUp') {
        if (!browsing && value !== '') return;
        const from = browsing ? cursor : entries.length;
        if (from <= 0) return;
        e.preventDefault();
        cursorRef.current = from - 1;
        setValue(entries[from - 1]);
        return;
      }
      if (!browsing) return;
      e.preventDefault();
      const next = cursor + 1;
      cursorRef.current = next < entries.length ? next : null;
      setValue(next < entries.length ? entries[next] : '');
    },
    [entries, setValue, value],
  );

  return { entries, push, onKeyDown };
};
