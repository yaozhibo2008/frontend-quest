import type { AnyLevel, TrackId } from '../types'
import { htmlLevels } from '../data/htmlLevels'
import { cssLevels } from '../data/cssLevels'
import { jsLevels } from '../data/jsLevels'
import { projectLevels } from '../data/projectLevels'

// 全部 30 关 + 3 个综合项目，按关卡编号排好
export const allLevels: AnyLevel[] = [
  ...htmlLevels,
  ...cssLevels,
  ...jsLevels,
  ...projectLevels,
]

export const tracks: Array<{
  id: TrackId
  name: string
  subtitle: string
  range: string
}> = [
  { id: 'html', name: 'HTML 结构关', subtitle: '先学会网页的骨架', range: '第 1–10 关' },
  { id: 'css', name: 'CSS 打扮关', subtitle: '再给网页穿上好看的衣服', range: '第 11–20 关' },
  { id: 'js', name: 'JavaScript 互动关', subtitle: '让网页听得懂你的操作', range: '第 21–30 关' },
  { id: 'project', name: '综合小项目', subtitle: '把前面学的本事串起来', range: '第 31–33 关' },
]

export function getLevel(id: number): AnyLevel | undefined {
  return allLevels.find((level) => level.id === id)
}

export function isProject(level: AnyLevel): level is import('../types').ProjectLevel {
  return level.track === 'project'
}

export function trackLevels(track: TrackId): AnyLevel[] {
  return allLevels.filter((level) => level.track === track)
}
