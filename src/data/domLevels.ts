import { practice } from './levelKit'
import { item, qs, qsa, textOf, wait } from '../lib/checks'

// DOM 与事件专项：第 64–78 关
export const domLevels = [
  practice({
    id: 64,
    track: 'dom',
    title: '事件委托',
    goal: '把点击监听绑在父元素上，处理里面动态出现的按钮。',
    analogy: '事件委托像班主任不给每个同学单独留电话，而是在教室门口统一接待：谁举手，就看是谁举的。',
    explanation: [
      '如果按钮以后还会增加，逐个绑定会很麻烦。',
      '可以把监听放在父元素上，再用 event.target 判断点到了谁。',
      '请点击列表里的按钮后，把被点到的文字显示到 #out。',
    ],
    vocab: [
      { term: 'delegation / 委托', meaning: '让父元素代为处理子元素事件' },
      { term: 'event.target', meaning: '真正被点到的那个元素' },
    ],
    html: '<ul id="menu"><li><button>苹果</button></li><li><button>香蕉</button></li></ul>\n<p id="out">还没点</p>\n',
    editable: ['js'],
    hints: [
      '不要给每个按钮各写一套监听。找一个共同的上级来接待所有点击。',
      '在父元素的点击事件里，通过 event.target 认出真正被点的按钮。',
    ],
    solutionJs:
      'document.querySelector("#menu").addEventListener("click", function (event) {\n  const target = event.target;\n  if (target.tagName === "BUTTON") {\n    document.querySelector("#out").textContent = target.textContent;\n  }\n});\n',
    checks: async ({ doc, code }) => {
      const btn = qs(doc, '#menu button') as HTMLButtonElement | null
      btn?.click()
      await wait()
      return [
        item('parent', '监听绑在父元素上', /#menu|querySelector\(["']#menu/.test(code.js) && /addEventListener/.test(code.js), '请把监听放在列表父元素上。'),
        item('target', '使用了 event.target', /event\.target|e\.target/.test(code.js), '请使用 event.target。'),
        item('show', '点击后显示了按钮文字', textOf(qs(doc, '#out')) !== '还没点', '点击按钮后应更新 #out。'),
      ]
    },
  }),
  practice({
    id: 65,
    track: 'dom',
    title: '键盘快捷键',
    goal: '监听 keydown，在按下某个键时做出反应。',
    analogy: '像游戏快捷键：按下某个键，角色就做一个动作。',
    explanation: [
      'keydown 在按键按下时触发。',
      'event.key 能告诉你按下的是哪个键。',
      '请在按下 Enter 时更新页面文字。',
    ],
    vocab: [
      { term: 'keydown', meaning: '按键按下事件' },
      { term: 'event.key', meaning: '按键名字，比如 Enter' },
    ],
    html: '<p id="out">等待按键</p>\n',
    editable: ['js'],
    hints: [
      '页面要能听见键盘。指定一个键，按下后改掉提示文字。',
      '监听 keydown，并判断 event.key 是不是 Enter。',
    ],
    solutionJs:
      'document.addEventListener("keydown", function (event) {\n  if (event.key === "Enter") {\n    document.querySelector("#out").textContent = "收到回车";\n  }\n});\n',
    checks: async ({ doc, code }) => {
      doc.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
      await wait()
      return [
        item('key', '监听了 keydown', /keydown/.test(code.js), '请监听 keydown。'),
        item('enter', '判断了按键', /event\.key|e\.key/.test(code.js), '请读取 event.key。'),
        item('show', '按下回车后文字变化', textOf(qs(doc, '#out')) !== '等待按键', '按下 Enter 后应更新页面。'),
      ]
    },
  }),
  practice({
    id: 66,
    track: 'dom',
    title: '表单提交拦截',
    goal: '监听 submit，并用 preventDefault 阻止页面刷新。',
    analogy: '表单一提交，浏览器默认会刷新。preventDefault 像喊停：先别刷新，让我自己处理。',
    explanation: [
      'form 的 submit 事件在提交时触发。',
      'preventDefault 可以阻止默认刷新。',
      '请提交后把输入内容显示出来，且页面不刷新。',
    ],
    vocab: [
      { term: 'submit', meaning: '提交' },
      { term: 'preventDefault', meaning: '阻止默认行为' },
    ],
    html: '<form id="form"><input id="name" value="小宁"><button type="submit">提交</button></form>\n<p id="out">等待提交</p>\n',
    editable: ['js'],
    hints: [
      '提交后页面如果刷新，后面的代码就来不及显示结果。先拦住默认动作。',
      '监听 form 的 submit，并调用 preventDefault。',
    ],
    solutionJs:
      'document.querySelector("#form").addEventListener("submit", function (event) {\n  event.preventDefault();\n  document.querySelector("#out").textContent = document.querySelector("#name").value;\n});\n',
    checks: async ({ doc, code }) => {
      const form = qs(doc, '#form') as HTMLFormElement | null
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
      await wait()
      return [
        item('submit', '监听了 submit', /submit/.test(code.js), '请监听 submit。'),
        item('prevent', '使用了 preventDefault', /preventDefault/.test(code.js), '请阻止默认刷新。'),
        item('show', '提交后显示了输入内容', textOf(qs(doc, '#out')).includes('小宁'), '请把输入内容显示出来。'),
      ]
    },
  }),
  practice({
    id: 67,
    track: 'dom',
    title: '输入时即时校验',
    goal: '监听 input 事件，边输入边提示是否合格。',
    analogy: '像填表时旁边立刻出现“太短了”或“可以了”，不用等全部填完。',
    explanation: [
      'input 事件在内容变化时触发。',
      '请在输入少于 2 个字时提示太短，否则提示通过。',
    ],
    vocab: [
      { term: 'input 事件', meaning: '输入内容变化时触发' },
      { term: 'validate / 校验', meaning: '检查是否合格' },
    ],
    html: '<input id="name"><p id="tip">等待输入</p>\n',
    editable: ['js'],
    hints: [
      '不要等按钮。用户每改一次输入，就立刻检查长度。',
      '监听 input，读取 value 的长度，再更新提示。',
    ],
    solutionJs:
      'document.querySelector("#name").addEventListener("input", function (event) {\n  const value = event.target.value;\n  document.querySelector("#tip").textContent = value.length < 2 ? "太短了" : "通过";\n});\n',
    checks: async ({ doc, code }) => {
      const input = qs(doc, '#name') as HTMLInputElement | null
      if (input) {
        input.value = '宁'
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      await wait()
      const shortTip = textOf(qs(doc, '#tip'))
      if (input) {
        input.value = '小宁'
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      await wait()
      return [
        item('input', '监听了 input 事件', /addEventListener\(\s*["']input["']/.test(code.js), '请监听 input。'),
        item('short', '太短时有提示', shortTip !== '等待输入', '输入太短时应更新提示。'),
        item('ok', '足够长时提示变化', textOf(qs(doc, '#tip')) !== shortTip, '输入变长后提示也应变化。'),
      ]
    },
  }),
  practice({
    id: 68,
    track: 'dom',
    title: '选项卡切换',
    goal: '点击不同标签，切换显示对应内容。',
    analogy: '像文件夹标签：点“语文”就看语文页，点“数学”就看数学页。',
    explanation: [
      '常见做法是给当前标签加 active，并切换内容显示。',
      '请做出至少两个可切换的标签。',
    ],
    vocab: [
      { term: 'tabs / 选项卡', meaning: '可切换的标签页' },
      { term: 'active', meaning: '当前选中' },
    ],
    html: '<div class="tabs"><button data-tab="a">语文</button><button data-tab="b">数学</button></div>\n<p class="panel" id="a">语文内容</p>\n<p class="panel" id="b" hidden>数学内容</p>\n',
    editable: ['js'],
    hints: [
      '同一时间只显示一块内容。点另一个标签时，把旧的藏起来，把新的露出来。',
      '可以用 hidden 属性，或切换 class。',
    ],
    solutionJs:
      'document.querySelector(".tabs").addEventListener("click", function (event) {\n  const btn = event.target.closest("button");\n  if (!btn) return;\n  document.querySelectorAll(".panel").forEach(function (panel) { panel.hidden = true; });\n  document.querySelector("#" + btn.dataset.tab).hidden = false;\n});\n',
    checks: async ({ doc }) => {
      const buttons = qsa(doc, '.tabs button') as HTMLButtonElement[]
      buttons[1]?.click()
      await wait()
      const b = qs(doc, '#b') as HTMLElement | null
      return [
        item('two', '至少有两个标签', buttons.length >= 2, '请准备两个标签。'),
        item('switch', '点击后能切换到第二块内容', Boolean(b) && b?.hidden === false, '点击第二个标签后应显示对应内容。'),
      ]
    },
  }),
  practice({
    id: 69,
    track: 'dom',
    title: '弹窗开关',
    goal: '点击按钮打开弹窗，再点击关闭。',
    analogy: '弹窗像突然递过来的一张纸条：需要时展开，看完再收起来。',
    explanation: [
      '可以用 hidden 或 class 控制弹窗显示。',
      '请实现打开和关闭。',
    ],
    vocab: [
      { term: 'modal / 弹窗', meaning: '浮在页面上的对话框' },
    ],
    html: '<button id="open">打开说明</button>\n<div id="modal" hidden><p>这是一段说明</p><button id="close">关闭</button></div>\n',
    editable: ['js'],
    hints: [
      '弹窗一开始应该是藏着的。一个按钮负责打开，另一个负责关上。',
      '显示和隐藏可以切换 hidden。',
    ],
    solutionJs:
      'const modal = document.querySelector("#modal");\ndocument.querySelector("#open").addEventListener("click", function () { modal.hidden = false; });\ndocument.querySelector("#close").addEventListener("click", function () { modal.hidden = true; });\n',
    checks: async ({ doc }) => {
      const modal = qs(doc, '#modal') as HTMLElement | null
      ;(qs(doc, '#open') as HTMLButtonElement | null)?.click()
      await wait()
      const opened = modal ? modal.hidden === false : false
      ;(qs(doc, '#close') as HTMLButtonElement | null)?.click()
      await wait()
      return [
        item('open', '点击后弹窗打开', opened, '请让打开按钮显示弹窗。'),
        item('close', '点击后弹窗关闭', Boolean(modal?.hidden), '请让关闭按钮藏起弹窗。'),
      ]
    },
  }),
  practice({
    id: 70,
    track: 'dom',
    title: '手风琴折叠',
    goal: '点击标题展开或收起对应内容。',
    analogy: '手风琴琴箱拉开能看到里面，再按一下又合上。',
    explanation: [
      '每个标题控制一块内容的显示。',
      '请至少做出一个可折叠区块。',
    ],
    vocab: [
      { term: 'accordion / 手风琴', meaning: '可展开收起的折叠面板' },
    ],
    html: '<button class="acc">什么是 HTML？</button>\n<p class="detail" hidden>HTML 用来描述网页结构。</p>\n',
    editable: ['js'],
    hints: [
      '内容先藏起来。点标题时，在显示和隐藏之间切换。',
      '可以用 hidden，或 classList.toggle。',
    ],
    solutionJs:
      'document.querySelector(".acc").addEventListener("click", function () {\n  const detail = document.querySelector(".detail");\n  detail.hidden = !detail.hidden;\n});\n',
    checks: async ({ doc }) => {
      const detail = qs(doc, '.detail') as HTMLElement | null
      ;(qs(doc, '.acc') as HTMLButtonElement | null)?.click()
      await wait()
      const opened = detail ? detail.hidden === false : false
      ;(qs(doc, '.acc') as HTMLButtonElement | null)?.click()
      await wait()
      return [
        item('open', '点击后内容展开', opened, '第一次点击应展开内容。'),
        item('close', '再点一次收起', Boolean(detail?.hidden), '第二次点击应收起内容。'),
      ]
    },
  }),
  practice({
    id: 71,
    track: 'dom',
    title: 'dataset 自定义数据',
    goal: '用 data-* 属性存放信息，再用 dataset 读取。',
    analogy: 'data-* 像贴在商品上的隐形标签，页面上看不见细节，脚本却能读出来。',
    explanation: [
      'HTML 里写 data-id="3"，JS 里用 dataset.id 读取。',
      '请点击按钮后读出它的 data 信息并显示。',
    ],
    vocab: [
      { term: 'data-*', meaning: '自定义数据属性' },
      { term: 'dataset', meaning: '读取 data-* 的接口' },
    ],
    html: '<button id="goods" data-id="3" data-name="橙子">查看商品</button>\n<p id="out">等待读取</p>\n',
    editable: ['js'],
    hints: [
      '按钮身上已经贴了隐形标签。点击后把标签内容读出来显示。',
      '读取方式是元素的 dataset。',
    ],
    solutionJs:
      'document.querySelector("#goods").addEventListener("click", function (event) {\n  const id = event.currentTarget.dataset.id;\n  const name = event.currentTarget.dataset.name;\n  document.querySelector("#out").textContent = id + "号" + name;\n});\n',
    checks: async ({ doc, code }) => {
      ;(qs(doc, '#goods') as HTMLButtonElement | null)?.click()
      await wait()
      return [
        item('dataset', '使用了 dataset', /dataset/.test(code.js), '请使用 dataset 读取。'),
        item('show', '读出的信息已显示', /3|橙子/.test(textOf(qs(doc, '#out'))), '请显示 data 里的信息。'),
      ]
    },
  }),
  practice({
    id: 72,
    track: 'dom',
    title: '动态筛选列表',
    goal: '根据输入内容即时筛选列表。',
    analogy: '像在通讯录里打字搜索：输入“苹”，只留下带苹果的那一行。',
    explanation: [
      '可以在 input 时读取关键字，再决定每项显示或隐藏。',
      '请实现列表筛选。',
    ],
    vocab: [
      { term: 'filter / 筛选', meaning: '按条件留下部分内容' },
    ],
    html: '<input id="q" placeholder="搜索水果">\n<ul id="list"><li>苹果</li><li>香蕉</li><li>橙子</li></ul>\n',
    editable: ['js'],
    hints: [
      '输入变化时，逐项检查文字里有没有关键字，没有的就先藏起来。',
      '可以用 hidden 或 style.display。',
    ],
    solutionJs:
      'document.querySelector("#q").addEventListener("input", function (event) {\n  const q = event.target.value;\n  document.querySelectorAll("#list li").forEach(function (li) {\n    li.hidden = q !== "" && li.textContent.indexOf(q) === -1;\n  });\n});\n',
    checks: async ({ doc }) => {
      const input = qs(doc, '#q') as HTMLInputElement | null
      if (input) {
        input.value = '苹'
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      await wait()
      const visible = qsa(doc, '#list li').filter((li) => !(li as HTMLElement).hidden && (li as HTMLElement).style.display !== 'none')
      return [
        item('one', '筛选后只留下匹配项', visible.length === 1 && textOf(visible[0]).includes('苹果'), '输入“苹”后应只显示苹果。'),
      ]
    },
  }),
  practice({
    id: 73,
    track: 'dom',
    title: '动态排序列表',
    goal: '点击按钮后按规则重新排列列表。',
    analogy: '像老师喊“按身高重新排队”，队伍顺序立刻改变。',
    explanation: [
      '可以把列表项取出来排序，再按新顺序放回去。',
      '请点击按钮后让数字从小到大排列。',
    ],
    vocab: [
      { term: 'sort', meaning: '排序' },
    ],
    html: '<button id="sort">从小到大</button>\n<ul id="list"><li>9</li><li>2</li><li>7</li></ul>\n',
    editable: ['js'],
    hints: [
      '先把现有列表项收集起来，排好序，再按新顺序放回列表。',
      '数字排序记得用数值比较。',
    ],
    solutionJs:
      'document.querySelector("#sort").addEventListener("click", function () {\n  const list = document.querySelector("#list");\n  const items = Array.from(list.querySelectorAll("li"));\n  items.sort(function (a, b) { return Number(a.textContent) - Number(b.textContent); });\n  items.forEach(function (li) { list.appendChild(li); });\n});\n',
    checks: async ({ doc }) => {
      ;(qs(doc, '#sort') as HTMLButtonElement | null)?.click()
      await wait()
      const texts = qsa(doc, '#list li').map((li) => textOf(li))
      return [item('order', '列表已按从小到大排列', texts.join(',') === '2,7,9', `当前顺序是 ${texts.join(',') || '空'}。`)]
    },
  }),
  practice({
    id: 74,
    track: 'dom',
    title: '回到顶部按钮',
    goal: '页面滚动后显示回到顶部按钮，点击后回到上方。',
    analogy: '像爬楼梯累了，旁边出现“回一楼”的按钮。',
    explanation: [
      '可以监听 scroll，或至少做出点击后回到顶部的按钮。',
      '请实现点击按钮后页面回到顶部。检查时会调用滚动相关逻辑。',
    ],
    vocab: [
      { term: 'scroll', meaning: '滚动' },
      { term: 'scrollTo', meaning: '滚动到指定位置' },
    ],
    html: '<button id="top">回到顶部</button>\n<div style="height: 800px">向下滚动看看</div>\n',
    editable: ['js'],
    hints: [
      '按钮的任务很明确：把页面重新带回最上方。',
      '回到顶部可以用 scrollTo，或把滚动位置设为 0。',
    ],
    solutionJs:
      'document.querySelector("#top").addEventListener("click", function () {\n  window.scrollTo(0, 0);\n});\n',
    checks: ({ code }) => [
      item('click', '按钮有点击处理', /addEventListener/.test(code.js), '请给按钮加上点击事件。'),
      item('scroll', '使用了回到顶部的滚动方法', /scrollTo|scrollTop|scroll\(/.test(code.js), '请让页面滚回顶部。'),
    ],
  }),
  practice({
    id: 75,
    track: 'dom',
    title: '评分小控件',
    goal: '点击星星或分数，更新当前评分。',
    analogy: '像给奶茶打分：点第 3 颗星，就表示 3 分。',
    explanation: [
      '每个评分按钮可以带上分数。',
      '请点击后把当前分数显示出来。',
    ],
    vocab: [
      { term: 'rating / 评分', meaning: '打分' },
    ],
    html: '<div id="stars"><button data-score="1">1分</button><button data-score="2">2分</button><button data-score="3">3分</button></div>\n<p id="out">当前：0 分</p>\n',
    editable: ['js'],
    hints: [
      '每个按钮都代表一个分数。点谁，就把当前分数改成谁。',
      '分数可以放在 data-score 里，再用 dataset 读取。',
    ],
    solutionJs:
      'document.querySelector("#stars").addEventListener("click", function (event) {\n  const btn = event.target.closest("button");\n  if (!btn) return;\n  document.querySelector("#out").textContent = "当前：" + btn.dataset.score + " 分";\n});\n',
    checks: async ({ doc }) => {
      const buttons = qsa(doc, '#stars button') as HTMLButtonElement[]
      buttons[2]?.click()
      await wait()
      return [item('score', '点击后显示对应分数', /3/.test(textOf(qs(doc, '#out'))), '点击 3 分后应显示 3。')]
    },
  }),
  practice({
    id: 76,
    track: 'dom',
    title: '全选和取消全选',
    goal: '用一个总开关控制一组复选框。',
    analogy: '像老师说“全部交作业”：总开关一开，下面每项都勾上。',
    explanation: [
      '读取 checkbox 的 checked。',
      '请让 #all 控制其他复选框。',
    ],
    vocab: [
      { term: 'checkbox', meaning: '复选框' },
      { term: 'checked', meaning: '是否勾选' },
    ],
    html: '<label><input id="all" type="checkbox"> 全选</label>\n<label><input class="one" type="checkbox"> 语文</label>\n<label><input class="one" type="checkbox"> 数学</label>\n',
    editable: ['js'],
    hints: [
      '总开关变化时，把下面每一项都改成同样的勾选状态。',
      '勾选状态在 checked 属性里。',
    ],
    solutionJs:
      'document.querySelector("#all").addEventListener("change", function (event) {\n  document.querySelectorAll(".one").forEach(function (box) {\n    box.checked = event.target.checked;\n  });\n});\n',
    checks: async ({ doc }) => {
      const all = qs(doc, '#all') as HTMLInputElement | null
      if (all) {
        all.checked = true
        all.dispatchEvent(new Event('change', { bubbles: true }))
      }
      await wait()
      const ones = qsa(doc, '.one') as HTMLInputElement[]
      return [item('all', '全选后其他项都被勾上', ones.length >= 2 && ones.every((box) => box.checked), '请让全选控制其他复选框。')]
    },
  }),
  practice({
    id: 77,
    track: 'dom',
    title: '输入完成前禁用按钮',
    goal: '输入框为空时禁用提交按钮，有内容后再启用。',
    analogy: '像窗口规定：表格没填完，不让你按确认。',
    explanation: [
      '按钮的 disabled 为 true 时不能点。',
      '请根据输入内容切换按钮是否可用。',
    ],
    vocab: [
      { term: 'disabled', meaning: '禁用' },
    ],
    html: '<input id="name"><button id="ok" disabled>提交</button>\n',
    editable: ['js'],
    hints: [
      '先看输入框有没有字。没字就继续禁用，有字才放开按钮。',
      '按钮是否可点由 disabled 决定。',
    ],
    solutionJs:
      'const input = document.querySelector("#name");\nconst btn = document.querySelector("#ok");\ninput.addEventListener("input", function () {\n  btn.disabled = input.value.trim() === "";\n});\n',
    checks: async ({ doc }) => {
      const input = qs(doc, '#name') as HTMLInputElement | null
      const btn = qs(doc, '#ok') as HTMLButtonElement | null
      if (input) {
        input.value = '小宁'
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      await wait()
      return [item('enable', '有内容后按钮可用', Boolean(btn) && btn?.disabled === false, '输入内容后应启用按钮。')]
    },
  }),
  practice({
    id: 78,
    track: 'dom',
    title: '复制文字按钮',
    goal: '点击按钮后把一段文字标记为已复制，或真正写入剪贴板。',
    analogy: '像复印一份资料：点一下，告诉对方“已经复制好了”。',
    explanation: [
      '可以使用 navigator.clipboard，也可以先完成“点击后更新状态”。',
      '请点击按钮后更新提示文字。',
    ],
    vocab: [
      { term: 'clipboard / 剪贴板', meaning: '临时存放复制内容的地方' },
    ],
    html: '<p id="text">前端闯关</p>\n<button id="copy">复制</button>\n<p id="out">还没复制</p>\n',
    editable: ['js'],
    hints: [
      '点击后至少要让用户知道：复制动作已经发生。',
      '可以读取 #text 的文字，再更新 #out。',
    ],
    solutionJs:
      'document.querySelector("#copy").addEventListener("click", function () {\n  const text = document.querySelector("#text").textContent;\n  document.querySelector("#out").textContent = "已复制：" + text;\n});\n',
    checks: async ({ doc }) => {
      ;(qs(doc, '#copy') as HTMLButtonElement | null)?.click()
      await wait()
      return [item('copied', '点击后提示已更新', textOf(qs(doc, '#out')) !== '还没复制', '请在点击后更新提示。')]
    },
  }),
]
