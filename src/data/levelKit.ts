import type { CodeBundle, Level, TrackId, VocabItem } from '../types'
import type { CheckFn } from '../types'

const emptyHtml = '<!-- 这一关的结构已经准备好，或请按讲解补全 -->\n'
const emptyCss = '/* 在这里写 CSS */\n'
const emptyJs = '// 在这里写 JavaScript\n'

type Draft = {
  id: number
  track: TrackId
  title: string
  goal: string
  analogy: string
  explanation: string[]
  vocab: VocabItem[]
  html?: string
  css?: string
  js?: string
  editable: Array<keyof CodeBundle>
  hints: [string, string]
  solutionHtml?: string
  solutionCss?: string
  solutionJs?: string
  checks: CheckFn
}

// 用来快速写出一关练习，减少重复样板
export function practice(draft: Draft): Level {
  const starter: CodeBundle = {
    html: draft.html ?? emptyHtml,
    css: draft.css ?? emptyCss,
    js: draft.js ?? emptyJs,
  }
  return {
    id: draft.id,
    track: draft.track,
    title: draft.title,
    goal: draft.goal,
    analogy: draft.analogy,
    explanation: draft.explanation,
    vocab: draft.vocab,
    starter,
    editable: draft.editable,
    hints: draft.hints,
    solution: {
      html: draft.solutionHtml ?? starter.html,
      css: draft.solutionCss ?? starter.css,
      js: draft.solutionJs ?? starter.js,
    },
    checks: draft.checks,
  }
}
