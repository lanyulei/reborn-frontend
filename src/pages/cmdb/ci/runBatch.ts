/** 资源实例 · 批量操作的分批提交：按固定批次顺序调用批量接口并合并逐条结果。 */
import type { BatchCIsResult } from '@/services/cmdb/ci';

/**
 * 每次提交的条数。后端单次上限 100，但逐条执行、受请求超时约束，
 * 小批次提交可保证每个请求都在超时内返回逐条结果。
 */
const BATCH_CHUNK = 20;

/**
 * 分批顺序提交并合并结果。某一批整体失败（网络 / 超时）时不抛出：已完成批次的结果保留，
 * 该批及之后的条目标记为未处理，由调用方统一汇报。
 */
export async function runBatch(
  ids: string[],
  call: (chunk: string[]) => Promise<BatchCIsResult>,
  notProcessed: string,
): Promise<NonNullable<BatchCIsResult['results']>> {
  const out: NonNullable<BatchCIsResult['results']> = [];
  for (let i = 0; i < ids.length; i += BATCH_CHUNK) {
    try {
      const { results } = await call(ids.slice(i, i + BATCH_CHUNK));
      out.push(...(results ?? []));
    } catch {
      for (const id of ids.slice(i)) {
        out.push({ id, ok: false, message: notProcessed });
      }
      break;
    }
  }
  return out;
}
