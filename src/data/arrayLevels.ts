import { practice } from './levelKit'
import { item, qs, qsa, textOf } from '../lib/checks'

// JS 数组与对象专项：第 49–63 关
export const arrayLevels = [
  practice({
    id: 49,
    track: 'array',
    title: '数组添加和删除',
    goal: '用 push 往数组末尾添加，用 pop 删除最后一项。',
    analogy: '数组像一摞盘子：push 是再放一只上去，pop 是拿走最上面那只。',
    explanation: [
      'push 会改变原数组，并返回新长度。',
      'pop 会删掉最后一项，并返回被删掉的值。',
      '请先准备一个数组，push 一项后再 pop，并把最终内容显示到 #out。',
    ],
    vocab: [
      { term: 'push', meaning: '从末尾添加' },
      { term: 'pop', meaning: '从末尾删除' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '先准备一摞数据，做一次添加，再做一次删除，最后把剩下的内容显示出来。',
      '添加用 push，删除末尾用 pop。显示时可以把数组变成文字。',
    ],
    solutionJs:
      'const list = ["苹果", "香蕉"];\nlist.push("橙子");\nlist.pop();\nconsole.log(list);\ndocument.querySelector("#out").textContent = list.join("、");\n',
    checks: ({ doc, code }) => [
      item('push', '使用了 push', /\.push\s*\(/.test(code.js), '请使用 push。'),
      item('pop', '使用了 pop', /\.pop\s*\(/.test(code.js), '请使用 pop。'),
      item('show', '页面显示了结果', textOf(qs(doc, '#out')) !== '等待结果' && textOf(qs(doc, '#out')).length > 0, '请把结果显示到 #out。'),
    ],
  }),
  practice({
    id: 50,
    track: 'array',
    title: '切片 slice',
    goal: '用 slice 取出数组的一部分，且不改原数组。',
    analogy: 'slice 像切蛋糕：切下一块放到新盘子里，原来的蛋糕还在。',
    explanation: [
      'slice(start, end) 取出从 start 到 end 之前的部分。',
      '请从数组里切出中间一段，显示到页面，并确认用了 slice。',
    ],
    vocab: [
      { term: 'slice', meaning: '切片，取出一部分' },
      { term: 'index / 下标', meaning: '数组位置，从 0 开始' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '不要直接改原数组。另外准备一份“切下来的片段”再显示。',
      '切片方法叫 slice，注意结束位置不包含在结果里。',
    ],
    solutionJs:
      'const nums = [10, 20, 30, 40];\nconst part = nums.slice(1, 3);\nconsole.log(part);\ndocument.querySelector("#out").textContent = part.join(",");\n',
    checks: ({ doc, code }) => [
      item('slice', '使用了 slice', /\.slice\s*\(/.test(code.js), '请使用 slice。'),
      item('show', '页面显示了切片结果', textOf(qs(doc, '#out')) !== '等待结果', '请把切片结果显示到 #out。'),
    ],
  }),
  practice({
    id: 51,
    track: 'array',
    title: 'map 映射新数组',
    goal: '用 map 把每个数据变成新样子，并渲染到列表。',
    analogy: 'map 像给每个同学发同一张新贴纸：人数不变，但每个人都换了新标签。',
    explanation: [
      'map 会返回一个新数组。',
      '请把价格数组变成“¥价格”这样的文字，并显示到 #list。',
    ],
    vocab: [
      { term: 'map', meaning: '映射，一对一变成新数组' },
      { term: 'callback / 回调', meaning: '交给 map 的处理函数' },
    ],
    html: '<ul id="list"></ul>\n',
    editable: ['js'],
    hints: [
      '原数组里是数字。你要得到一组新文字，再一项一项放到列表里。',
      '一对一变换用 map。渲染列表时可以循环新数组。',
    ],
    solutionJs:
      'const prices = [3, 5, 8];\nconst labels = prices.map(function (n) { return "¥" + n; });\nconst list = document.querySelector("#list");\nlabels.forEach(function (text) {\n  const li = document.createElement("li");\n  li.textContent = text;\n  list.appendChild(li);\n});\n',
    checks: ({ doc, code }) => [
      item('map', '使用了 map', /\.map\s*\(/.test(code.js), '请使用 map。'),
      item('li', '列表至少有 3 项', qsa(doc, '#list li').length >= 3, '请把结果渲染到 #list。'),
    ],
  }),
  practice({
    id: 52,
    track: 'array',
    title: 'filter 筛选',
    goal: '用 filter 留下符合条件的数据。',
    analogy: 'filter 像筛子：合格的留下，不合格的漏下去。',
    explanation: [
      'filter 返回新数组，只包含判断为真的项。',
      '请筛出及格分数，并显示到 #list。',
    ],
    vocab: [
      { term: 'filter', meaning: '筛选' },
      { term: 'condition / 条件', meaning: '判断是否留下' },
    ],
    html: '<ul id="list"></ul>\n',
    editable: ['js'],
    hints: [
      '先准备一组成绩，再只留下达到及格线的那些。',
      '筛选方法叫 filter，条件里常用 >=。',
    ],
    solutionJs:
      'const scores = [55, 72, 90, 40];\nconst passed = scores.filter(function (n) { return n >= 60; });\nconst list = document.querySelector("#list");\npassed.forEach(function (n) {\n  const li = document.createElement("li");\n  li.textContent = String(n);\n  list.appendChild(li);\n});\n',
    checks: ({ doc, code }) => [
      item('filter', '使用了 filter', /\.filter\s*\(/.test(code.js), '请使用 filter。'),
      item('li', '筛出的结果已显示', qsa(doc, '#list li').length >= 2, '请把筛选结果渲染出来。'),
    ],
  }),
  practice({
    id: 53,
    track: 'array',
    title: 'find 查找一项',
    goal: '用 find 找到第一个符合条件的数据。',
    analogy: 'find 像在名单上找第一个叫某个名字的人，找到就停。',
    explanation: [
      'find 返回找到的那一项，找不到则是 undefined。',
      '请找出价格大于 5 的第一件商品，并显示名称。',
    ],
    vocab: [
      { term: 'find', meaning: '查找第一个符合条件的项' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '你要的不是全部结果，而是第一个满足条件的那一项。',
      '查找单项用 find。找到后把它的名字显示出来。',
    ],
    solutionJs:
      'const goods = [{ name: "笔", price: 2 }, { name: "本子", price: 6 }, { name: "书包", price: 40 }];\nconst hit = goods.find(function (item) { return item.price > 5; });\ndocument.querySelector("#out").textContent = hit ? hit.name : "没有";\n',
    checks: ({ doc, code }) => [
      item('find', '使用了 find', /\.find\s*\(/.test(code.js), '请使用 find。'),
      item('show', '页面显示了找到的结果', textOf(qs(doc, '#out')) !== '等待结果', '请把结果显示到 #out。'),
    ],
  }),
  practice({
    id: 54,
    track: 'array',
    title: 'some 和 every',
    goal: '用 some 判断是否至少一项满足，用 every 判断是否全部满足。',
    analogy: 'some 像问“有没有人及格”；every 像问“是不是全班都及格”。',
    explanation: [
      'some 只要有一个真就返回 true。',
      'every 必须全部为真才返回 true。',
      '请把两个判断结果都显示到页面。',
    ],
    vocab: [
      { term: 'some', meaning: '是否存在满足条件的项' },
      { term: 'every', meaning: '是否每一项都满足' },
    ],
    html: '<p id="someOut">some?</p>\n<p id="everyOut">every?</p>\n',
    editable: ['js'],
    hints: [
      '准备一组成绩后，分别回答两个问题：有没有人及格，以及是不是全部及格。',
      '这两个问题分别对应 some 和 every。',
    ],
    solutionJs:
      'const scores = [55, 72, 90];\ndocument.querySelector("#someOut").textContent = scores.some(function (n) { return n >= 60; }) ? "有人及格" : "没人及格";\ndocument.querySelector("#everyOut").textContent = scores.every(function (n) { return n >= 60; }) ? "全部及格" : "不是全部及格";\n',
    checks: ({ doc, code }) => [
      item('some', '使用了 some', /\.some\s*\(/.test(code.js), '请使用 some。'),
      item('every', '使用了 every', /\.every\s*\(/.test(code.js), '请使用 every。'),
      item('show', '两个结果都已更新', textOf(qs(doc, '#someOut')) !== 'some?' && textOf(qs(doc, '#everyOut')) !== 'every?', '请更新两个段落。'),
    ],
  }),
  practice({
    id: 55,
    track: 'array',
    title: 'reduce 求和',
    goal: '用 reduce 把一组数字加成总和。',
    analogy: 'reduce 像滚雪球：从 0 开始，每遇到一个数就加进去，最后得到整团雪。',
    explanation: [
      'reduce 需要一个累计函数和初始值。',
      '请算出价格总和并显示。',
    ],
    vocab: [
      { term: 'reduce', meaning: '把数组收成一个结果' },
      { term: 'accumulator / 累计值', meaning: '一路累加保存的结果' },
    ],
    html: '<p id="out">等待总和</p>\n',
    editable: ['js'],
    hints: [
      '不要手写一长串加法。让程序从 0 开始，把每个价格累进去。',
      '收成一个结果的方法叫 reduce，记得给初始值。',
    ],
    solutionJs:
      'const prices = [3, 5, 8];\nconst total = prices.reduce(function (sum, n) { return sum + n; }, 0);\ndocument.querySelector("#out").textContent = "总和：" + total;\n',
    checks: ({ doc, code }) => [
      item('reduce', '使用了 reduce', /\.reduce\s*\(/.test(code.js), '请使用 reduce。'),
      item('show', '页面显示了总和', /\d+/.test(textOf(qs(doc, '#out'))) && textOf(qs(doc, '#out')) !== '等待总和', '请把总和显示出来。'),
    ],
  }),
  practice({
    id: 56,
    track: 'array',
    title: 'reduce 做统计',
    goal: '用 reduce 统计数量或分类信息。',
    analogy: '像老师收作业：一边走一边在小本子上计数，最后得到统计结果。',
    explanation: [
      'reduce 不只会求和，也能统计出现次数。',
      '请统计数组长度或某类数据个数，并显示结果。',
    ],
    vocab: [
      { term: 'stats / 统计', meaning: '汇总信息' },
    ],
    html: '<p id="out">等待统计</p>\n',
    editable: ['js'],
    hints: [
      '这次累计的不一定是总和，也可以是“数到了几个”。',
      '继续用 reduce，但累计函数里改成计数。',
    ],
    solutionJs:
      'const tags = ["水果", "饮品", "水果"];\nconst count = tags.reduce(function (n, tag) { return tag === "水果" ? n + 1 : n; }, 0);\ndocument.querySelector("#out").textContent = "水果数量：" + count;\n',
    checks: ({ doc, code }) => [
      item('reduce', '使用了 reduce', /\.reduce\s*\(/.test(code.js), '请使用 reduce。'),
      item('show', '统计结果已显示', textOf(qs(doc, '#out')) !== '等待统计', '请显示统计结果。'),
    ],
  }),
  practice({
    id: 57,
    track: 'array',
    title: 'sort 排序',
    goal: '用 sort 给数字或文字排序。',
    analogy: 'sort 像按身高排队。数字排序时要告诉它比较规则，不然它可能按字典顺序排。',
    explanation: [
      '数字升序常写 sort(function (a, b) { return a - b; })。',
      '请排序后显示到页面。',
    ],
    vocab: [
      { term: 'sort', meaning: '排序' },
      { term: 'compare / 比较函数', meaning: '告诉 sort 谁排前面' },
    ],
    html: '<p id="out">等待排序</p>\n',
    editable: ['js'],
    hints: [
      '先准备一组乱序数字，再按从小到大排好后显示。',
      '排序用 sort。数字比较时用两个数相减更稳妥。',
    ],
    solutionJs:
      'const nums = [9, 2, 7];\nnums.sort(function (a, b) { return a - b; });\ndocument.querySelector("#out").textContent = nums.join(",");\n',
    checks: ({ doc, code }) => [
      item('sort', '使用了 sort', /\.sort\s*\(/.test(code.js), '请使用 sort。'),
      item('show', '排序结果已显示', textOf(qs(doc, '#out')) !== '等待排序', '请显示排序结果。'),
    ],
  }),
  practice({
    id: 58,
    track: 'array',
    title: '解构赋值',
    goal: '用解构从数组或对象里快速取出值。',
    analogy: '解构像拆快递：不用一层层翻，按位置或名字直接把东西拿出来。',
    explanation: [
      '数组解构：const [a, b] = list。',
      '对象解构：const { name } = user。',
      '请至少使用一种解构，并把结果显示出来。',
    ],
    vocab: [
      { term: 'destructuring / 解构', meaning: '按结构拆出值' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '不要反复写 list[0]、user.name。试着一次把需要的值拆出来。',
      '数组用方括号解构，对象用花括号解构。',
    ],
    solutionJs:
      'const user = { name: "小宁", city: "杭州" };\nconst { name, city } = user;\ndocument.querySelector("#out").textContent = name + "来自" + city;\n',
    checks: ({ doc, code }) => [
      item('dest', '使用了解构写法', /const\s*(\{|\[)/.test(code.js) || /let\s*(\{|\[)/.test(code.js), '请使用解构赋值。'),
      item('show', '页面显示了结果', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 59,
    track: 'array',
    title: '展开运算符',
    goal: '用 ... 展开数组或对象，做出合并后的新数据。',
    analogy: '展开像把两盒积木倒进一个新盒子，原来的盒子还可以留着。',
    explanation: [
      '数组展开：[...a, ...b]。',
      '对象展开：{ ...user, city: "上海" }。',
      '请使用展开运算符并显示结果。',
    ],
    vocab: [
      { term: 'spread / 展开', meaning: '把里面的项摊开' },
      { term: '...', meaning: '展开运算符' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '合并时尽量得到一份新数据，而不是把原来的盒子弄乱。',
      '展开运算符就是三个点。',
    ],
    solutionJs:
      'const a = [1, 2];\nconst b = [3, 4];\nconst all = [...a, ...b];\ndocument.querySelector("#out").textContent = all.join(",");\n',
    checks: ({ doc, code }) => [
      item('spread', '使用了展开运算符', /\.\.\./.test(code.js), '请使用 ... 展开。'),
      item('show', '合并结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 60,
    track: 'array',
    title: '对象增删改查',
    goal: '对对象做新增、读取、修改和删除。',
    analogy: '对象像一张登记表：可以加一栏、看一栏、改一栏、划掉一栏。',
    explanation: [
      '读取用 obj.key 或 obj["key"]。',
      '修改直接赋值，删除用 delete。',
      '请完成至少一次增、改、删，并显示最终对象内容。',
    ],
    vocab: [
      { term: 'CRUD', meaning: '增删改查' },
      { term: 'delete', meaning: '删除对象属性' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '先准备一张登记表，然后分别做：加字段、改字段、删字段。',
      '删除属性用 delete。最后把对象内容显示出来。',
    ],
    solutionJs:
      'const user = { name: "小宁" };\nuser.city = "杭州";\nuser.name = "阿宁";\ndelete user.city;\ndocument.querySelector("#out").textContent = JSON.stringify(user);\n',
    checks: ({ doc, code }) => [
      item('del', '使用了 delete', /\bdelete\b/.test(code.js), '请演示删除属性。'),
      item('show', '最终对象已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 61,
    track: 'array',
    title: 'Object.keys 和 entries',
    goal: '用 Object.keys 或 Object.entries 遍历对象。',
    analogy: 'keys 像只拿出所有栏目名；entries 像把栏目名和内容成对拿出来。',
    explanation: [
      'Object.keys(obj) 得到键名数组。',
      'Object.entries(obj) 得到 [键, 值] 数组。',
      '请遍历对象并渲染到列表。',
    ],
    vocab: [
      { term: 'Object.keys', meaning: '取出所有键名' },
      { term: 'Object.entries', meaning: '取出键值对' },
    ],
    html: '<ul id="list"></ul>\n',
    editable: ['js'],
    hints: [
      '对象不能直接当数组用。先把它变成可以循环的清单，再显示出来。',
      '可以选用 Object.keys 或 Object.entries。',
    ],
    solutionJs:
      'const user = { name: "小宁", city: "杭州" };\nconst list = document.querySelector("#list");\nObject.entries(user).forEach(function (pair) {\n  const li = document.createElement("li");\n  li.textContent = pair[0] + "：" + pair[1];\n  list.appendChild(li);\n});\n',
    checks: ({ doc, code }) => [
      item('api', '使用了 Object.keys 或 Object.entries', /Object\.(keys|entries)\s*\(/.test(code.js), '请使用 Object.keys 或 Object.entries。'),
      item('li', '列表渲染出对象内容', qsa(doc, '#list li').length >= 2, '请把对象内容渲染到列表。'),
    ],
  }),
  practice({
    id: 62,
    track: 'array',
    title: '嵌套对象',
    goal: '读取对象里面再套对象的数据。',
    analogy: '像书包里还有一个文具袋：先打开书包，再打开文具袋，才能拿到尺子。',
    explanation: [
      '嵌套读取可以写成 user.address.city。',
      '请准备嵌套对象，读取深层字段并显示。',
    ],
    vocab: [
      { term: 'nested / 嵌套', meaning: '一层里面还有一层' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '数据不是平铺的。先找到外层，再进入里面那一层。',
      '连续用点号就能一层层往里取。',
    ],
    solutionJs:
      'const user = { name: "小宁", address: { city: "杭州" } };\ndocument.querySelector("#out").textContent = user.address.city;\n',
    checks: ({ doc, code }) => [
      item('nest', '代码里有嵌套对象', /\{[\s\S]*\{/.test(code.js), '请写出嵌套对象。'),
      item('show', '深层字段已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示深层字段。'),
    ],
  }),
  practice({
    id: 63,
    track: 'array',
    title: '去重和分组',
    goal: '去掉重复项，并按类别把数据分组。',
    analogy: '去重像点名时同名只记一次；分组像把水果放一篮、饮品放另一篮。',
    explanation: [
      '去重可以用 Set，或自己判断是否已经出现过。',
      '分组可以把结果放进对象里。',
      '请完成去重或分组，并显示结果。',
    ],
    vocab: [
      { term: 'Set', meaning: '一种自动去重的集合' },
      { term: 'group / 分组', meaning: '按类别归堆' },
    ],
    html: '<p id="out">等待结果</p>\n',
    editable: ['js'],
    hints: [
      '先处理重复，再考虑按类别放进不同的小组。至少完成其中一件并显示出来。',
      '去重可以借助 Set。分组结果常常放进一个对象。',
    ],
    solutionJs:
      'const tags = ["水果", "饮品", "水果"];\nconst unique = Array.from(new Set(tags));\ndocument.querySelector("#out").textContent = unique.join("、");\n',
    checks: ({ doc, code }) => [
      item('way', '使用了去重或分组思路', /Set|reduce|forEach|filter/.test(code.js), '请做去重或分组。'),
      item('show', '结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
]
