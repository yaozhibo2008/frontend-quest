import { useEffect, useRef, type RefObject } from 'react'

type Props = {
  srcDoc: string
  error: string
  onError: (message: string) => void
  iframeRef: RefObject<HTMLIFrameElement | null>
}

// 实时预览：用沙箱 iframe 显示学员代码的运行结果
export default function PreviewPane({ srcDoc, error, onError, iframeRef }: Props) {
  const readyRef = useRef(false)

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      const data = event.data as { type?: string; message?: string }
      if (data?.type === 'fq-preview-error' && data.message) {
        onError(data.message)
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [onError])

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
    </section>
  )
}
