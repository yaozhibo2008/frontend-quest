import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import BadgePanel from './components/BadgePanel'
import CodeEditor from './components/CodeEditor'
import LearningPath from './components/LearningPath'
import MistakePanel from './components/MistakePanel'
import PreviewPane from './components/PreviewPane'
import { badgeDefs, collectNewBadges } from './lib/badges'
import { allLevels, getLevel, isProject, neighborLevel } from './lib/catalog'
import { conquerMistake, recordMistake } from './lib/mistakes'
import { explainJsError, buildSrcDoc } from './lib/preview'
import type { PreviewMode } from './lib/transpile'
import { getSavedCode, loadProgress, saveProgress } from './lib/storage'
import type { CheckItem, CodeBundle, ConsoleEntry, ProgressState } from './types'

type MobilePane = 'lesson' | 'code' | 'preview'
type ViewId = 'map' | 'badges' | 'mistakes' | 'level'

function parseHash(): { view: ViewId; levelId: number | null } {
  const hash = window.location.hash
  if (hash.includes('badges')) return { view: 'badges', levelId: null }
  if (hash.includes('mistakes')) return { view: 'mistakes', levelId: null }
  const match = hash.match(/level\/(\d+)/)
  if (!match) return { view: 'map', levelId: null }
  const id = Number(match[1])
  return getLevel(id) ? { view: 'level', levelId: id } : { view: 'map', levelId: null }
}

function cloneCode(code: CodeBundle): CodeBundle {
  return { html: code.html, css: code.css, js: code.js }
}

// 根据赛道决定预览时要不要先编译 TypeScript 或 React
function previewMode(track: string): PreviewMode {
  if (track === 'ts') return 'ts'
  if (track === 'react') return 'react'
  return 'js'
}

export default function App() {
  const initial = parseHash()
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())
  const [view, setView] = useState<ViewId>(initial.view)
  const [levelId, setLevelId] = useState<number | null>(initial.levelId ?? loadProgress().lastLevel)
  const [mobilePane, setMobilePane] = useState<MobilePane>('lesson')
  const [activeFile, setActiveFile] = useState<keyof CodeBundle>('html')
  const [previewError, setPreviewError] = useState('')
  const [srcDoc, setSrcDoc] = useState('')
  const [results, setResults] = useState<CheckItem[] | null>(null)
  const [checking, setChecking] = useState(false)
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([])
  const [toast, setToast] = useState('')
  const [peekedThisTry, setPeekedThisTry] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const previewTimer = useRef<number | null>(null)

  const level = view === 'level' && levelId ? getLevel(levelId) : undefined
  const code = level ? getSavedCode(progress, level.id, level.starter) : null
  const completedCount = progress.completed.length
  const totalCount = allLevels.length
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  const persist = useCallback((next: ProgressState) => {
    const unlocked = collectNewBadges(next)
    const withBadges =
      unlocked.length > 0 ? { ...next, badges: [...next.badges, ...unlocked] } : next
    setProgress(withBadges)
    saveProgress(withBadges)
    if (unlocked.length > 0) {
      const names = unlocked
        .map((id) => badgeDefs.find((badge) => badge.id === id)?.name ?? id)
        .join('、')
      setToast(`解锁徽章：${names}`)
    }
  }, [])

  const openLevel = useCallback(
    (id: number) => {
      const target = getLevel(id)
      if (!target) return
      window.location.hash = `#/level/${id}`
      setView('level')
      setLevelId(id)
      setResults(null)
      setPreviewError('')
      setConsoleEntries([])
      setPeekedThisTry(false)
      setMobilePane('lesson')
      setActiveFile(target.editable[0])
      persist({ ...progress, lastLevel: id })
    },
    [persist, progress],
  )

  const goHome = useCallback(() => {
    window.location.hash = '#/'
    setView('map')
    setLevelId(null)
    setResults(null)
  }, [])

  useEffect(() => {
    function onHashChange() {
      const parsed = parseHash()
      setView(parsed.view)
      setLevelId(parsed.levelId)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  // 代码变化后稍等一会儿再刷新预览，避免每个字都重载
  useEffect(() => {
    if (!code || !level) return
    if (previewTimer.current) window.clearTimeout(previewTimer.current)
    previewTimer.current = window.setTimeout(() => {
      setPreviewError('')
      setConsoleEntries([])
      setSrcDoc(buildSrcDoc(code, previewMode(level.track)))
    }, 180)
    return () => {
      if (previewTimer.current) window.clearTimeout(previewTimer.current)
    }
  }, [code, level])

  const handlePreviewError = useCallback((message: string) => {
    setPreviewError(explainJsError(message))
  }, [])

  const handleConsole = useCallback((entry: Omit<ConsoleEntry, 'id'>) => {
    setConsoleEntries((prev) => [
      ...prev,
      { ...entry, id: `${entry.time}-${prev.length}-${entry.text}` },
    ])
  }, [])

  function updateCode(tab: keyof CodeBundle, value: string) {
    if (!level || !code) return
    persist({
      ...progress,
      lastLevel: level.id,
      code: { ...progress.code, [String(level.id)]: { ...code, [tab]: value } },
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
    persist({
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
    setPeekedThisTry(true)
    const alreadyPassed = progress.completed.includes(level.id)
    const next = {
      ...progress,
      revealedSolutions: Array.from(new Set([...progress.revealedSolutions, level.id])),
    }
    persist(alreadyPassed ? next : recordMistake(next, level.id, [], true))
  }

  function fillSolution() {
    if (!level || isProject(level)) return
    setPeekedThisTry(true)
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
    if (!iframe || !code || !level) return null
    const nextDoc = buildSrcDoc(code, previewMode(level.track))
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
    await new Promise((resolve) => window.setTimeout(resolve, 80))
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
      if (!passed) {
        persist(recordMistake(progress, level.id, items, peekedThisTry))
        return
      }

      let next: ProgressState = {
        ...progress,
        completed: progress.completed.includes(level.id)
          ? progress.completed
          : [...progress.completed, level.id],
        revealedSolutions: isProject(level)
          ? progress.revealedSolutions
          : Array.from(new Set([...progress.revealedSolutions, level.id])),
      }
      const usedHint = (progress.hintStage[String(level.id)] ?? 0) > 0
      if (!usedHint && !progress.hintFreePasses.includes(level.id)) {
        next = { ...next, hintFreePasses: [...next.hintFreePasses, level.id] }
      }
      // 重练时如果没有偷看参考解法，就把错题标成已攻克
      if (progress.mistakes[String(level.id)] && !peekedThisTry) {
        next = conquerMistake(next, level.id)
      }
      persist(next)
    } finally {
      setChecking(false)
    }
  }

  const hintStage = level ? (progress.hintStage[String(level.id)] ?? 0) : 0
  const solutionOpen =
    !!level &&
    !isProject(level) &&
    (progress.revealedSolutions.includes(level.id) || progress.completed.includes(level.id))

  const prevLevel = level ? neighborLevel(level.id, -1) : undefined
  const nextLevel = level ? neighborLevel(level.id, 1) : undefined

  const unlockedCount = useMemo(() => progress.badges.length, [progress.badges.length])

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <strong>前端闯关练习站</strong>
          <span>给刚学 HTML / CSS / JavaScript 的同学，按学习路径一关一关练。</span>
        </div>
        <div className="top-actions">
          <button type="button" className="ghost-btn" onClick={goHome}>
            学习路径
          </button>
          <button
            type="button"
            className="ghost-btn"
            onClick={() => {
              window.location.hash = '#/badges'
              setView('badges')
            }}
          >
            成就徽章 {unlockedCount}/{badgeDefs.length}
          </button>
          <button
            type="button"
            className="ghost-btn"
            onClick={() => {
              window.location.hash = '#/mistakes'
              setView('mistakes')
            }}
          >
            错题重练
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

      {toast ? <div className="toast">{toast}</div> : null}

      {view === 'badges' ? <BadgePanel progress={progress} onClose={goHome} /> : null}
      {view === 'mistakes' ? (
        <MistakePanel progress={progress} onOpen={openLevel} onClose={goHome} />
      ) : null}
      {view === 'map' || (!level && view === 'level') ? (
        view === 'map' ? <LearningPath progress={progress} onOpen={openLevel} /> : null
      ) : null}

      {level && code ? (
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
              {prevLevel ? (
                <button type="button" className="ghost-btn" onClick={() => openLevel(prevLevel.id)}>
                  上一关
                </button>
              ) : null}
              {nextLevel ? (
                <button type="button" className="ghost-btn" onClick={() => openLevel(nextLevel.id)}>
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
              jsLabel={level.track === 'ts' ? 'TS 类型' : level.track === 'react' ? 'React 互动' : 'JS 互动'}
            />

            <PreviewPane
              srcDoc={srcDoc}
              error={previewError}
              entries={consoleEntries}
              onError={handlePreviewError}
              onConsole={handleConsole}
              onClearConsole={() => setConsoleEntries([])}
              iframeRef={iframeRef}
            />
          </div>
        </main>
      ) : null}
    </div>
  )
}
