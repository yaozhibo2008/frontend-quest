import type { CodeBundle } from '../types'

// 防止学员代码里出现 </script> 把预览页截断
function escapeScript(code: string): string {
  return code.replace(/<\/script/gi, '<\\/script')
}

// 把 HTML / CSS / JS 拼成一份可以放进 iframe 的完整网页
export function buildSrcDoc(code: CodeBundle): string {
  const safeJs = escapeScript(code.js)
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    /* 给预览页一点基础样式，避免白底黑字太刺眼 */
    html, body { margin: 0; padding: 12px; font-family: "PingFang SC", "Noto Sans SC", sans-serif; color: #1c1915; background: #fffdf8; }
    img { max-width: 100%; }
    ${code.css}
  </style>
</head>
<body>
${code.html}
<script>
  // 把运行错误告诉外面的练习站，方便用中文提示
  window.addEventListener('error', function (event) {
    parent.postMessage({
      type: 'fq-preview-error',
      message: event.message || '脚本运行出错了'
    }, '*');
  });
  try {
${safeJs}
  } catch (err) {
    parent.postMessage({
      type: 'fq-preview-error',
      message: (err && err.message) ? err.message : String(err)
    }, '*');
  }
</script>
</body>
</html>`
}

// 把浏览器英文报错翻译成更好懂的中文
export function explainJsError(message: string): string {
  const text = message || '未知错误'
  if (/Unexpected token/i.test(text) || /Unexpected end/i.test(text)) {
    return `语法好像写岔了：${text}。检查一下括号、引号、逗号有没有配对。`
  }
  if (/is not defined/i.test(text)) {
    return `有个名字还没定义：${text}。是不是变量名拼错了，或者忘了先声明？`
  }
  if (/Cannot read propert/i.test(text) || /null/i.test(text)) {
    return `找不到要操作的页面元素：${text}。检查一下 id 或选择器是否写对。`
  }
  if (/is not a function/i.test(text)) {
    return `这里不能当函数来用：${text}。看看是不是把普通变量后面加了括号。`
  }
  return `预览运行出错：${text}`
}
