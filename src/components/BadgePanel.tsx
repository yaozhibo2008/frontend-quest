import { badgeDefs } from '../lib/badges'
import type { ProgressState } from '../types'

type Props = {
  progress: ProgressState
  onClose: () => void
}

// 成就徽章页：已解锁和未解锁都展示出来
export default function BadgePanel({ progress, onClose }: Props) {
  return (
    <main className="map-page">
      <section className="hero-card">
        <div className="panel-head">
          <h1>成就徽章</h1>
          <button type="button" className="ghost-btn" onClick={onClose}>
            返回学习路径
          </button>
        </div>
        <p>每完成一类练习，就会点亮一枚徽章。徽章会保存在浏览器里，刷新也不会丢。</p>
      </section>
      <div className="badge-grid">
        {badgeDefs.map((badge) => {
          const unlocked = progress.badges.includes(badge.id)
          return (
            <article key={badge.id} className={`badge-card${unlocked ? ' unlocked' : ''}`}>
              <strong>{badge.name}</strong>
              <p>{badge.desc}</p>
              <span>{unlocked ? '已解锁' : '未解锁'}</span>
            </article>
          )
        })}
      </div>
    </main>
  )
}
