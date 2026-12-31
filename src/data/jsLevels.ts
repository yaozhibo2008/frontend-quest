import type { Level } from '../types'
import { includesIgnoreCase, item, qs, textOf, wait } from '../lib/checks'

// JavaScript 第 21–30 关：从改变文字一路练到本地保存
export const jsLevels: Level[] = [
  {
    id: 21,
    track: 'js',
    title: '变量和修改文字',
    goal: '声明一个变量，再用 textContent 把文字显示到页面上。',
    analogy: '变量像贴了名字的盒子，里面装着数据。textContent 像把盒子里的纸条贴到网页的告示栏上。',
    explanation: [
      'JavaScript 让网页动起来。这一关 HTML 已经准备好一个 id="msg" 的段落。',
      '先用 const 或 let 声明变量。const 像上了锁的盒子，let 像可以换内容的盒子。',
      'document.querySelector 用来找到页面元素，有点像按学号找人。',
      '找到后，用 textContent 改掉它显示的文字。',
      '和 Python 比：Python 用 name = "小明"，JS 常用 const name = "小明"。',
    ],
    vocab: [
      { term: 'JavaScript', meaning: '让网页具备互动能力的编程语言' },
      { term: 'const / let', meaning: '声明变量' },
      { term: 'document', meaning: '当前网页文档' },
      { term: 'querySelector', meaning: '按选择器查找元素' },
      { term: 'textContent', meaning: '元素里的文字内容' },
    ],
    starter: {
      html: '<p id="msg">等待文字出现</p>\n',
      css: '#msg { font-size: 20px; }\n',
      js: '// 请声明变量，并把 #msg 的文字改掉\n',
    },
    editable: ['js'],
    hints: [
      '先把想显示的话放进一个有名字的盒子，再找到页面上那行“等待文字出现”，把盒子里的内容贴上去。',
      '找元素可以用 document.querySelector。改文字用元素的 textContent。别忘了先声明变量。',
    ],
    solution: {
      html: '<p id="msg">等待文字出现</p>\n',
      css: '#msg { font-size: 20px; }\n',
      js: 'const text = "你好，前端世界";\nconst msg = document.querySelector("#msg");\nmsg.textContent = text;\n',
    },
    checks: ({ doc, code }) => {
      const msg = textOf(qs(doc, '#msg'))
      return [
        item('var', '代码里声明了变量', /\b(const|let|var)\b/.test(code.js), '请用 const 或 let 声明一个变量。'),
        item('changed', '页面文字已经被改掉', msg.length > 0 && msg !== '等待文字出现', '预览里还是“等待文字出现”。请用 textContent 改掉它。'),
        item('query', '用了查找元素的方法', /querySelector|getElementById/.test(code.js), '请先找到 #msg 这个元素。'),
      ]
    },
  },
  {
    id: 22,
    track: 'js',
    title: '按钮点击事件',
    goal: '用 addEventListener 监听 click，点击后改变页面文字。',
    analogy: '事件监听像宿舍门铃：有人按下门铃（click），你事先交代好的动作才会发生。',
    explanation: [
      '网页互动的关键是“等事情发生，再做事”。',
      'click 就是“被点击”。',
      'addEventListener 的意思是“添加事件监听器”。',
      '请给按钮加上点击监听，点一下后让状态文字发生变化。',
    ],
    vocab: [
      { term: 'event / 事件', meaning: '页面上发生的事情，比如点击' },
      { term: 'click', meaning: '点击' },
      { term: 'addEventListener', meaning: '添加事件监听' },
      { term: 'function / 函数', meaning: '一组可以反复执行的步骤' },
    ],
    starter: {
      html: '<p id="status">还没点</p>\n<button id="btn">点我</button>\n',
      css: 'button { padding: 8px 12px; }\n',
      js: '// 请监听按钮点击，并修改 #status 的文字\n',
    },
    editable: ['js'],
    hints: [
      '现在文字不会自己变。你需要告诉按钮：有人点你的时候，去改旁边那行状态。',
      '先找到按钮，再对它使用事件监听。事件名字是点击，发生后去改 #status。',
    ],
    solution: {
      html: '<p id="status">还没点</p>\n<button id="btn">点我</button>\n',
      css: 'button { padding: 8px 12px; }\n',
      js: 'const btn = document.querySelector("#btn");\nconst status = document.querySelector("#status");\nbtn.addEventListener("click", function () {\n  status.textContent = "已经点过啦";\n});\n',
    },
    checks: async ({ doc, code }) => {
      const before = textOf(qs(doc, '#status'))
      const btn = qs(doc, '#btn') as HTMLButtonElement | null
      btn?.click()
      await wait()
      const after = textOf(qs(doc, '#status'))
      return [
        item('listen', '使用了 addEventListener', includesIgnoreCase(code.js, 'addEventListener'), '请用 addEventListener 监听点击。'),
        item('click', '监听的是 click 事件', includesIgnoreCase(code.js, 'click'), '事件名字应该是 click。'),
        item('change', '点击后状态文字会变化', Boolean(btn) && after !== before && after !== '还没点', '请点击按钮后，让 #status 变成新的文字。'),
      ]
    },
  },
  {
    id: 23,
    track: 'js',
    title: '计数器加减',
    goal: '做一个可以加一、减一的计数器。',
    analogy: '像食堂窗口的叫号器：按一下加号数字变大，按一下减号数字变小。数字要记在变量里，再显示到屏幕上。',
    explanation: [
      '计数器需要一个变量保存当前数字，一开始可以是 0。',
      '点击“加一”时让变量加 1，点击“减一”时让变量减 1。',
      '每次变化后，都要把新数字写回页面。',
      '页面上已经有 #num、#plus、#minus。',
    ],
    vocab: [
      { term: 'counter / 计数器', meaning: '用来数数的小工具' },
      { term: 'increment', meaning: '增加' },
      { term: 'decrement', meaning: '减少' },
    ],
    starter: {
      html: '<p>当前数量：<span id="num">0</span></p>\n<button id="plus">加一</button>\n<button id="minus">减一</button>\n',
      css: 'button { margin-right: 8px; padding: 8px 12px; }\n',
      js: '// 请实现加一和减一\n',
    },
    editable: ['js'],
    hints: [
      '屏幕上的数字只是展示，真正记住数量的应该是一个会变的变量。每次点击后都要更新展示。',
      '加一和减一需要两个点击监听。改完变量后，把新数字写进 #num。',
    ],
    solution: {
      html: '<p>当前数量：<span id="num">0</span></p>\n<button id="plus">加一</button>\n<button id="minus">减一</button>\n',
      css: 'button { margin-right: 8px; padding: 8px 12px; }\n',
      js: 'let count = 0;\nconst num = document.querySelector("#num");\ndocument.querySelector("#plus").addEventListener("click", function () {\n  count = count + 1;\n  num.textContent = String(count);\n});\ndocument.querySelector("#minus").addEventListener("click", function () {\n  count = count - 1;\n  num.textContent = String(count);\n});\n',
    },
    checks: async ({ doc }) => {
      const plus = qs(doc, '#plus') as HTMLButtonElement | null
      const minus = qs(doc, '#minus') as HTMLButtonElement | null
      plus?.click()
      plus?.click()
      await wait()
      const afterPlus = textOf(qs(doc, '#num'))
      minus?.click()
      await wait()
      const afterMinus = textOf(qs(doc, '#num'))
      return [
        item('plus', '点击两次加一后数字变成 2', afterPlus === '2', `加了两次后，当前显示是“${afterPlus || '空'}”。`),
        item('minus', '再减一后数字变成 1', afterMinus === '1', `减一次后，当前显示是“${afterMinus || '空'}”。`),
      ]
    },
  },
  {
    id: 24,
    track: 'js',
    title: '如果否则判断',
    goal: '用 if / else 根据分数显示及格或不及格。',
    analogy: '像老师改卷：如果分数大于等于 60，就写“及格”；否则写“不及格”。',
    explanation: [
      'if 表示“如果”，else 表示“否则”。',
      '条件成立走 if 后面的花括号，不成立走 else。',
      '页面上分数是 75。请点击按钮后，用判断结果显示“及格”。',
      '比较大小可以用 >= ，意思是大于等于。',
    ],
    vocab: [
      { term: 'if', meaning: '如果' },
      { term: 'else', meaning: '否则' },
      { term: 'condition / 条件', meaning: '判断真假的式子' },
      { term: 'Number', meaning: '把内容转成数字' },
    ],
    starter: {
      html: '<p>分数：<span id="score">75</span></p>\n<button id="check">看看及格没</button>\n<p id="result">等待判断</p>\n',
      css: 'button { padding: 8px 12px; }\n',
      js: '// 请根据分数判断及格或不及格\n',
    },
    editable: ['js'],
    hints: [
      '先把页面上的分数拿出来，变成真正的数字，再和 60 比较。比较结果不同，显示的话也不同。',
      '判断结构是 if / else。及格时让 #result 显示包含“及格”的文字。',
    ],
    solution: {
      html: '<p>分数：<span id="score">75</span></p>\n<button id="check">看看及格没</button>\n<p id="result">等待判断</p>\n',
      css: 'button { padding: 8px 12px; }\n',
      js: 'document.querySelector("#check").addEventListener("click", function () {\n  const score = Number(document.querySelector("#score").textContent);\n  if (score >= 60) {\n    document.querySelector("#result").textContent = "及格";\n  } else {\n    document.querySelector("#result").textContent = "不及格";\n  }\n});\n',
    },
    checks: async ({ doc, code }) => {
      const btn = qs(doc, '#check') as HTMLButtonElement | null
      btn?.click()
      await wait()
      const result = textOf(qs(doc, '#result'))
      return [
        item('if', '代码里使用了 if', /\bif\b/.test(code.js), '请用 if 做判断。'),
        item('else', '代码里使用了 else', /\belse\b/.test(code.js), '请用 else 处理另一种情况。'),
        item('pass', '75 分会显示及格', result.includes('及格') && !result.includes('不及格'), `点击后结果是“${result || '空'}”。75 分应该显示及格。`),
      ]
    },
  },
  {
    id: 25,
    track: 'js',
    title: '切换高亮样式',
    goal: '用 classList.toggle 给元素加上或去掉高亮 class。',
    analogy: '像电灯开关：按一下灯亮，再按一下灯灭。toggle 就是“有则去掉，没有则加上”。',
    explanation: [
      'classList 是元素身上所有 class 的清单。',
      'toggle 会切换某个 class：没有就加上，有就去掉。',
      'CSS 已经准备好 .highlight 高亮样式。',
      '请点击按钮，让 #box 在普通和高亮之间来回切换。',
    ],
    vocab: [
      { term: 'classList', meaning: '元素的 class 清单' },
      { term: 'toggle', meaning: '切换' },
      { term: 'highlight', meaning: '高亮' },
    ],
    starter: {
      html: '<button id="toggle">切换高亮</button>\n<div id="box">一块普通的区域</div>\n',
      css: '#box { margin-top: 12px; padding: 16px; border: 1px solid #d6d3d1; }\n#box.highlight { background: #fde68a; }\n',
      js: '// 请点击按钮时切换 #box 的 highlight\n',
    },
    editable: ['js'],
    hints: [
      '高亮样子已经写在 CSS 里了。你要做的是：点击时给盒子换上或脱掉这件“高亮衣服”。',
      '切换 class 可以用 classList 上的 toggle。目标是 id 为 box 的元素，class 名叫 highlight。',
    ],
    solution: {
      html: '<button id="toggle">切换高亮</button>\n<div id="box">一块普通的区域</div>\n',
      css: '#box { margin-top: 12px; padding: 16px; border: 1px solid #d6d3d1; }\n#box.highlight { background: #fde68a; }\n',
      js: 'document.querySelector("#toggle").addEventListener("click", function () {\n  document.querySelector("#box").classList.toggle("highlight");\n});\n',
    },
    checks: async ({ doc, code }) => {
      const btn = qs(doc, '#toggle') as HTMLButtonElement | null
      const box = qs(doc, '#box')
      btn?.click()
      await wait()
      const on = box?.classList.contains('highlight') ?? false
      btn?.click()
      await wait()
      const off = !(box?.classList.contains('highlight') ?? true)
      return [
        item('toggle-api', '使用了 classList.toggle', /classList\s*\.\s*toggle/.test(code.js), '请使用 classList.toggle 来切换。'),
        item('on', '点一次后出现高亮', on, '第一次点击后，#box 还没有 highlight。'),
        item('off', '再点一次后取消高亮', off, '第二次点击后，高亮应该被去掉。'),
      ]
    },
  },
  {
    id: 26,
    track: 'js',
    title: '读取输入框内容',
    goal: '读取 input 的 value，并根据输入内容打招呼。',
    analogy: '输入框像一张便利贴，value 就是便利贴上当前写着的字。按钮按下后，把这几个字读出来用。',
    explanation: [
      'input.value 能拿到输入框里现在的文字。',
      '请在点击“打招呼”后，读取名字，并显示到 #out。',
      '如果输入的是“小明”，结果里应该能看到“小明”。',
    ],
    vocab: [
      { term: 'value', meaning: '输入框当前的值' },
      { term: 'input', meaning: '输入框' },
      { term: 'string / 字符串', meaning: '一段文字' },
    ],
    starter: {
      html: '<input id="name" placeholder="请输入名字">\n<button id="say">打招呼</button>\n<p id="out">等待输入</p>\n',
      css: 'input, button { margin: 4px 0; padding: 8px; }\n',
      js: '// 请读取输入框，并显示问候语\n',
    },
    editable: ['js'],
    hints: [
      '按钮被点击时，先去输入框里把当前写着的名字拿出来，再把这句话显示到页面上。',
      '输入框的内容在 value 属性里。显示结果时，记得把名字拼进去。',
    ],
    solution: {
      html: '<input id="name" placeholder="请输入名字">\n<button id="say">打招呼</button>\n<p id="out">等待输入</p>\n',
      css: 'input, button { margin: 4px 0; padding: 8px; }\n',
      js: 'document.querySelector("#say").addEventListener("click", function () {\n  const name = document.querySelector("#name").value;\n  document.querySelector("#out").textContent = "你好，" + name;\n});\n',
    },
    checks: async ({ doc, code }) => {
      const input = qs(doc, '#name') as HTMLInputElement | null
      const btn = qs(doc, '#say') as HTMLButtonElement | null
      if (input) input.value = '小明'
      btn?.click()
      await wait()
      const out = textOf(qs(doc, '#out'))
      return [
        item('value', '代码读取了 value', /\.value\b/.test(code.js), '请读取输入框的 value。'),
        item('greet', '点击后结果里包含输入的名字', out.includes('小明'), `当前结果是“${out || '空'}”。请把输入的名字显示出来。`),
      ]
    },
  },
  {
    id: 27,
    track: 'js',
    title: '数组和循环渲染列表',
    goal: '把数组里的数据用循环显示成列表。',
    analogy: '数组像一排带编号的储物柜。循环就是从 0 号柜子开始，一个一个把水果名抄到黑板上。',
    explanation: [
      '数组用方括号保存一组数据，比如几种水果。',
      '循环可以反复做同一件事。JS 里常见 for，也可以用 forEach。',
      '请准备至少 3 个数据，循环后让 #list 里出现对应的列表项。',
      'Python 里列表是 list，JS 里通常叫 array。',
    ],
    vocab: [
      { term: 'array / 数组', meaning: '一组按顺序排列的数据' },
      { term: 'for', meaning: '循环' },
      { term: 'length', meaning: '数组长度' },
      { term: 'li', meaning: '列表项' },
    ],
    starter: {
      html: '<ul id="list"></ul>\n',
      css: 'li { margin: 4px 0; }\n',
      js: '// 请用数组和循环，把内容显示到 #list\n',
    },
    editable: ['js'],
    hints: [
      '不要手写三行重复的列表。先把数据放进一组，再让程序按顺序一项一项放到页面上。',
      '数组用方括号。循环可以用 for。每拿到一项，就给 #list 增加一个列表项。',
    ],
    solution: {
      html: '<ul id="list"></ul>\n',
      css: 'li { margin: 4px 0; }\n',
      js: 'const fruits = ["苹果", "香蕉", "橙子"];\nconst list = document.querySelector("#list");\nfor (let i = 0; i < fruits.length; i++) {\n  const li = document.createElement("li");\n  li.textContent = fruits[i];\n  list.appendChild(li);\n}\n',
    },
    checks: ({ doc, code }) => {
      const items = Array.from(doc.querySelectorAll('#list li'))
      return [
        item('array', '代码里有数组', /\[[\s\S]*\]/.test(code.js), '请用方括号写出一个数组。'),
        item('loop', '代码里有循环', /\b(for|while|forEach)\b/.test(code.js), '请用 for、while 或 forEach 循环。'),
        item('render', '列表至少渲染出 3 项', items.length >= 3, `现在 #list 里只有 ${items.length} 项。`),
      ]
    },
  },
  {
    id: 28,
    track: 'js',
    title: '可复用函数',
    goal: '自己写一个函数，并至少调用两次。',
    analogy: '函数像食堂的固定套餐窗口：规则写一次，后面报不同名字，都能做出对应的那一份。',
    explanation: [
      'function 用来声明函数。函数可以接收参数，也可以返回结果。',
      '写好之后，用函数名加括号来调用。',
      '请写一个问候函数，分别对两个名字调用，并把结果显示到 #a 和 #b。',
      'C 语言里也是先定义函数再调用，思路是一样的。',
    ],
    vocab: [
      { term: 'function', meaning: '函数' },
      { term: 'parameter / 参数', meaning: '调用时传进去的数据' },
      { term: 'return', meaning: '返回结果' },
      { term: 'call / 调用', meaning: '真正执行这个函数' },
    ],
    starter: {
      html: '<p id="a"></p>\n<p id="b"></p>\n',
      css: 'p { min-height: 1.2em; }\n',
      js: '// 请写一个函数，并调用两次\n',
    },
    editable: ['js'],
    hints: [
      '如果两行问候几乎一样，就说明该把共同步骤收成一个函数。后面只要换名字再叫它一次。',
      '先用 function 声明，再在两个地方调用。两次结果分别放到 #a 和 #b。',
    ],
    solution: {
      html: '<p id="a"></p>\n<p id="b"></p>\n',
      css: 'p { min-height: 1.2em; }\n',
      js: 'function sayHello(name) {\n  return "你好，" + name;\n}\ndocument.querySelector("#a").textContent = sayHello("小明");\ndocument.querySelector("#b").textContent = sayHello("小红");\n',
    },
    checks: ({ doc, code }) => {
      const a = textOf(qs(doc, '#a'))
      const b = textOf(qs(doc, '#b'))
      const fnMatch = code.js.match(/function\s+([A-Za-z_$][\w$]*)/)
      const fnName = fnMatch?.[1] ?? ''
      const callCount = fnName ? code.js.split(fnName).length - 1 : 0
      return [
        item('fn', '声明了函数', /\bfunction\b/.test(code.js) || /=>/.test(code.js), '请声明一个函数。'),
        item('reuse', '函数被多次使用', callCount >= 3 || (code.js.match(/\(/g) ?? []).length >= 4, '请至少调用这个函数两次。'),
        item('show', '两个段落都显示了结果', a.length > 0 && b.length > 0 && a !== b, '请让 #a 和 #b 显示出不同的问候结果。'),
      ]
    },
  },
  {
    id: 29,
    track: 'js',
    title: '创建待办事项',
    goal: '用 createElement 和 appendChild 把新待办加到列表里。',
    analogy: '像在白纸上新贴一张便利贴：先做出一张新纸条，写上字，再贴到清单最下面。',
    explanation: [
      'createElement 可以新建一个还不在页面上的标签。',
      'appendChild 把这个新标签挂到某个父元素里面。',
      '请点击添加按钮后，读取输入框，新建 li，再放进 #todoList。',
    ],
    vocab: [
      { term: 'createElement', meaning: '创建新元素' },
      { term: 'appendChild', meaning: '把子元素追加进去' },
      { term: 'todo', meaning: '待办事项' },
    ],
    starter: {
      html: '<input id="todoInput" placeholder="写一件待办">\n<button id="add">添加</button>\n<ul id="todoList"></ul>\n',
      css: 'input, button { margin: 4px 0; padding: 8px; }\n',
      js: '// 请实现添加待办\n',
    },
    editable: ['js'],
    hints: [
      '页面一开始列表是空的。每点一次添加，都要新做一条，而不是改掉原来写死的文字。',
      '新条目可以先创建 li，写上输入框的内容，再追加到待办列表里。',
    ],
    solution: {
      html: '<input id="todoInput" placeholder="写一件待办">\n<button id="add">添加</button>\n<ul id="todoList"></ul>\n',
      css: 'input, button { margin: 4px 0; padding: 8px; }\n',
      js: 'document.querySelector("#add").addEventListener("click", function () {\n  const text = document.querySelector("#todoInput").value;\n  const li = document.createElement("li");\n  li.textContent = text;\n  document.querySelector("#todoList").appendChild(li);\n});\n',
    },
    checks: async ({ doc, code }) => {
      const input = qs(doc, '#todoInput') as HTMLInputElement | null
      const btn = qs(doc, '#add') as HTMLButtonElement | null
      if (input) input.value = '背单词'
      btn?.click()
      await wait()
      const items = Array.from(doc.querySelectorAll('#todoList li'))
      const last = items[items.length - 1]
      return [
        item('create', '使用了 createElement', includesIgnoreCase(code.js, 'createElement'), '请用 createElement 新建元素。'),
        item('append', '使用了 appendChild', includesIgnoreCase(code.js, 'appendChild'), '请用 appendChild 把新元素加进列表。'),
        item('todo', '点击后列表出现新待办', items.length >= 1 && textOf(last ?? null).includes('背单词'), '点击添加后，列表里还没有出现刚输入的待办。'),
      ]
    },
  },
  {
    id: 30,
    track: 'js',
    title: '对象和本地保存',
    goal: '用对象保存数据，并用 localStorage 实现保存和读取。',
    analogy: '对象像一张登记表，格子有名字。localStorage 像教室抽屉：刷新页面后，抽屉里的纸条还在。',
    explanation: [
      '对象用花括号保存“名字: 值”。',
      'localStorage.setItem 把数据存进浏览器，getItem 再取出来。',
      '对象要先变成文字才能稳妥保存，常用 JSON.stringify；读回来再用 JSON.parse。',
      '请实现：输入昵称后能保存，再点击读取能把昵称显示出来。',
      '注意：请使用你自己的存储名字，不要动练习站自己的进度数据。',
    ],
    vocab: [
      { term: 'object / 对象', meaning: '用键值对保存的一组数据' },
      { term: 'localStorage', meaning: '浏览器本地存储' },
      { term: 'JSON.stringify', meaning: '把对象变成字符串' },
      { term: 'JSON.parse', meaning: '把字符串变回对象' },
    ],
    starter: {
      html: '<input id="nick" placeholder="昵称">\n<button id="save">保存</button>\n<button id="load">读取</button>\n<p id="show">还没有昵称</p>\n',
      css: 'input, button { margin: 4px; padding: 8px; }\n',
      js: '// 请用对象和 localStorage 实现保存、读取\n',
    },
    editable: ['js'],
    hints: [
      '保存时不要只存一个光秃秃的字，试着放进一张小登记表。读取时再从浏览器抽屉把这张表拿回来。',
      '存取分别用 localStorage 的写入和读取。对象和文字之间可以用 JSON 来回转换。',
    ],
    solution: {
      html: '<input id="nick" placeholder="昵称">\n<button id="save">保存</button>\n<button id="load">读取</button>\n<p id="show">还没有昵称</p>\n',
      css: 'input, button { margin: 4px; padding: 8px; }\n',
      js: 'document.querySelector("#save").addEventListener("click", function () {\n  const data = { nick: document.querySelector("#nick").value };\n  localStorage.setItem("fq-nick", JSON.stringify(data));\n  document.querySelector("#show").textContent = "已保存：" + data.nick;\n});\ndocument.querySelector("#load").addEventListener("click", function () {\n  const raw = localStorage.getItem("fq-nick");\n  if (raw) {\n    const data = JSON.parse(raw);\n    document.querySelector("#show").textContent = "读到：" + data.nick;\n    document.querySelector("#nick").value = data.nick;\n  }\n});\n',
    },
    checks: async ({ doc, win, code }) => {
      const input = qs(doc, '#nick') as HTMLInputElement | null
      const save = qs(doc, '#save') as HTMLButtonElement | null
      const load = qs(doc, '#load') as HTMLButtonElement | null
      if (input) input.value = '阿宁'
      save?.click()
      await wait()
      const stored = Object.keys(win.localStorage)
        .filter((key) => key !== 'frontend-quest-progress-v1')
        .map((key) => win.localStorage.getItem(key) ?? '')
        .join(' ')
      if (input) input.value = ''
      const show = qs(doc, '#show')
      if (show) show.textContent = '还没有昵称'
      load?.click()
      await wait()
      const shown = textOf(qs(doc, '#show'))
      return [
        item('obj', '代码里使用了对象', /\{[\s\S]*:/.test(code.js), '请用对象来组织要保存的数据。'),
        item('ls', '使用了 localStorage', includesIgnoreCase(code.js, 'localStorage'), '请使用 localStorage 保存和读取。'),
        item('json', '使用了 JSON 转换', /JSON\.(stringify|parse)/.test(code.js), '保存对象时，建议用 JSON.stringify / JSON.parse。'),
        item('saved', '保存后本地能找到昵称', stored.includes('阿宁'), '点击保存后，本地存储里还没有找到刚才的昵称。'),
        item('loaded', '读取后页面显示昵称', shown.includes('阿宁'), `读取后页面显示“${shown || '空'}”。`),
      ]
    },
  },
]
