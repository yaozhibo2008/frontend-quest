import { useMemo, useState } from 'react'
import { allLevels, nextUncompleted, tracks, trackLevels } from '../lib/catalog'
import { activeMistakes } from '../lib/mistakes'
import type { ProgressState } from '../types'

type FilterId = 'all' | 'todo' | 'done' | 'mistake'

type Props = {
  progress: ProgressState
  onOpen: (id: number) => void
}

// 学习路径地图：按推荐顺序展示 9 条赛道
export default function LearningPath({ progress, onOpen }: Props) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FilterId>('all')
  const mistakeIds = activeMistakes(progress)
  const next = nextUncompleted(progress.completed)

  const trackStats = useMemo(
    () =>
      tracks.map((track) => {
        const list = trackLevels(track.id)
        const done = list.filter((entry) => progress.completed.includes(entry.id)).length
        return { ...track, done, total: list.length }
      }),
    [progress.completed],
  )

  function visible(id: number, title: string): boolean {
    const done = progress.completed.includes(id)
    const mistake = mistakeIds.includes(id)
    if (filter === 'todo' && done) return false
    if (filter === 'done' && !done) return false
    if (filter === 'mistake' && !mistake) return false
    if (!query.trim()) return true
    return `${id} ${title}`.includes(query.trim())
  }

  return (
    <main className="map-page">
      <section className="hero-card">
        <h1>学习路径地图</h1>
        <p>
          建议按从上到下的顺序闯关。旧关卡编号没有改，所以你以前完成的进度还会在。看不懂的英文，旁边都有大白话翻译。
        </p>
        <div className="action-row">
          {next ? (
            <button type="button" className="primary-btn" onClick={() => onOpen(next.id)}>
              继续闯关：第 {next.id} 关 {next.title}
            </button>
          ) : (
            <span className="pass">全部关卡都已完成</span>
          )}
        </div>
        <div className="filter-row">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索关卡编号或标题"
            aria-label="搜索关卡"
          />
          {(
            [
              ['all', '全部'],
              ['todo', '未通关'],
              ['done', '已通关'],
              ['mistake', '错题待重练'],
            ] as Array<[FilterId, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={filter === id ? 'primary-btn' : 'ghost-btn'}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <div className="path-list">
        {trackStats.map((track, index) => {
          const percent = track.total === 0 ? 0 : Math.round((track.done / track.total) * 100)
          const levels = trackLevels(track.id).filter((entry) => visible(entry.id, entry.title))
          return (
            <section key={track.id} className="track-card path-card">
              <div className="path-index">{index + 1}</div>
              <div className="path-body">
                <h2>{track.name}</h2>
                <p className="muted">
                  {track.subtitle} · {track.range} · 已完成 {track.done}/{track.total}
                </p>
                <div className="progress-bar" aria-hidden="true">
                  <span style={{ width: `${percent}%` }} />
                </div>
                {track.total === 0 ? (
                  <p className="muted">这一段专项关卡正在接入学习路径。</p>
                ) : (
                  <div className="level-grid">
                    {levels.map((entry) => {
                      const done = progress.completed.includes(entry.id)
                      const current = progress.lastLevel === entry.id
                      const mistake = mistakeIds.includes(entry.id)
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          className={`level-chip${done ? ' done' : ''}${current ? ' current' : ''}`}
                          onClick={() => onOpen(entry.id)}
                        >
                          <strong>
                            第 {entry.id} 关 {done ? '已过关' : ''}
                            {mistake ? ' · 待重练' : ''}
                          </strong>
                          <span>{entry.title}</span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </section>
          )
        })}
      </div>
      <p className="muted">当前题库共 {allLevels.length} 关。</p>
    </main>
  )
}
