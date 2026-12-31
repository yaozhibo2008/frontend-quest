import type { CheckItem } from '../types'

// 快速做出一条检查结果
export function item(
  id: string,
  label: string,
  pass: boolean,
  hint: string,
): CheckItem {
  return { id, label, pass, hint }
}

export function qs(doc: Document, selector: string): Element | null {
  return doc.querySelector(selector)
}

export function qsa(doc: Document, selector: string): Element[] {
  return Array.from(doc.querySelectorAll(selector))
}

export function textOf(el: Element | null): string {
  return (el?.textContent ?? '').replace(/\s+/g, ' ').trim()
}

export function styleOf(
  win: Window,
  el: Element | null,
  prop: string,
): string {
  if (!el) return ''
  return win.getComputedStyle(el).getPropertyValue(prop).trim()
}

export function px(value: string): number {
  const n = Number.parseFloat(value)
  return Number.isFinite(n) ? n : 0
}

// 把 stylesheet 里的 CSS 文本拼起来，方便检查 :hover、@media 这类规则
export function allCssText(doc: Document): string {
  const chunks: string[] = []
  for (const sheet of Array.from(doc.styleSheets)) {
    try {
      const rules = sheet.cssRules
      for (const rule of Array.from(rules)) {
        chunks.push(rule.cssText)
      }
    } catch {
      // 跨域样式表读不到就跳过
    }
  }
  return chunks.join('\n')
}

export function includesIgnoreCase(source: string, needle: string): boolean {
  return source.toLowerCase().includes(needle.toLowerCase())
}

export function wait(ms = 40): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

// 判断颜色是不是“真的改过”，默认黑色/透明都不算
export function isChangedColor(color: string): boolean {
  const c = color.replace(/\s+/g, '').toLowerCase()
  return Boolean(c) && c !== 'rgb(0,0,0)' && c !== 'rgba(0,0,0,0)' && c !== 'transparent'
}
