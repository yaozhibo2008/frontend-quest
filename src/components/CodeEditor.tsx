import { useRef, type KeyboardEvent } from 'react'
import type { CodeBundle } from '../types'

type Props = {
  code: CodeBundle
  editable: Array<keyof CodeBundle>
  activeTab: keyof CodeBundle
  onTabChange: (tab: keyof CodeBundle) => void
  onChange: (tab: keyof CodeBundle, value: string) => void
  onReset: () => void
  jsLabel?: string
}

const TAB_LABEL: Record<keyof CodeBundle, string> = {
  html: 'HTML 结构',
  css: 'CSS 样子',
  js: 'JS 互动',
}

// 代码编辑区：支持 Tab 缩进、分文件切换和重置
export default function CodeEditor({
  code,
  editable,
  activeTab,
  onTabChange,
  onChange,
  onReset,
  jsLabel,
}: Props) {
  const labels = { ...TAB_LABEL, js: jsLabel ?? TAB_LABEL.js }
  const areaRef = useRef<HTMLTextAreaElement>(null)
  const currentTab = editable.includes(activeTab) ? activeTab : editable[0]

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Tab') return
    event.preventDefault()
    const el = event.currentTarget
    const start = el.selectionStart
    const end = el.selectionEnd
    const next = `${el.value.slice(0, start)}  ${el.value.slice(end)}`
    onChange(currentTab, next)
    // 等 React 更新后再把光标放回缩进后面
    requestAnimationFrame(() => {
      if (!areaRef.current) return
      areaRef.current.selectionStart = start + 2
      areaRef.current.selectionEnd = start + 2
    })
  }

  return (
    <section className="panel editor-panel">
      <div className="panel-head">
        <h2>代码练习</h2>
        <button type="button" className="ghost-btn" onClick={onReset}>
          重置本关代码
        </button>
      </div>
      <div className="file-tabs" role="tablist" aria-label="代码文件">
        {editable.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={currentTab === tab}
            className={currentTab === tab ? 'file-tab active' : 'file-tab'}
            onClick={() => onTabChange(tab)}
          >
            {labels[tab]}
          </button>
        ))}
      </div>
      <textarea
        ref={areaRef}
        className="code-area"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        value={code[currentTab]}
        onChange={(event) => onChange(currentTab, event.target.value)}
        onKeyDown={handleKeyDown}
        aria-label={`${labels[currentTab]}编辑器`}
      />
      <p className="editor-tip">小提示：按 Tab 键可以缩进两个空格，写起来更整齐。</p>
    </section>
  )
}
