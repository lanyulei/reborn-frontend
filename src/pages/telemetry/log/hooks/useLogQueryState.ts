/**
 * 查询状态与地址栏的同步。地址栏里的是「已提交」的查询（复制地址即可复现）；输入框改的是草稿，
 * 只有提交（查询按钮、回车、换数据源 / 时间范围、从结果里加过滤）才写进地址栏并触发检索。
 * 视图与展示列也在地址栏里，但改它们不重新检索、也不动草稿。
 */
import { useSearchParams } from '@umijs/max';
import { useCallback, useMemo, useRef, useState } from 'react';
import { sanitizeFilters } from '../lib/filters';
import {
  type LogQueryState,
  parseLogQuery,
  writeLogQuery,
} from '../lib/queryState';

/** 上次选用的数据源（按浏览器记） */
const LAST_DATASOURCE_KEY = 'telemetry.log.datasource';

export const readLastDatasource = (): string | undefined => {
  try {
    return localStorage.getItem(LAST_DATASOURCE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
};

const rememberDatasource = (id: string | undefined) => {
  if (!id) return;
  try {
    localStorage.setItem(LAST_DATASOURCE_KEY, id);
  } catch {
    // 存不了就不记（隐私模式等）
  }
};

/** 查询条件部分（不含视图与展示列）的指纹：它变了才重置草稿 */
const queryFingerprint = (state: LogQueryState): string =>
  JSON.stringify([
    state.datasourceId,
    state.range,
    state.mode,
    state.filters,
    state.keyword,
    state.native,
  ]);

export interface LogQueryController {
  /** 地址栏里已提交的查询 */
  committed: LogQueryState;
  /** 输入框里的草稿 */
  draft: LogQueryState;
  /** 最近一次提交的时刻：相对时间范围以它为终点；同样的条件再点查询也会重新检索 */
  runAt: number;
  /** 改草稿，不触发检索 */
  setDraft: (patch: Partial<LogQueryState>) => void;
  /** 草稿并上 patch 后提交；replace = 不新增一条浏览历史 */
  commit: (
    patch?: Partial<LogQueryState>,
    options?: { replace?: boolean },
  ) => void;
  /** 按已提交的条件重新检索一次（不提交草稿） */
  rerun: () => void;
  /** 改视图 / 展示列：写进地址栏，不重新检索 */
  setView: (patch: Pick<Partial<LogQueryState>, 'view' | 'columns'>) => void;
  /** 当前查询的可分享地址（绝对地址） */
  shareUrl: (state: LogQueryState) => string;
}

export const useLogQueryState = (): LogQueryController => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchKey = searchParams.toString();
  const committed = useMemo(() => parseLogQuery(searchKey), [searchKey]);
  const fingerprint = queryFingerprint(committed);

  const [draft, setDraftState] = useState(committed);
  // 已提交的查询变了（本页提交、浏览器前进后退、套用保存的查询）→ 草稿跟上
  const [seed, setSeed] = useState(fingerprint);
  const [runAt, setRunAt] = useState(() => Date.now());
  if (seed !== fingerprint) {
    setSeed(fingerprint);
    setDraftState(committed);
    // 相对时间范围以 runAt 为终点：前进后退回到一条旧查询时按此刻重新算，不沿用上一次提交的时刻
    setRunAt(Date.now());
  }

  // 回调里要读最新值，又不想让回调的引用随每次输入变化
  const latest = useRef({ draft, committed, searchParams });
  latest.current = { draft, committed, searchParams };

  const setDraft = useCallback((patch: Partial<LogQueryState>) => {
    setDraftState((prev) => ({ ...prev, ...patch }));
  }, []);

  const commit = useCallback<LogQueryController['commit']>(
    (patch, options) => {
      const current = latest.current;
      const merged = { ...current.draft, ...patch };
      const next: LogQueryState = {
        ...merged,
        // 没填完整的条件不参与查询
        filters: sanitizeFilters(merged.filters),
        keyword: merged.keyword.trim(),
        native: merged.native.trim(),
        // 视图与展示列不在草稿里：patch 没给就沿用已提交的
        view: patch?.view ?? current.committed.view,
        columns: patch?.columns ?? current.committed.columns,
      };
      rememberDatasource(next.datasourceId);
      setSearchParams(writeLogQuery(next, current.searchParams), {
        replace: options?.replace === true,
      });
      setRunAt(Date.now());
    },
    [setSearchParams],
  );

  const setView = useCallback<LogQueryController['setView']>(
    (patch) => {
      const current = latest.current;
      setSearchParams(
        writeLogQuery({ ...current.committed, ...patch }, current.searchParams),
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const shareUrl = useCallback((state: LogQueryState) => {
    const url = new URL(window.location.href);
    url.search = writeLogQuery(state).toString();
    return url.toString();
  }, []);

  const rerun = useCallback(() => setRunAt(Date.now()), []);

  return {
    committed,
    draft,
    runAt,
    setDraft,
    commit,
    rerun,
    setView,
    shareUrl,
  };
};
