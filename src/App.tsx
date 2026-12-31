import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import CodeEditor from './components/CodeEditor'
import PreviewPane from './components/PreviewPane'
import { allLevels, getLevel, isProject, tracks, trackLevels } from './lib/catalog'
import { explainJsError, buildSrcDoc } from './lib/preview'
import { getSavedCode, loadProgress, saveProgress } from './lib/storage'
import type { CheckItem, CodeBundle, ProgressState } from './types'

type MobilePane = 'lesson' | 'code' | 'preview'

function parseHash(): number | null {
  const match = window.location.hash.match(/level\/(\d+)/)
  if (!match) return null
  const id = Number(match[1])
  return getLevel(id) ? id : null
}

function cloneCode(code: CodeBundle): CodeBundle {
  return { html: code.html, css: code.css, js: code.js }
}

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())
  const [levelId, setLevelId] = useState<number | null>(() => parseHash() ?? loadProgress().lastLevel)
  const [mobilePane, setMobilePane] = useState<MobilePane>('lesson')
  const [activeFile, setActiveFile] = useState<keyof CodeBundle>('html')
  const [previewError, setPreviewError] = useState('')
  const [srcDoc, setSrcDoc] = useState('')
  const [results, setResults] = useState<CheckItem[] | null>(null)
  const [checking, setChecking] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const previewTimer = useRef<number | null>(null)

  const level = levelId ? getLevel(levelId) : undefined
  const code = level ? getSavedCode(progress, level.id, level.starter) : null
  const completedCount = progress.completed.length
  const totalCount = allLevels.length
  const percent = Math.round((completedCount / totalCount) * 100)

  const persist = useCallback((next: ProgressState) => {
    setProgress(next)
    saveProgress(next)
  }, [])

  // 打开某一关时，记住上次学到哪里
  const openLevel = useCallback(
    (id: number) => {
      const target = getLevel(id)
      if (!target) return
      window.location.hash = `#/level/${id}`
      setLevelId(id)
      setResults(null)
      setPreviewError('')
      setMobilePane('lesson')
      setActiveFile(target.editable[0])
      persist({ ...progress, lastLevel: id })
    },
    [persist, progress],
  )

  const goHome = useCallback(() => {
    window.location.hash = '#/'
    setLevelId(null)
    setResults(null)
  }, [])

  useEffect(() => {
    function onHashChange() {
      setLevelId(parseHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // 代码变化后稍等一会儿再刷新预览，避免每个字都重载
  useEffect(() => {
    if (!code) return
    if (previewTimer.current) window.clearTimeout(previewTimer.current)
    previewTimer.current = window.setTimeout(() => {
      setPreviewError('')
      setSrcDoc(buildSrcDoc(code))
    }, 180)
    return () => {
      if (previewTimer.current) window.clearTimeout(previewTimer.current)
    }
  }, [code])

  const handlePreviewError = useCallback((message: string) => {
    setPreviewError(explainJsError(message))
  }, [])

  function updateCode(tab: keyof CodeBundle, value: string) {
    if (!level || !code) return
    const nextCode = { ...code, [tab]: value }
    persist({
      ...progress,
      lastLevel: level.id,
      code: { ...progress.code, [String(level.id)]: nextCode },
    })
    setResults(null)
  }

  function resetLevelCode() {
    if (!level) return
    if (!window.confirm('确定要把本关代码恢复成一开始的样子吗？')) return
    persist({
      ...progress,
      code: { ...progress.code, [String(level.id)]: cloneCode(level.starter) },
    })
    setResults(null)
  }

  function resetAll() {
    if (!window.confirm('确定要清空全部闯关进度和代码吗？这个操作不能撤销。')) return
    const fresh = {
      completed: [],
      code: {},
      lastLevel: null,
      revealedSolutions: [],
      hintStage: {},
      projectChecks: {},
    }
    persist(fresh)
    goHome()
  }

  function revealHint() {
    if (!level) return
    const current = progress.hintStage[String(level.id)] ?? 0
    persist({
      ...progress,
      hintStage: { ...progress.hintStage, [String(level.id)]: Math.min(2, current + 1) },
    })
  }

  function revealSolution() {
    if (!level || isProject(level)) return
    persist({
      ...progress,
      revealedSolutions: Array.from(new Set([...progress.revealedSolutions, level.id])),
    })
  }

  function fillSolution() {
    if (!level || isProject(level)) return
    persist({
      ...progress,
      code: { ...progress.code, [String(level.id)]: cloneCode(level.solution) },
      revealedSolutions: Array.from(new Set([...progress.revealedSolutions, level.id])),
    })
  }

  function toggleProjectCheck(itemId: string) {
    if (!level) return
    const current = progress.projectChecks[String(level.id)] ?? {}
    persist({
      ...progress,
      projectChecks: {
        ...progress.projectChecks,
        [String(level.id)]: { ...current, [itemId]: !current[itemId] },
      },
    })
  }

  async function waitForPreview(): Promise<Document | null> {
    const iframe = iframeRef.current
    if (!iframe || !code) return null
    const nextDoc = buildSrcDoc(code)
    // 检查前先用最新代码刷新预览，并等到 iframe 真正加载完成
    await new Promise<void>((resolve) => {
      const timer = window.setTimeout(() => resolve(), 800)
      const handleLoad = () => {
        window.clearTimeout(timer)
        iframe.removeEventListener('load', handleLoad)
        resolve()
      }
      iframe.addEventListener('load', handleLoad)
      setSrcDoc(nextDoc)
    })
    await new Promise((resolve) => window.setTimeout(resolve, 60))
    return iframe.contentDocument
  }

  async function runCheck() {
    if (!level || !code) return
    setChecking(true)
    setPreviewError('')
    try {
      const doc = await waitForPreview()
      const win = iframeRef.current?.contentWindow
      if (!doc || !win) {
        setResults([
          {
            id: 'preview',
            label: '预览页还没准备好',
            pass: false,
            hint: '请稍等预览刷新后再点一次检查。',
          },
        ])
        return
      }
      const items = await level.checks({ doc, win, code })
      setResults(items)
      const passed = items.every((entry) => entry.pass)
      if (passed && !progress.completed.includes(level.id)) {
        persist({
          ...progress,
          completed: [...progress.completed, level.id],
          revealedSolutions: isProject(level)
            ? progress.revealedSolutions
            : Array.from(new Set([...progress.revealedSolutions, level.id])),
        })
      }
    } finally {
      setChecking(false)
    }
  }

  const hintStage = level ? (progress.hintStage[String(level.id)] ?? 0) : 0
  const solutionOpen =
    !!level &&
    !isProject(level) &&
    (progress.revealedSolutions.includes(level.id) || progress.completed.includes(level.id))

  const trackStats = useMemo(
    () =>
      tracks.map((track) => {
        const list = trackLevels(track.id)
        const done = list.filter((entry) => progress.completed.includes(entry.id)).length
        return { ...track, done, total: list.length }
      }),
    [progress.completed],
  )

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <strong>前端闯关练习站</strong>
          <span>给刚学 HTML / CSS / JavaScript 的同学，一关一关练。</span>
        </div>
        <div className="top-actions">
          <button type="button" className="ghost-btn" onClick={goHome}>
            关卡地图
          </button>
          {progress.lastLevel ? (
            <button type="button" className="primary-btn" onClick={() => openLevel(progress.lastLevel!)}>
              继续上次
            </button>
          ) : null}
          <button type="button" className="danger-btn" onClick={resetAll}>
            清空全部进度
          </button>
        </div>
      </header>

      <div className="progress-wrap">
        <div className="progress-meta">
          <span>
            总进度 {completedCount} / {totalCount} 关
          </span>
          <span>{percent}%</span>
        </div>
        <div className="progress-bar" aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
        </div>
      </div>

      {!level || !code ? (
        <main className="map-page">
          <section className="hero-card">
            <h1>今天从哪一关开始？</h1>
            <p>
              你已经会一点 C 和 Python，学网页并不神秘。HTML 像作文结构，CSS 像排版打扮，JavaScript
              像让页面听懂按钮。看不懂的英文，旁边都有大白话翻译。
            </p>
          </section>
          <div className="track-grid">
            {trackStats.map((track) => (
              <section key={track.id} className="track-card">
                <h2>{track.name}</h2>
                <p className="muted">
                  {track.subtitle} · {track.range} · 已完成 {track.done}/{track.total}
                </p>
                <div className="level-grid">
                  {trackLevels(track.id).map((entry) => {
                    const done = progress.completed.includes(entry.id)
                    const current = progress.lastLevel === entry.id
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        className={`level-chip${done ? ' done' : ''}${current ? ' current' : ''}`}
                        onClick={() => openLevel(entry.id)}
                      >
                        <strong>
                          第 {entry.id} 关 {done ? '已过关' : ''}
                        </strong>
                        <span>{entry.title}</span>
                      </button>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </main>
      ) : (
        <main className="workspace-page">
          <div className="workspace-toolbar">
            <div>
              <button type="button" className="ghost-btn" onClick={goHome}>
                返回地图
              </button>
              <strong style={{ marginLeft: 10 }}>
                第 {level.id} 关 · {level.title}
              </strong>
            </div>
            <div className="top-actions">
              {level.id > 1 ? (
                <button type="button" className="ghost-btn" onClick={() => openLevel(level.id - 1)}>
                  上一关
                </button>
              ) : null}
              {level.id < 33 ? (
                <button type="button" className="ghost-btn" onClick={() => openLevel(level.id + 1)}>
                  下一关
                </button>
              ) : null}
            </div>
          </div>

          <div className="mobile-tabs mobile-only" role="tablist" aria-label="手机页面切换">
            {(
              [
                ['lesson', '讲解'],
                ['code', '代码'],
                ['preview', '预览'],
              ] as Array<[MobilePane, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={mobilePane === id ? 'mobile-tab active' : 'mobile-tab'}
                onClick={() => setMobilePane(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            className={`workspace-grid ${
              mobilePane === 'lesson' ? 'show-lesson' : mobilePane === 'code' ? 'show-code' : 'show-preview'
            }`}
          >
            <section className="panel lesson-panel">
              <div className="panel-head">
                <h2>本关讲解</h2>
                {progress.completed.includes(level.id) ? <span className="pass">已过关</span> : null}
              </div>
              <div className="goal-box">
                <strong>学习目标：</strong>
                {level.goal}
              </div>
              <div className="analogy-box">
                <strong>生活类比：</strong>
                {level.analogy}
              </div>
              {level.explanation.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="vocab-box">
                <h3>词汇小助手</h3>
                <dl>
                  {level.vocab.map((word) => (
                    <div key={word.term}>
                      <dt>{word.term}</dt>
                      <dd>{word.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {isProject(level) ? (
                <div className="require-box goal-box">
                  <h3>需求说明</h3>
                  <ol>
                    {level.requirements.map((req) => (
                      <li key={req}>{req}</li>
                    ))}
                  </ol>
                  <h3>我的检查清单</h3>
                  <ul className="manual-list">
                    {level.checklist.map((entry) => {
                      const checked = Boolean(progress.projectChecks[String(level.id)]?.[entry.id])
                      return (
                        <li key={entry.id}>
                          <label>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleProjectCheck(entry.id)}
                            />{' '}
                            {entry.label}
                          </label>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : null}

              <div className="action-row">
                <button type="button" className="primary-btn" onClick={runCheck} disabled={checking}>
                  {checking ? '正在检查…' : '检查过关'}
                </button>
                <button type="button" className="ghost-btn" onClick={revealHint}>
                  {hintStage === 0 ? '看提示' : hintStage === 1 ? '再给一点提示' : '提示已全部打开'}
                </button>
                {!isProject(level) ? (
                  <button type="button" className="ghost-btn" onClick={revealSolution}>
                    查看参考解法
                  </button>
                ) : null}
              </div>

              {hintStage >= 1 ? (
                <div className="hint-box">
                  <strong>提示 1：</strong>
                  {level.hints[0]}
                </div>
              ) : null}
              {hintStage >= 2 ? (
                <div className="hint-box">
                  <strong>提示 2：</strong>
                  {level.hints[1]}
                </div>
              ) : null}

              {results ? (
                <div className="result-box goal-box">
                  <h3>{results.every((entry) => entry.pass) ? '恭喜，这一关通过了！' : '还差一点，我们逐项看看'}</h3>
                  <ul className="check-list">
                    {results.map((entry) => (
                      <li key={entry.id} className={entry.pass ? 'pass' : 'fail'}>
                        {entry.pass ? '通过：' : '未通过：'}
                        {entry.label}
                        {!entry.pass ? `。${entry.hint}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {solutionOpen && !isProject(level) ? (
                <div className="solution-box">
                  <h3>参考解法</h3>
                  <p>这是一种可行写法，不是唯一答案。你可以先自己改，实在卡住再填入。</p>
                  <pre>{`<!-- HTML -->\n${level.solution.html}\n/* CSS */\n${level.solution.css}\n// JS\n${level.solution.js}`}</pre>
                  <button type="button" className="primary-btn" onClick={fillSolution}>
                    一键填入参考代码
                  </button>
                </div>
              ) : null}
            </section>

            <CodeEditor
              code={code}
              editable={level.editable}
              activeTab={activeFile}
              onTabChange={setActiveFile}
              onChange={updateCode}
              onReset={resetLevelCode}
            />

            <PreviewPane
              srcDoc={srcDoc}
              error={previewError}
              onError={handlePreviewError}
              iframeRef={iframeRef}
            />
          </div>
        </main>
      )}
    </div>
  )
}
