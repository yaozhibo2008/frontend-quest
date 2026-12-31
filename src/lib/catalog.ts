import type { AnyLevel, TrackId } from '../types'
import { htmlLevels } from '../data/htmlLevels'
import { cssLevels } from '../data/cssLevels'
import { layoutLevels } from '../data/layoutLevels'
import { jsLevels } from '../data/jsLevels'
import { arrayLevels } from '../data/arrayLevels'
import { domLevels } from '../data/domLevels'
import { asyncLevels } from '../data/asyncLevels'
import { fetchLevels } from '../data/fetchLevels'
import { tsLevels } from '../data/tsLevels'
import { reactLevels } from '../data/reactLevels'
import { projectLevels } from '../data/projectLevels'

// 学习路径按推荐顺序排列。旧关卡编号保持不变，避免丢掉以前的进度。
export const tracks: Array<{
  id: TrackId
  name: string
  subtitle: string
  range: string
}> = [
  { id: 'html', name: 'HTML 基础', subtitle: '先学会网页的骨架', range: '10 关' },
  { id: 'css', name: 'CSS 基础', subtitle: '再给网页穿上好看的衣服', range: '10 关' },
  { id: 'layout', name: 'Flex / Grid 布局专项', subtitle: '学会把盒子排整齐', range: '15 关' },
  { id: 'js', name: 'JavaScript 基础', subtitle: '让网页听得懂你的操作', range: '10 关' },
  { id: 'array', name: 'JS 数组与对象专项', subtitle: '把一组数据管起来', range: '15 关' },
  { id: 'dom', name: 'DOM 与事件专项', subtitle: '让页面真正互动起来', range: '15 关' },
  { id: 'async', name: '异步编程专项', subtitle: '学会等待和按顺序做事', range: '10 关' },
  { id: 'fetch', name: 'Fetch 与接口实战', subtitle: '向模拟接口要数据', range: '10 关' },
  { id: 'ts', name: 'TypeScript 入门', subtitle: '给数据写上类型说明', range: '20 关' },
  { id: 'react', name: 'React 入门', subtitle: '用组件搭出可互动界面', range: '20 关' },
  { id: 'project', name: '综合小项目', subtitle: '把前面学的本事串起来', range: '5 关' },
]

// 按学习路径顺序汇总全部关卡
export const allLevels: AnyLevel[] = [
  ...htmlLevels,
  ...cssLevels,
  ...layoutLevels,
  ...jsLevels,
  ...arrayLevels,
  ...domLevels,
  ...asyncLevels,
  ...fetchLevels,
  ...tsLevels,
  ...reactLevels,
  ...projectLevels,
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

// 按学习路径找出下一关还没完成的关卡
export function nextUncompleted(completed: number[]): AnyLevel | undefined {
  const order = tracks.flatMap((track) => trackLevels(track.id))
  return order.find((level) => !completed.includes(level.id))
}

export function neighborLevel(id: number, step: -1 | 1): AnyLevel | undefined {
  const order = tracks.flatMap((track) => trackLevels(track.id))
  const index = order.findIndex((level) => level.id === id)
  if (index < 0) return undefined
  return order[index + step]
}
