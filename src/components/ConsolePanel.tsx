import type { ConsoleEntry } from '../types'

type Props = {
  entries: ConsoleEntry[]
  onClear: () => void
}

const LABEL: Record<ConsoleEntry['level'], string> = {
  log: '普通输出',
  info: '提示信息',
  warn: '警告',
  error: '错误',
}

// 内置控制台：把预览页里的 console 输出翻译成好懂的中文列表
export default function ConsolePanel({ entries, onClear }: Props) {
  return (
    <section className="console-panel">
      <div className="panel-head">
        <h3>代码运行控制台</h3>
        <button type="button" className="ghost-btn" onClick={onClear}>
          清空控制台
        </button>
      </div>
      {entries.length === 0 ? (
        <p className="muted">这里会显示 console.log 的结果，以及运行时错误。先在代码里试着打印一句话吧。</p>
      ) : (
        <ul className="console-list">
          {entries.map((entry) => (
            <li key={entry.id} className={`console-item ${entry.level}`}>
              <span className="console-meta">
                {new Date(entry.time).toLocaleTimeString('zh-CN', { hour12: false })} · {LABEL[entry.level]}
              </span>
              <code>{entry.text}</code>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
