import { transform } from 'sucrase'

export type PreviewMode = 'js' | 'ts' | 'react'

export type CompileResult = {
  code: string
  error: string | null
}

// 把学员写的 TypeScript / JSX 转成浏览器能直接运行的 JavaScript
export function compileSource(source: string, mode: PreviewMode): CompileResult {
  if (mode === 'js') return { code: source, error: null }
  try {
    const result = transform(source, {
      transforms: mode === 'react' ? ['typescript', 'jsx'] : ['typescript'],
      jsxRuntime: 'classic',
      production: true,
    })
    return { code: result.code, error: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return { code: '', error: message }
  }
}

// 语法检查：能成功转换，就说明基本语法过关
export function syntaxErrorOf(source: string, mode: PreviewMode): string | null {
  return compileSource(source, mode).error
}

// 检查源码里是否写出了指定的类型记号
export function hasTypeMark(source: string, pattern: RegExp): boolean {
  return pattern.test(source)
}
