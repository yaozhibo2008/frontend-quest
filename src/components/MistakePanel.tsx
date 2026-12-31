import { getLevel } from '../lib/catalog'
import { activeMistakes } from '../lib/mistakes'
import type { ProgressState } from '../types'

type Props = {
  progress: ProgressState
  onOpen: (id: number) => void
  onClose: () => void
}

// 错题重练页：列出还没干净过关的关卡
export default function MistakePanel({ progress, onOpen, onClose }: Props) {
  const ids = activeMistakes(progress)
  return (
    <main className="map-page">
      <section className="hero-card">
        <div className="panel-head">
          <h1>错题重练</h1>
          <button type="button" className="ghost-btn" onClick={onClose}>
            返回学习路径
          </button>
        </div>
        <p>检查没通过，或者过关前看过参考解法，都会记到这里。重练时如果不再偷看解法并且通过，这道题就会离开待重练队列。</p>
      </section>
      {ids.length === 0 ? (
        <section className="hero-card">目前没有待重练的错题。继续按学习路径往前走就好。</section>
      ) : (
        <div className="level-grid">
          {ids.map((id) => {
            const level = getLevel(id)
            const record = progress.mistakes[String(id)]
            if (!level || !record) return null
            return (
              <button key={id} type="button" className="level-chip" onClick={() => onOpen(id)}>
                <strong>
                  第 {id} 关 · {level.title}
                </strong>
                <span>失败 {record.failCount} 次</span>
                <span>{record.lastFailedChecks[0] ?? (record.peekedSolution ? '曾经看过参考解法' : '待重练')}</span>
              </button>
            )
          })}
        </div>
      )}
    </main>
  )
}
