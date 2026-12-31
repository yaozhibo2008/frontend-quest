import type { CodeBundle, ProgressState } from '../types'

// 继续使用原来的钥匙，这样以前完成的 1–33 关进度不会丢
const STORAGE_KEY = 'frontend-quest-progress-v1'

export const emptyProgress = (): ProgressState => ({
  completed: [],
  code: {},
  lastLevel: null,
  revealedSolutions: [],
  hintStage: {},
  projectChecks: {},
  mistakes: {},
  badges: [],
  hintFreePasses: [],
})

// 从浏览器里读出上次的闯关进度，并补上 v2 新字段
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
      mistakes: parsed.mistakes ?? {},
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      hintFreePasses: Array.isArray(parsed.hintFreePasses) ? parsed.hintFreePasses : [],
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
