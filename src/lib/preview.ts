import type { CodeBundle } from '../types'
import { compileSource, type PreviewMode } from './transpile'

// 防止学员代码里出现 </script> 把预览页截断
function escapeScript(code: string): string {
  return code.replace(/<\/script/gi, '<\\/script')
}

// 预览页启动脚本：接管控制台、捕获错误，并提供离线可用的模拟接口
const BOOTSTRAP = `
(function () {
  function formatArg(value) {
    if (typeof value === 'string') return value;
    try { return JSON.stringify(value); } catch (err) { return String(value); }
  }
  function send(level, args) {
    parent.postMessage({
      type: 'fq-console',
      level: level,
      text: Array.prototype.map.call(args, formatArg).join(' '),
      time: Date.now()
    }, '*');
  }
  ['log', 'info', 'warn', 'error'].forEach(function (name) {
    var original = console[name] ? console[name].bind(console) : function () {};
    console[name] = function () {
      send(name, arguments);
      original.apply(console, arguments);
    };
  });
  window.addEventListener('error', function (event) {
    parent.postMessage({
      type: 'fq-preview-error',
      message: event.message || '脚本运行出错了'
    }, '*');
    send('error', [event.message || '脚本运行出错了']);
  });
  window.addEventListener('unhandledrejection', function (event) {
    var reason = event.reason && event.reason.message ? event.reason.message : String(event.reason);
    parent.postMessage({ type: 'fq-preview-error', message: reason }, '*');
    send('error', ['未处理的 Promise 错误：' + reason]);
  });

  // 内置模拟接口，保证 Fetch 关卡离线也能稳定练习
  var fruits = [
    { id: 1, name: '苹果', price: 3, tag: '水果' },
    { id: 2, name: '香蕉', price: 2, tag: '水果' },
    { id: 3, name: '橙子', price: 4, tag: '水果' },
    { id: 4, name: '牛奶', price: 6, tag: '饮品' }
  ];
  function makeRes(status, data) {
    return {
      ok: status >= 200 && status < 300,
      status: status,
      json: function () { return Promise.resolve(data); },
      text: function () { return Promise.resolve(JSON.stringify(data)); }
    };
  }
  window.fetch = function (input, init) {
    var url = String(input);
    var method = ((init && init.method) || 'GET').toUpperCase();
    return new Promise(function (resolve) {
      setTimeout(function () {
        if (url.indexOf('/api/boom') !== -1) {
          resolve(makeRes(500, { message: '服务器开小差了' }));
          return;
        }
        if (url.indexOf('/api/missing') !== -1) {
          resolve(makeRes(404, { message: '没有找到这份数据' }));
          return;
        }
        if (method === 'POST' && url.indexOf('/api/notes') !== -1) {
          var body = {};
          try { body = JSON.parse((init && init.body) || '{}'); } catch (err) { body = {}; }
          resolve(makeRes(201, { id: 9, title: body.title || '', saved: true }));
          return;
        }
        var detail = url.match(/\\/api\\/goods\\/(\\d+)/);
        if (detail) {
          var found = fruits.find(function (item) { return item.id === Number(detail[1]); });
          resolve(found ? makeRes(200, found) : makeRes(404, { message: '没有这件商品' }));
          return;
        }
        if (url.indexOf('/api/goods') !== -1 || url.indexOf('/api/fruits') !== -1) {
          var query = url.split('?')[1] || '';
          var params = new URLSearchParams(query);
          var list = fruits.slice();
          var q = params.get('q');
          var tag = params.get('tag');
          var page = Number(params.get('page') || '1');
          var size = Number(params.get('size') || '0');
          if (q) list = list.filter(function (item) { return item.name.indexOf(q) !== -1; });
          if (tag) list = list.filter(function (item) { return item.tag === tag; });
          if (size > 0) {
            var start = (page - 1) * size;
            resolve(makeRes(200, { list: list.slice(start, start + size), page: page, total: list.length }));
            return;
          }
          resolve(makeRes(200, list));
          return;
        }
        resolve(makeRes(404, { message: '练习站没有这个模拟地址' }));
      }, 40);
    });
  };
})();
`

// 把 HTML / CSS / JS 拼成一份可以放进 iframe 的完整网页
export function buildSrcDoc(code: CodeBundle, mode: PreviewMode = 'js'): string {
  const compiled = compileSource(code.js, mode)
  const runtimeJs = compiled.error
    ? `throw new Error(${JSON.stringify('类型或语法有问题：' + compiled.error)});`
    : compiled.code
  const preparedJs =
    mode === 'react'
      ? `const { useState, useEffect, useMemo, useCallback, useRef } = React;\nconst { createRoot } = ReactDOM;\n${runtimeJs}`
      : runtimeJs
  const safeJs = escapeScript(preparedJs)
  const reactRuntime =
    mode === 'react' ? '<script src="./preview-react.js"></script>' : ''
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
${reactRuntime}
<script>
${BOOTSTRAP}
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
