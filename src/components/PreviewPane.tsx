import { useEffect, useRef, type RefObject } from 'react'
import type { ConsoleEntry } from '../types'
import ConsolePanel from './ConsolePanel'

type Props = {
  srcDoc: string
  error: string
  entries: ConsoleEntry[]
  onError: (message: string) => void
  onConsole: (entry: Omit<ConsoleEntry, 'id'>) => void
  onClearConsole: () => void
  iframeRef: RefObject<HTMLIFrameElement | null>
}

// 实时预览 + 内置控制台
export default function PreviewPane({
  srcDoc,
  error,
  entries,
  onError,
  onConsole,
  onClearConsole,
  iframeRef,
}: Props) {
  const readyRef = useRef(false)

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      const data = event.data as {
        type?: string
        message?: string
        level?: ConsoleEntry['level']
        text?: string
        time?: number
      }
      if (data?.type === 'fq-preview-error' && data.message) {
        onError(data.message)
      }
      if (data?.type === 'fq-console' && data.level && typeof data.text === 'string') {
        onConsole({
          level: data.level,
          text: data.text,
          time: data.time ?? Date.now(),
        })
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [onConsole, onError])

  return (
    <section className="panel preview-panel">
      <div className="panel-head">
        <h2>实时预览</h2>
        <span className="muted">改代码后会自动刷新</span>
      </div>
      {error ? <div className="error-box">{error}</div> : null}
      <iframe
        ref={iframeRef}
        className="preview-frame"
        title="代码预览"
        sandbox="allow-scripts allow-same-origin allow-forms"
        srcDoc={srcDoc}
        onLoad={() => {
          readyRef.current = true
        }}
      />
      <ConsolePanel entries={entries} onClear={onClearConsole} />
    </section>
  )
}
