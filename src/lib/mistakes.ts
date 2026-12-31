import type { CheckItem, MistakeRecord, ProgressState } from '../types'

// 检查失败或提前看参考解法时，记入错题本
export function recordMistake(
  progress: ProgressState,
  levelId: number,
  failedChecks: CheckItem[],
  peekedSolution: boolean,
): ProgressState {
  const key = String(levelId)
  const prev = progress.mistakes[key]
  const next: MistakeRecord = {
    failCount: (prev?.failCount ?? 0) + (failedChecks.length > 0 ? 1 : 0),
    lastFailedChecks: failedChecks.filter((item) => !item.pass).map((item) => item.label),
    peekedSolution: Boolean(prev?.peekedSolution || peekedSolution),
    conquered: false,
    updatedAt: Date.now(),
  }
  return {
    ...progress,
    mistakes: { ...progress.mistakes, [key]: next },
  }
}

// 重练时干净过关：没偷看参考解法，就从待重练队列里拿掉
export function conquerMistake(progress: ProgressState, levelId: number): ProgressState {
  const key = String(levelId)
  const prev = progress.mistakes[key]
  if (!prev || prev.conquered) return progress
  return {
    ...progress,
    mistakes: {
      ...progress.mistakes,
      [key]: { ...prev, conquered: true, updatedAt: Date.now() },
    },
  }
}

export function activeMistakes(progress: ProgressState): number[] {
  return Object.entries(progress.mistakes)
    .filter(([, record]) => !record.conquered)
    .map(([id]) => Number(id))
    .sort((a, b) => a - b)
}
