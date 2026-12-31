import type { ProgressState } from '../types'
import { allLevels, trackLevels } from './catalog'

export type BadgeDef = {
  id: string
  name: string
  desc: string
  check: (progress: ProgressState) => boolean
}

function doneAll(progress: ProgressState, ids: number[]): boolean {
  return ids.every((id) => progress.completed.includes(id))
}

function trackIds(track: Parameters<typeof trackLevels>[0]): number[] {
  return trackLevels(track).map((level) => level.id)
}

// 成就徽章定义：名字用大白话，方便初学者看懂
export const badgeDefs: BadgeDef[] = [
  {
    id: 'first-step',
    name: '初出茅庐',
    desc: '完成任意 1 关',
    check: (progress) => progress.completed.length >= 1,
  },
  {
    id: 'html-master',
    name: 'HTML 架构师',
    desc: '完成全部 HTML 基础关',
    check: (progress) => doneAll(progress, trackIds('html')),
  },
  {
    id: 'css-master',
    name: 'CSS 造型师',
    desc: '完成全部 CSS 基础关',
    check: (progress) => doneAll(progress, trackIds('css')),
  },
  {
    id: 'layout-master',
    name: 'Flex/Grid 布局大师',
    desc: '完成全部布局专项关',
    check: (progress) => trackIds('layout').length > 0 && doneAll(progress, trackIds('layout')),
  },
  {
    id: 'js-master',
    name: 'JS 入门通关',
    desc: '完成全部 JavaScript 基础关',
    check: (progress) => doneAll(progress, trackIds('js')),
  },
  {
    id: 'array-master',
    name: '数组对象炼金师',
    desc: '完成全部数组与对象专项关',
    check: (progress) => trackIds('array').length > 0 && doneAll(progress, trackIds('array')),
  },
  {
    id: 'dom-master',
    name: 'DOM 事件操控者',
    desc: '完成全部 DOM 与事件专项关',
    check: (progress) => trackIds('dom').length > 0 && doneAll(progress, trackIds('dom')),
  },
  {
    id: 'async-master',
    name: '异步时间领主',
    desc: '完成全部异步编程专项关',
    check: (progress) => trackIds('async').length > 0 && doneAll(progress, trackIds('async')),
  },
  {
    id: 'fetch-master',
    name: 'Fetch 接口实战家',
    desc: '完成全部 Fetch 接口专项关',
    check: (progress) => trackIds('fetch').length > 0 && doneAll(progress, trackIds('fetch')),
  },
  {
    id: 'ts-master',
    name: 'TypeScript 类型学徒',
    desc: '完成全部 TypeScript 入门关',
    check: (progress) => trackIds('ts').length > 0 && doneAll(progress, trackIds('ts')),
  },
  {
    id: 'react-master',
    name: 'React 组件新手村',
    desc: '完成全部 React 入门关',
    check: (progress) => trackIds('react').length > 0 && doneAll(progress, trackIds('react')),
  },
  {
    id: 'project-master',
    name: '项目独立开发者',
    desc: '完成全部综合小项目',
    check: (progress) => doneAll(progress, trackIds('project')),
  },
  {
    id: 'no-hint',
    name: '零提示达人',
    desc: '至少 10 关在没看提示的情况下过关',
    check: (progress) => progress.hintFreePasses.length >= 10,
  },
  {
    id: 'mistake-killer',
    name: '错题克星',
    desc: '把至少 5 道错题重新练到干净过关',
    check: (progress) =>
      Object.values(progress.mistakes).filter((item) => item.conquered).length >= 5,
  },
  {
    id: 'all-clear',
    name: '全关卡通关',
    desc: '完成全部关卡',
    check: (progress) =>
      allLevels.length > 0 && allLevels.every((level) => progress.completed.includes(level.id)),
  },
]

// 根据最新进度算出新解锁的徽章
export function collectNewBadges(progress: ProgressState): string[] {
  return badgeDefs
    .filter((badge) => badge.check(progress) && !progress.badges.includes(badge.id))
    .map((badge) => badge.id)
}
