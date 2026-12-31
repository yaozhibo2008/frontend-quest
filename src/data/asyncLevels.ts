import { practice } from './levelKit'
import { item, qs, textOf, wait } from '../lib/checks'

// 异步编程专项：第 79–88 关
export const asyncLevels = [
  practice({
    id: 79,
    track: 'async',
    title: '延时提示',
    goal: '用 setTimeout 在一小段时间后再显示通知。',
    analogy: '像微波炉叮一声：不是立刻好，而是等几秒后才提醒你。',
    explanation: [
      'setTimeout(函数, 毫秒) 会在等待后执行一次。',
      '请在短暂延时后把 #out 改成完成提示。',
    ],
    vocab: [
      { term: 'setTimeout', meaning: '延时执行一次' },
      { term: 'ms / 毫秒', meaning: '千分之一秒' },
    ],
    html: '<p id="out">等待通知</p>\n',
    editable: ['js'],
    hints: [
      '不要立刻改文字。先等一小会儿，再把通知显示出来。',
      '延时一次用 setTimeout。',
    ],
    solutionJs:
      'setTimeout(function () {\n  document.querySelector("#out").textContent = "时间到，开始练习";\n}, 80);\n',
    checks: async ({ doc, code }) => {
      await wait(160)
      return [
        item('timeout', '使用了 setTimeout', /setTimeout/.test(code.js), '请使用 setTimeout。'),
        item('show', '延时后文字已更新', textOf(qs(doc, '#out')) !== '等待通知', '请在延时后更新提示。'),
      ]
    },
  }),
  practice({
    id: 80,
    track: 'async',
    title: '倒计时',
    goal: '用 setInterval 做倒计时，并在结束后 clearInterval。',
    analogy: '像考试铃：每隔一秒报一次剩余时间，到 0 就停，不能一直响下去。',
    explanation: [
      'setInterval 会反复执行。',
      '不用时一定要 clearInterval，否则会一直跑。',
      '请从 3 倒数到 0，并在结束时停下。',
    ],
    vocab: [
      { term: 'setInterval', meaning: '每隔一段时间执行一次' },
      { term: 'clearInterval', meaning: '停止重复执行' },
    ],
    html: '<p id="out">3</p>\n',
    editable: ['js'],
    hints: [
      '数字要自己往下减。减到终点时必须把定时器关掉。',
      '重复执行用 setInterval，停止用 clearInterval。',
    ],
    solutionJs:
      'let n = 3;\nconst timer = setInterval(function () {\n  n = n - 1;\n  document.querySelector("#out").textContent = String(n);\n  if (n <= 0) clearInterval(timer);\n}, 60);\n',
    checks: async ({ doc, code }) => {
      await wait(280)
      return [
        item('interval', '使用了 setInterval', /setInterval/.test(code.js), '请使用 setInterval。'),
        item('clear', '使用了 clearInterval', /clearInterval/.test(code.js), '结束后请 clearInterval。'),
        item('zero', '倒计时到达终点', textOf(qs(doc, '#out')) === '0', '请让倒计时最终显示 0。'),
      ]
    },
  }),
  practice({
    id: 81,
    track: 'async',
    title: '回调函数模式',
    goal: '把“做完之后要干什么”作为函数传进去。',
    analogy: '像点外卖：你先下单，并留下“送到后打电话”这个后续动作。这个后续动作就是回调。',
    explanation: [
      '回调就是把函数当作参数传给另一个函数。',
      '请写一个会在完成后调用回调的函数，并把结果显示出来。',
    ],
    vocab: [
      { term: 'callback / 回调', meaning: '稍后被调用的函数' },
    ],
    html: '<p id="out">等待回调</p>\n',
    editable: ['js'],
    hints: [
      '先写一个负责做事的函数，再把“做完后显示结果”这件事交给它。',
      '回调本质上就是一个函数参数。',
    ],
    solutionJs:
      'function loadName(done) {\n  done("小宁");\n}\nloadName(function (name) {\n  document.querySelector("#out").textContent = "你好，" + name;\n});\n',
    checks: ({ doc, code }) => [
      item('fn', '把函数当作参数传递', /function\s*\(/.test(code.js) && /\(.*function|\(.*=>/.test(code.js.replace(/\s+/g, '')), '请使用回调函数。'),
      item('show', '回调完成后更新了页面', textOf(qs(doc, '#out')) !== '等待回调', '请在回调里更新页面。'),
    ],
  }),
  practice({
    id: 82,
    track: 'async',
    title: 'Promise 的 then 和 catch',
    goal: '创建 Promise，并用 then 处理成功、catch 处理失败。',
    analogy: 'Promise 像一张取餐号：成功了去 then 窗口，失败了去 catch 窗口。',
    explanation: [
      'new Promise 里可以 resolve 或 reject。',
      'then 处理成功，catch 处理失败。',
      '请做出一次成功流程，并把结果显示出来。',
    ],
    vocab: [
      { term: 'Promise', meaning: '承诺，表示将来才会完成的结果' },
      { term: 'then', meaning: '成功之后做什么' },
      { term: 'catch', meaning: '失败之后做什么' },
    ],
    html: '<p id="out">等待 Promise</p>\n',
    editable: ['js'],
    hints: [
      '先做出一个“将来会给出结果”的对象，再分别安排成功和失败时要做的事。',
      '成功走 then，失败走 catch。',
    ],
    solutionJs:
      'const task = new Promise(function (resolve) {\n  resolve("取餐成功");\n});\ntask.then(function (text) {\n  document.querySelector("#out").textContent = text;\n}).catch(function () {\n  document.querySelector("#out").textContent = "失败了";\n});\n',
    checks: async ({ doc, code }) => {
      await wait(80)
      return [
        item('promise', '创建了 Promise', /new\s+Promise/.test(code.js), '请创建 Promise。'),
        item('then', '使用了 then', /\.then\s*\(/.test(code.js), '请使用 then。'),
        item('catch', '使用了 catch', /\.catch\s*\(/.test(code.js), '请使用 catch。'),
        item('show', '页面显示了结果', textOf(qs(doc, '#out')) !== '等待 Promise', '请显示结果。'),
      ]
    },
  }),
  practice({
    id: 83,
    track: 'async',
    title: 'async 和 await',
    goal: '用 async/await 按顺序等待异步结果。',
    analogy: 'await 像排队时说“我等这杯做好再走”，代码看起来仍是从上到下。',
    explanation: [
      'async 函数会返回 Promise。',
      'await 会等待一个 Promise 完成。',
      '请用 async/await 取出结果并显示。',
    ],
    vocab: [
      { term: 'async', meaning: '声明异步函数' },
      { term: 'await', meaning: '等待异步结果' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '先准备一个会晚一点给出结果的任务，再在异步函数里等它完成。',
      '等待关键字是 await，函数前面要有 async。',
    ],
    solutionJs:
      'function later() {\n  return Promise.resolve("资料已取回");\n}\nasync function run() {\n  const text = await later();\n  document.querySelector("#out").textContent = text;\n}\nrun();\n',
    checks: async ({ doc, code }) => {
      await wait(80)
      return [
        item('async', '使用了 async', /\basync\b/.test(code.js), '请使用 async。'),
        item('await', '使用了 await', /\bawait\b/.test(code.js), '请使用 await。'),
        item('show', '结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
      ]
    },
  }),
  practice({
    id: 84,
    track: 'async',
    title: '异步错误处理',
    goal: '用 try/catch 接住 await 过程中的失败。',
    analogy: '像取快递发现柜子是空的：不要假装成功，而是走到异常处理那一步，告诉用户失败原因。',
    explanation: [
      'await 失败时会抛出错误。',
      '请用 try/catch 捕获，并显示失败提示。',
    ],
    vocab: [
      { term: 'try', meaning: '尝试执行' },
      { term: 'catch', meaning: '抓住错误' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '这次任务会失败。不要让错误悄悄溜走，要把它接住并显示出来。',
      '异步函数里用 try/catch 包住 await。',
    ],
    solutionJs:
      'async function run() {\n  try {\n    await Promise.reject(new Error("网络断开"));\n  } catch (err) {\n    document.querySelector("#out").textContent = "失败：" + err.message;\n  }\n}\nrun();\n',
    checks: async ({ doc, code }) => {
      await wait(80)
      return [
        item('try', '使用了 try/catch', /\btry\b/.test(code.js) && /\bcatch\b/.test(code.js), '请使用 try/catch。'),
        item('show', '失败提示已显示', /失败|错误|断开/.test(textOf(qs(doc, '#out'))), '请把失败信息显示出来。'),
      ]
    },
  }),
  practice({
    id: 85,
    track: 'async',
    title: 'Promise.all 并行任务',
    goal: '用 Promise.all 同时等待多个任务完成。',
    analogy: '像同时煮面和煎蛋：两件事一起做，都好了再端上桌。',
    explanation: [
      'Promise.all 会等全部成功后给出结果数组。',
      '请并行完成至少两个任务，并显示结果。',
    ],
    vocab: [
      { term: 'Promise.all', meaning: '等待一组 Promise 全部完成' },
      { term: 'parallel / 并行', meaning: '同时进行' },
    ],
    html: '<p id="out">等待全部完成</p>\n',
    editable: ['js'],
    hints: [
      '不要一个做完再做下一个。让几个任务同时出发，全部结束后再显示。',
      '一起等待用 Promise.all。',
    ],
    solutionJs:
      'Promise.all([Promise.resolve("面好了"), Promise.resolve("蛋好了")]).then(function (list) {\n  document.querySelector("#out").textContent = list.join("，");\n});\n',
    checks: async ({ doc, code }) => {
      await wait(80)
      return [
        item('all', '使用了 Promise.all', /Promise\.all/.test(code.js), '请使用 Promise.all。'),
        item('show', '全部完成后显示了结果', textOf(qs(doc, '#out')) !== '等待全部完成', '请显示结果。'),
      ]
    },
  }),
  practice({
    id: 86,
    track: 'async',
    title: '加载中状态',
    goal: '在等待期间显示加载中，完成后再换成结果。',
    analogy: '像网页打开时先转圈，资料到了再把真正内容换上来。',
    explanation: [
      '先把状态设为加载中，异步完成后再改成结果。',
      '请实现这个过程。',
    ],
    vocab: [
      { term: 'loading / 加载中', meaning: '正在等待结果' },
      { term: 'spinner', meaning: '加载动画或提示' },
    ],
    html: '<p id="out">尚未开始</p>\n',
    editable: ['js'],
    hints: [
      '用户等待时不能一直看到空白。先告诉他正在加载，完成后再换内容。',
      '可以先改文字，再用 setTimeout 或 Promise 在稍后换成结果。',
    ],
    solutionJs:
      'const out = document.querySelector("#out");\nout.textContent = "加载中...";\nsetTimeout(function () {\n  out.textContent = "加载完成";\n}, 80);\n',
    checks: async ({ doc, code }) => {
      await wait(180)
      return [
        item('async', '使用了延时或 Promise', /setTimeout|Promise|async/.test(code.js), '请做出等待过程。'),
        item('done', '最终显示完成结果', /完成|成功/.test(textOf(qs(doc, '#out'))), '完成后请显示结果，不要停在加载中。'),
      ]
    },
  }),
  practice({
    id: 87,
    track: 'async',
    title: '防抖搜索',
    goal: '用防抖避免每敲一个字都立刻执行搜索。',
    analogy: '像等人把话说完再回答：对方还在打字时先别急着搜，停顿一下再执行。',
    explanation: [
      '防抖常用 setTimeout 和 clearTimeout。',
      '请在输入停止一小会儿后再更新结果。',
    ],
    vocab: [
      { term: 'debounce / 防抖', meaning: '等动作停下来再执行' },
      { term: 'clearTimeout', meaning: '取消尚未执行的延时任务' },
    ],
    html: '<input id="q"><p id="out">等待搜索</p>\n',
    editable: ['js'],
    hints: [
      '每次输入都重新计时。只有停下来之后，才真正更新搜索结果。',
      '新的输入到来时，先 clearTimeout 掉上一次的等待。',
    ],
    solutionJs:
      'let timer = 0;\ndocument.querySelector("#q").addEventListener("input", function (event) {\n  clearTimeout(timer);\n  const value = event.target.value;\n  timer = setTimeout(function () {\n    document.querySelector("#out").textContent = "搜索：" + value;\n  }, 80);\n});\n',
    checks: async ({ doc, code }) => {
      const input = qs(doc, '#q') as HTMLInputElement | null
      if (input) {
        input.value = '苹果'
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      await wait(180)
      return [
        item('debounce', '使用了延时和取消延时', /setTimeout/.test(code.js) && /clearTimeout/.test(code.js), '请用 setTimeout 和 clearTimeout 做防抖。'),
        item('show', '停顿后显示了搜索结果', textOf(qs(doc, '#out')).includes('苹果'), '停顿后应显示搜索结果。'),
      ]
    },
  }),
  practice({
    id: 88,
    track: 'async',
    title: 'finally 收尾',
    goal: '无论成功失败，都用 finally 做收尾。',
    analogy: '像不管考试结果如何，最后都要把笔收起来。finally 就是这件收尾工作。',
    explanation: [
      'finally 在 then/catch 之后都会执行。',
      '请在异步结束后用 finally 更新状态文字。',
    ],
    vocab: [
      { term: 'finally', meaning: '无论成败都会执行的收尾' },
    ],
    html: '<p id="out">进行中</p>\n',
    editable: ['js'],
    hints: [
      '成功或失败之后，还有一件必须做的收尾，比如把“进行中”改掉。',
      '收尾可以写在 finally 里。',
    ],
    solutionJs:
      'Promise.resolve("好了").then(function () {\n  document.querySelector("#out").textContent = "成功";\n}).finally(function () {\n  document.querySelector("#out").dataset.done = "yes";\n  if (document.querySelector("#out").textContent === "进行中") {\n    document.querySelector("#out").textContent = "已结束";\n  }\n});\n',
    checks: async ({ doc, code }) => {
      await wait(80)
      return [
        item('finally', '使用了 finally', /\.finally\s*\(/.test(code.js), '请使用 finally。'),
        item('show', '结束后状态不再是进行中', textOf(qs(doc, '#out')) !== '进行中', '请在结束后更新状态。'),
      ]
    },
  }),
]
