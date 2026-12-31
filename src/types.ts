// 九条学习赛道
export type TrackId =
  | 'html'
  | 'css'
  | 'layout'
  | 'js'
  | 'array'
  | 'dom'
  | 'async'
  | 'fetch'
  | 'ts'
  | 'react'
  | 'project'

// 学员正在编辑的三份代码
export type CodeBundle = {
  html: string
  css: string
  js: string
}

// 词汇小助手：英文单词 + 大白话意思
export type VocabItem = {
  term: string
  meaning: string
}

// 单条检查结果
export type CheckItem = {
  id: string
  label: string
  pass: boolean
  hint: string
}

// 检查时能用到的上下文：预览页文档、窗口，以及学员写下的源代码
export type CheckContext = {
  doc: Document
  win: Window
  code: CodeBundle
}

export type CheckFn = (ctx: CheckContext) => CheckItem[] | Promise<CheckItem[]>

// 普通闯关关卡
export type Level = {
  id: number
  track: TrackId
  title: string
  goal: string
  analogy: string
  explanation: string[]
  vocab: VocabItem[]
  starter: CodeBundle
  editable: Array<keyof CodeBundle>
  hints: [string, string]
  solution: CodeBundle
  checks: CheckFn
}

// 综合小项目：只有需求和检查清单，没有参考代码
export type ProjectLevel = {
  id: number
  track: 'project'
  title: string
  goal: string
  analogy: string
  explanation: string[]
  vocab: VocabItem[]
  requirements: string[]
  checklist: Array<{ id: string; label: string }>
  starter: CodeBundle
  editable: Array<keyof CodeBundle>
  hints: [string, string]
  checks: CheckFn
}

export type AnyLevel = Level | ProjectLevel

// 错题记录
export type MistakeRecord = {
  failCount: number
  lastFailedChecks: string[]
  peekedSolution: boolean
  conquered: boolean
  updatedAt: number
}

// 控制台一条记录
export type ConsoleEntry = {
  id: string
  level: 'log' | 'info' | 'warn' | 'error'
  text: string
  time: number
}

// 本地保存的全部进度。旧字段保持兼容，新字段给 v2 功能用。
export type ProgressState = {
  completed: number[]
  code: Record<string, CodeBundle>
  lastLevel: number | null
  revealedSolutions: number[]
  hintStage: Record<string, number>
  projectChecks: Record<string, Record<string, boolean>>
  mistakes: Record<string, MistakeRecord>
  badges: string[]
  hintFreePasses: number[]
}
