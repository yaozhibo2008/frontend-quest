import { practice } from './levelKit'
import { item, qs, qsa, textOf, wait } from '../lib/checks'

const waitFetch = () => wait(180)

// Fetch 与接口实战：第 89–98 关。预览页内置了离线模拟接口。
export const fetchLevels = [
  practice({
    id: 89,
    track: 'fetch',
    title: '获取列表并渲染',
    goal: '用 fetch 请求 /api/fruits，把 JSON 列表渲染到页面。',
    analogy: 'fetch 像派人去仓库取货。取回来的是 JSON 清单，你再把清单抄到黑板上。',
    explanation: [
      '本关不访问外网，预览页里有内置模拟接口。',
      'GET /api/fruits 会返回水果数组。',
      '请请求后把名称渲染到 #list。',
    ],
    vocab: [
      { term: 'fetch', meaning: '发起网络请求' },
      { term: 'JSON', meaning: '一种常见的数据文本格式' },
      { term: 'GET', meaning: '获取数据' },
    ],
    html: '<ul id="list"></ul>\n',
    editable: ['js'],
    hints: [
      '先向指定地址要数据，等结果回来后再一项项显示。',
      '请求用 fetch，读 JSON 用 res.json()。',
    ],
    solutionJs:
      'fetch("/api/fruits").then(function (res) { return res.json(); }).then(function (list) {\n  const ul = document.querySelector("#list");\n  list.forEach(function (item) {\n    const li = document.createElement("li");\n    li.textContent = item.name;\n    ul.appendChild(li);\n  });\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      return [
        item('fetch', '使用了 fetch', /fetch\s*\(/.test(code.js), '请使用 fetch。'),
        item('list', '列表渲染出多条数据', qsa(doc, '#list li').length >= 3, '请把返回的列表渲染出来。'),
      ]
    },
  }),
  practice({
    id: 90,
    track: 'fetch',
    title: '查询参数筛选',
    goal: '通过查询参数筛选接口数据。',
    analogy: '像跟仓库说：我只要名字里带“苹”的货。问号后面的条件就是查询参数。',
    explanation: [
      '可以请求 /api/fruits?q=苹 。',
      '请带上查询参数，并只显示筛选后的结果。',
    ],
    vocab: [
      { term: 'query / 查询参数', meaning: '写在网址问号后面的条件' },
    ],
    html: '<ul id="list"></ul>\n',
    editable: ['js'],
    hints: [
      '这次不要把全部商品都拿来。在地址后面加上筛选条件。',
      '查询参数写在 ? 后面，例如 q=苹。',
    ],
    solutionJs:
      'fetch("/api/fruits?q=苹").then(function (res) { return res.json(); }).then(function (list) {\n  const ul = document.querySelector("#list");\n  list.forEach(function (item) {\n    const li = document.createElement("li");\n    li.textContent = item.name;\n    ul.appendChild(li);\n  });\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      const names = qsa(doc, '#list li').map((li) => textOf(li)).join(',')
      return [
        item('query', '请求里带了查询参数', /\?/.test(code.js), '请在地址里加上查询参数。'),
        item('filter', '页面只显示筛选结果', names.includes('苹果') && !names.includes('牛奶'), '请显示筛选后的结果。'),
      ]
    },
  }),
  practice({
    id: 91,
    track: 'fetch',
    title: '检查请求是否成功',
    goal: '用 res.ok 判断请求是否成功。',
    analogy: '快递单上有“已签收”或“失败”。res.ok 就是这张回执。',
    explanation: [
      'res.ok 为 true 表示状态码在 200 到 299。',
      '请请求成功接口，并根据 ok 显示成功提示。',
    ],
    vocab: [
      { term: 'res.ok', meaning: '请求是否成功' },
      { term: 'status', meaning: 'HTTP 状态码' },
    ],
    html: '<p id="out">等待请求</p>\n',
    editable: ['js'],
    hints: [
      '拿到回复后，先看它是不是成功，再决定显示什么。',
      '成功判断可以看 res.ok。',
    ],
    solutionJs:
      'fetch("/api/fruits").then(function (res) {\n  document.querySelector("#out").textContent = res.ok ? "请求成功" : "请求失败";\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      return [
        item('ok', '使用了 res.ok 或 status', /\.ok\b|\.status\b/.test(code.js), '请检查请求是否成功。'),
        item('show', '成功提示已显示', /成功/.test(textOf(qs(doc, '#out'))), '成功后请显示成功提示。'),
      ]
    },
  }),
  practice({
    id: 92,
    track: 'fetch',
    title: '处理 404',
    goal: '请求不存在的地址，并友好地显示找不到。',
    analogy: '像按错门牌：对方告诉你没这个房间，你要把这句话转达给用户。',
    explanation: [
      'GET /api/missing 会返回 404。',
      '请处理这种情况，不要假装成功。',
    ],
    vocab: [
      { term: '404', meaning: '找不到资源' },
    ],
    html: '<p id="out">等待请求</p>\n',
    editable: ['js'],
    hints: [
      '这次地址是故意写错的。你要识别失败，并给出人能看懂的提示。',
      '404 时 res.ok 为 false，status 为 404。',
    ],
    solutionJs:
      'fetch("/api/missing").then(function (res) {\n  document.querySelector("#out").textContent = res.status === 404 ? "没有找到数据" : "其他结果";\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      return [
        item('missing', '请求了会 404 的地址', /missing/.test(code.js), '请请求 /api/missing。'),
        item('show', '页面提示了找不到', /没有|找不到|404|失败/.test(textOf(qs(doc, '#out'))), '请显示 404 提示。'),
      ]
    },
  }),
  practice({
    id: 93,
    track: 'fetch',
    title: '处理 500',
    goal: '识别服务器错误，并显示失败状态。',
    analogy: '像仓库突然停电：不是你填错了，而是对方暂时没法干活。',
    explanation: [
      'GET /api/boom 会返回 500。',
      '请显示服务器出错的提示。',
    ],
    vocab: [
      { term: '500', meaning: '服务器内部错误' },
    ],
    html: '<p id="out">等待请求</p>\n',
    editable: ['js'],
    hints: [
      '这次失败来自服务器。页面要明确告诉用户：不是空白，而是出错了。',
      '可以检查 status 是否为 500，或 ok 是否为 false。',
    ],
    solutionJs:
      'fetch("/api/boom").then(function (res) {\n  document.querySelector("#out").textContent = res.status === 500 ? "服务器出错了" : "其他结果";\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      return [
        item('boom', '请求了会 500 的地址', /boom/.test(code.js), '请请求 /api/boom。'),
        item('show', '页面提示了服务器错误', /出错|失败|500|错误/.test(textOf(qs(doc, '#out'))), '请显示 500 提示。'),
      ]
    },
  }),
  practice({
    id: 94,
    track: 'fetch',
    title: '提交 JSON 数据',
    goal: '用 POST 发送 JSON，并带上正确的 headers 和 body。',
    analogy: 'POST 像把填好的表格交上去。headers 说明“我交的是 JSON”，body 才是表格内容。',
    explanation: [
      'POST /api/notes 会返回保存结果。',
      '请发送 JSON，并显示返回的标题或成功信息。',
    ],
    vocab: [
      { term: 'POST', meaning: '提交数据' },
      { term: 'headers', meaning: '请求头' },
      { term: 'body', meaning: '请求正文' },
    ],
    html: '<p id="out">等待提交</p>\n',
    editable: ['js'],
    hints: [
      '这次不是取数据，而是把一份内容交上去。要说明格式，也要带上正文。',
      'method 用 POST，headers 里写 Content-Type，body 用 JSON.stringify。',
    ],
    solutionJs:
      'fetch("/api/notes", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ title: "今日笔记" })\n}).then(function (res) { return res.json(); }).then(function (data) {\n  document.querySelector("#out").textContent = data.saved ? "已保存：" + data.title : "保存失败";\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      return [
        item('post', '使用了 POST', /POST/.test(code.js), '请使用 POST。'),
        item('json', '发送了 JSON', /JSON\.stringify/.test(code.js) && /Content-Type|application\/json/.test(code.js), '请设置 JSON 头并 stringify 正文。'),
        item('show', '提交结果已显示', textOf(qs(doc, '#out')) !== '等待提交', '请显示提交结果。'),
      ]
    },
  }),
  practice({
    id: 95,
    track: 'fetch',
    title: '加载、空白和错误状态',
    goal: '分别处理加载中、没有数据和请求失败三种界面状态。',
    analogy: '像商店开门：先挂“整理中”，有货就摆出来，没货就写“暂时没货”，出事就写“今日故障”。',
    explanation: [
      '请先显示加载中，成功后渲染列表。',
      '代码里也要考虑到失败时的提示。',
    ],
    vocab: [
      { term: 'empty / 空白', meaning: '没有数据' },
      { term: 'error / 错误', meaning: '请求失败' },
    ],
    html: '<p id="status">尚未开始</p>\n<ul id="list"></ul>\n',
    editable: ['js'],
    hints: [
      '请求开始、成功、失败是三种不同时刻，页面提示也应该跟着变。',
      '可以先把状态改成加载中，成功后再渲染，失败时改成错误提示。',
    ],
    solutionJs:
      'const status = document.querySelector("#status");\nstatus.textContent = "加载中";\nfetch("/api/fruits").then(function (res) {\n  if (!res.ok) throw new Error("失败");\n  return res.json();\n}).then(function (list) {\n  status.textContent = list.length ? "加载完成" : "没有数据";\n  const ul = document.querySelector("#list");\n  list.forEach(function (item) {\n    const li = document.createElement("li");\n    li.textContent = item.name;\n    ul.appendChild(li);\n  });\n}).catch(function () {\n  status.textContent = "加载失败";\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      return [
        item('states', '代码处理了失败情况', /catch|!res\.ok|status/.test(code.js), '请处理失败或状态变化。'),
        item('done', '成功后有列表或完成提示', qsa(doc, '#list li').length >= 1 || /完成|没有/.test(textOf(qs(doc, '#status'))), '成功后请更新界面。'),
      ]
    },
  }),
  practice({
    id: 96,
    track: 'fetch',
    title: '失败后重试',
    goal: '请求失败时提供重试按钮，再次发起请求。',
    analogy: '电话没打通，旁边放一个“再拨一次”。',
    explanation: [
      '可以先请求 /api/boom 看到失败，再点重试改请求成功地址。',
      '更简单的做法：失败后显示重试按钮，点击后重新请求 /api/fruits。',
      '请实现重试按钮，并在成功后显示结果。',
    ],
    vocab: [
      { term: 'retry / 重试', meaning: '再试一次' },
    ],
    html: '<p id="out">等待请求</p>\n<button id="retry">重试</button>\n',
    editable: ['js'],
    hints: [
      '失败不是终点。给用户一个再试一次的按钮，点击后重新请求。',
      '把请求包进函数，按钮点击时再调用一次。',
    ],
    solutionJs:
      'function load() {\n  document.querySelector("#out").textContent = "加载中";\n  fetch("/api/fruits").then(function (res) { return res.json(); }).then(function (list) {\n    document.querySelector("#out").textContent = "共 " + list.length + " 条";\n  });\n}\ndocument.querySelector("#retry").addEventListener("click", load);\nload();\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      ;(qs(doc, '#retry') as HTMLButtonElement | null)?.click()
      await waitFetch()
      return [
        item('retry', '有重试逻辑', /retry|重试/.test(code.js + (qs(doc, '#retry')?.textContent ?? '')), '请提供重试。'),
        item('show', '请求后显示了结果', textOf(qs(doc, '#out')) !== '等待请求', '请显示请求结果。'),
      ]
    },
  }),
  practice({
    id: 97,
    track: 'fetch',
    title: '按编号查看详情',
    goal: '根据 ID 请求单条详情。',
    analogy: '列表是货架全貌，详情是拿起其中一件看标签。',
    explanation: [
      'GET /api/goods/2 会返回 2 号商品。',
      '请请求详情并显示名称。',
    ],
    vocab: [
      { term: 'id', meaning: '编号' },
      { term: 'detail / 详情', meaning: '单条完整信息' },
    ],
    html: '<p id="out">等待详情</p>\n',
    editable: ['js'],
    hints: [
      '这次不要拉整张清单，只要某一个编号的那一件。',
      '详情地址里要带上编号。',
    ],
    solutionJs:
      'fetch("/api/goods/2").then(function (res) { return res.json(); }).then(function (item) {\n  document.querySelector("#out").textContent = item.name;\n});\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      return [
        item('id', '请求了带编号的详情地址', /\/api\/goods\/\d+/.test(code.js), '请请求 /api/goods/编号。'),
        item('show', '详情名称已显示', /香蕉|苹果|橙子|牛奶/.test(textOf(qs(doc, '#out'))), '请显示商品名称。'),
      ]
    },
  }),
  practice({
    id: 98,
    track: 'fetch',
    title: '分页和加载更多',
    goal: '按页请求数据，并支持加载更多。',
    analogy: '像看书一次只翻一页，点“下一页”再继续看后面的内容。',
    explanation: [
      '可以请求 /api/goods?page=1&size=2 。',
      '请先显示第一页，再通过按钮加载下一页并追加到列表。',
    ],
    vocab: [
      { term: 'pagination / 分页', meaning: '把数据分成多页' },
      { term: 'page', meaning: '页码' },
      { term: 'size', meaning: '每页条数' },
    ],
    html: '<ul id="list"></ul>\n<button id="more">加载更多</button>\n',
    editable: ['js'],
    hints: [
      '先只要第一页。用户还想看时，再请求下一页，并接到原来的列表后面。',
      '分页参数常用 page 和 size。',
    ],
    solutionJs:
      'let page = 1;\nfunction load() {\n  fetch("/api/goods?page=" + page + "&size=2").then(function (res) { return res.json(); }).then(function (data) {\n    const ul = document.querySelector("#list");\n    data.list.forEach(function (item) {\n      const li = document.createElement("li");\n      li.textContent = item.name;\n      ul.appendChild(li);\n    });\n  });\n}\ndocument.querySelector("#more").addEventListener("click", function () {\n  page = page + 1;\n  load();\n});\nload();\n',
    checks: async ({ doc, code }) => {
      await waitFetch()
      const first = qsa(doc, '#list li').length
      ;(qs(doc, '#more') as HTMLButtonElement | null)?.click()
      await waitFetch()
      return [
        item('page', '请求里使用了分页参数', /page=|size=/.test(code.js), '请使用 page 和 size。'),
        item('more', '加载更多后列表变长', qsa(doc, '#list li').length > first && first >= 1, '点击加载更多后应追加数据。'),
      ]
    },
  }),
]
