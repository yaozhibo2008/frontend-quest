import type { CodeBundle, ProgressState } from '../types'

// 本地存储的钥匙，避免和学员练习代码里的 localStorage 撞车
const STORAGE_KEY = 'frontend-quest-progress-v1'

export const emptyProgress = (): ProgressState => ({
  completed: [],
  code: {},
  lastLevel: null,
  revealedSolutions: [],
  hintStage: {},
  projectChecks: {},
})

// 从浏览器里读出上次的闯关进度
export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      ...emptyProgress(),
      ...parsed,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      code: parsed.code ?? {},
      revealedSolutions: Array.isArray(parsed.revealedSolutions)
        ? parsed.revealedSolutions
        : [],
      hintStage: parsed.hintStage ?? {},
      projectChecks: parsed.projectChecks ?? {},
    }
  } catch {
    // 数据坏了就当新学员，避免整站打不开
    return emptyProgress()
  }
}

// 把进度写回浏览器，刷新页面也不会丢
export function saveProgress(state: ProgressState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

// 取出某一关保存过的代码；没有就用起始代码
export function getSavedCode(
  state: ProgressState,
  levelId: number,
  starter: CodeBundle,
): CodeBundle {
  return state.code[String(levelId)] ?? { ...starter }
}
