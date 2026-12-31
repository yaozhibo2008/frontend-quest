import { practice } from './levelKit'
import { allCssText, item, px, qs, qsa, styleOf } from '../lib/checks'

const rowHtml = `<div class="row">
  <div class="item">语文</div>
  <div class="item">数学</div>
  <div class="item">英语</div>
</div>
`

// Flex / Grid 布局专项：第 34–48 关
export const layoutLevels = [
  practice({
    id: 34,
    track: 'layout',
    title: 'Flex 主轴方向',
    goal: '分清主轴，并用 flex-direction 决定横排还是竖排。',
    analogy: '主轴像排队的方向：默认从左到右站成一排，改成 column 就像从前往后站成一列。',
    explanation: [
      'display: flex 打开弹性布局后，默认主轴是水平方向。',
      'flex-direction: column 会把主轴改成竖直方向。',
      '这一关请让 .row 变成竖直排列。',
    ],
    vocab: [
      { term: 'flex-direction', meaning: '主轴方向' },
      { term: 'column', meaning: '纵向、一列' },
      { term: 'main axis / 主轴', meaning: '弹性布局里排队的主方向' },
    ],
    html: rowHtml,
    css: '.item { background: #fed7aa; padding: 10px; margin: 4px 0; }\n',
    editable: ['css'],
    hints: [
      '先让外层盒子成为弹性容器，再决定队伍是横着排还是竖着排。',
      '主轴方向由 flex-direction 控制。竖排对应的值是 column。',
    ],
    solutionCss: '.item { background: #fed7aa; padding: 10px; margin: 4px 0; }\n.row { display: flex; flex-direction: column; }\n',
    checks: ({ doc, win }) => {
      const row = qs(doc, '.row')
      return [
        item('flex', '.row 使用了 flex', styleOf(win, row, 'display') === 'flex', '请设置 display: flex。'),
        item('col', '主轴改成了竖直方向', styleOf(win, row, 'flex-direction') === 'column', '请设置 flex-direction: column。'),
      ]
    },
  }),
  practice({
    id: 35,
    track: 'layout',
    title: 'Flex 交叉轴对齐',
    goal: '用 align-items 控制交叉轴上的对齐。',
    analogy: '如果主轴是左右排队，交叉轴就是高矮方向。align-items 决定大家是贴顶、居中还是贴底。',
    explanation: [
      '横向 flex 里，align-items 管上下对齐。',
      '请给舞台一个高度，并让里面的卡片在交叉轴上居中。',
    ],
    vocab: [
      { term: 'align-items', meaning: '交叉轴对齐' },
      { term: 'cross axis / 交叉轴', meaning: '和主轴垂直的方向' },
    ],
    html: '<div class="stage"><div class="card">对齐我</div></div>\n',
    css: '.stage { background: #ecfeff; }\n.card { background: #0f766e; color: white; padding: 8px 12px; }\n',
    editable: ['css'],
    hints: [
      '先打开 flex，再单独处理“上下方向”的对齐，并给容器足够高度。',
      '交叉轴对齐用 align-items。居中的值是 center。',
    ],
    solutionCss:
      '.stage { background: #ecfeff; display: flex; align-items: center; min-height: 160px; }\n.card { background: #0f766e; color: white; padding: 8px 12px; }\n',
    checks: ({ doc, win }) => {
      const stage = qs(doc, '.stage')
      return [
        item('flex', '舞台是 flex', styleOf(win, stage, 'display') === 'flex', '请设置 display: flex。'),
        item('align', '交叉轴居中', styleOf(win, stage, 'align-items') === 'center', '请设置 align-items: center。'),
        item('h', '舞台有高度', px(styleOf(win, stage, 'min-height')) >= 120 || px(styleOf(win, stage, 'height')) >= 120, '请给舞台高度。'),
      ]
    },
  }),
  practice({
    id: 36,
    track: 'layout',
    title: 'Flex 换行',
    goal: '用 flex-wrap 让放不下的项目换到下一行。',
    analogy: '一排座位坐满了，后来的人就坐到下一排。flex-wrap 就是允许换行。',
    explanation: [
      '默认 flex 会尽量挤在一行，项目可能被压扁。',
      'flex-wrap: wrap 允许换行。',
      '请让多个固定宽度的卡片在窄空间里自动换行。',
    ],
    vocab: [
      { term: 'flex-wrap', meaning: '是否允许换行' },
      { term: 'wrap', meaning: '换行' },
    ],
    html: '<div class="wrap">\n  <div class="card">卡片1</div><div class="card">卡片2</div><div class="card">卡片3</div><div class="card">卡片4</div>\n</div>\n',
    css: '.card { width: 140px; background: #ddd6fe; padding: 16px; }\n',
    editable: ['css'],
    hints: [
      '卡片已经有固定宽度。你要做的是允许这一排放不下时转到下一排。',
      '换行开关是 flex-wrap，打开后的值是 wrap。',
    ],
    solutionCss: '.card { width: 140px; background: #ddd6fe; padding: 16px; }\n.wrap { display: flex; flex-wrap: wrap; gap: 8px; }\n',
    checks: ({ doc, win }) => {
      const wrap = qs(doc, '.wrap')
      return [
        item('flex', '容器是 flex', styleOf(win, wrap, 'display') === 'flex', '请设置 display: flex。'),
        item('wrap', '允许换行', styleOf(win, wrap, 'flex-wrap') === 'wrap', '请设置 flex-wrap: wrap。'),
      ]
    },
  }),
  practice({
    id: 37,
    track: 'layout',
    title: 'Flex 放大 flex-grow',
    goal: '用 flex-grow 让某个项目吃掉剩余空间。',
    analogy: '三个人分蛋糕，flex-grow 像谁可以多分剩下的那一块。数值越大，分到的剩余空间越多。',
    explanation: [
      'flex-grow 决定项目如何分配剩余空间。',
      '请让 .main 的 flex-grow 大于 0，旁边的 .side 保持较小。',
    ],
    vocab: [
      { term: 'flex-grow', meaning: '放大比例' },
      { term: 'remaining space / 剩余空间', meaning: '排完固定宽度后多出来的空位' },
    ],
    html: '<div class="row"><div class="side">侧栏</div><div class="main">主内容</div></div>\n',
    css: '.side, .main { background: #ffedd5; padding: 12px; }\n',
    editable: ['css'],
    hints: [
      '先横着排，再让主内容愿意变宽，把剩下的空位吃掉。',
      '愿意放大的项目设置 flex-grow，常用 1。',
    ],
    solutionCss:
      '.side, .main { background: #ffedd5; padding: 12px; }\n.row { display: flex; }\n.main { flex-grow: 1; }\n',
    checks: ({ doc, win }) => {
      const row = qs(doc, '.row')
      const main = qs(doc, '.main')
      return [
        item('flex', '外层是 flex', styleOf(win, row, 'display') === 'flex', '请设置 display: flex。'),
        item('grow', '主内容会放大', Number(styleOf(win, main, 'flex-grow')) >= 1, '请给 .main 设置 flex-grow。'),
      ]
    },
  }),
  practice({
    id: 38,
    track: 'layout',
    title: 'Flex 缩小 flex-shrink',
    goal: '用 flex-shrink 控制空间不够时谁先被压缩。',
    analogy: '电梯快满时，有人愿意侧一侧身子。flex-shrink 就是“愿不愿意被挤窄”。设成 0 表示我不让步。',
    explanation: [
      '默认项目都可能被压缩。',
      '请让 .logo 的 flex-shrink 为 0，避免标志被挤扁。',
    ],
    vocab: [
      { term: 'flex-shrink', meaning: '缩小比例' },
      { term: '0', meaning: '不允许被压缩' },
    ],
    html: '<div class="bar"><div class="logo">LOGO</div><div class="text">这里是一段比较长的说明文字，用来观察谁会被挤窄。</div></div>\n',
    css: '.logo { width: 80px; background: #0f766e; color: white; padding: 8px; }\n.text { background: #ffedd5; padding: 8px; }\n',
    editable: ['css'],
    hints: [
      '先让这一条横着排。标志应该保持原来的宽度，不要跟着一起被挤。',
      '不想被压缩时，把 flex-shrink 设为 0。',
    ],
    solutionCss:
      '.logo { width: 80px; background: #0f766e; color: white; padding: 8px; flex-shrink: 0; }\n.text { background: #ffedd5; padding: 8px; }\n.bar { display: flex; }\n',
    checks: ({ doc, win }) => {
      const bar = qs(doc, '.bar')
      const logo = qs(doc, '.logo')
      return [
        item('flex', '导航条是 flex', styleOf(win, bar, 'display') === 'flex', '请设置 display: flex。'),
        item('shrink', '标志不允许被压缩', styleOf(win, logo, 'flex-shrink') === '0', '请给 .logo 设置 flex-shrink: 0。'),
      ]
    },
  }),
  practice({
    id: 39,
    track: 'layout',
    title: '导航栏布局',
    goal: '用 Flex 做出左边品牌、右边链接的导航栏。',
    analogy: '像教室门口的班牌：左边写班级名，右边挂值日表，中间自然空开。',
    explanation: [
      '导航栏常用 display: flex 加 justify-content: space-between。',
      '请让 .nav 左右两端对齐，并垂直居中。',
    ],
    vocab: [
      { term: 'navbar / 导航栏', meaning: '页面顶部的导航区域' },
      { term: 'space-between', meaning: '两端对齐，中间留空' },
    ],
    html: '<div class="nav"><strong>练习站</strong><div class="links"><a href="#/">首页</a> <a href="#/">关卡</a></div></div>\n',
    css: '.nav { background: #1f1914; color: white; padding: 12px; }\n.nav a { color: white; }\n',
    editable: ['css'],
    hints: [
      '导航里只有两块：品牌和链接。让它们分别靠左和靠右，并且上下居中。',
      '两端分开用 justify-content: space-between，上下对齐用 align-items: center。',
    ],
    solutionCss:
      '.nav { background: #1f1914; color: white; padding: 12px; display: flex; justify-content: space-between; align-items: center; }\n.nav a { color: white; }\n',
    checks: ({ doc, win }) => {
      const nav = qs(doc, '.nav')
      return [
        item('flex', '导航是 flex', styleOf(win, nav, 'display') === 'flex', '请设置 display: flex。'),
        item('between', '左右两端对齐', styleOf(win, nav, 'justify-content') === 'space-between', '请设置 justify-content: space-between。'),
        item('center', '垂直居中', styleOf(win, nav, 'align-items') === 'center', '请设置 align-items: center。'),
      ]
    },
  }),
  practice({
    id: 40,
    track: 'layout',
    title: '圣杯布局',
    goal: '做出上头、中间三栏、下底的经典页面骨架。',
    analogy: '像一张报纸：上面是报头，中间左边目录、中间正文、右边广告，下面是页脚。',
    explanation: [
      '圣杯布局常见结构是 header、中间三栏、footer。',
      '中间可以用 flex：左边 aside，中间 main 放大，右边 aside。',
      '请让 .body 横排，并且 .main 会放大。',
    ],
    vocab: [
      { term: 'holy grail / 圣杯布局', meaning: '头、三栏、底的经典布局' },
      { term: 'aside', meaning: '侧边栏' },
    ],
    html: '<header>顶部</header>\n<div class="body"><aside class="left">左栏</aside><main class="main">正文</main><aside class="right">右栏</aside></div>\n<footer>底部</footer>\n',
    css: 'header, footer, aside, main { padding: 10px; background: #ffedd5; margin: 4px 0; }\n',
    editable: ['css'],
    hints: [
      '上下两块保持整行。真正要横着排的是中间那一层，而且正文应该更宽。',
      '给 .body 设置 flex，再给 .main 设置 flex-grow。',
    ],
    solutionCss:
      'header, footer, aside, main { padding: 10px; background: #ffedd5; margin: 4px 0; }\n.body { display: flex; gap: 8px; }\n.main { flex-grow: 1; }\n',
    checks: ({ doc, win }) => {
      const body = qs(doc, '.body')
      const main = qs(doc, '.main')
      return [
        item('flex', '中间区域横排', styleOf(win, body, 'display') === 'flex', '请给 .body 设置 display: flex。'),
        item('grow', '正文会放大', Number(styleOf(win, main, 'flex-grow')) >= 1, '请给 .main 设置 flex-grow。'),
        item('parts', '头、两栏、正文、底都在', Boolean(qs(doc, 'header') && qs(doc, 'footer') && qsa(doc, 'aside').length >= 2), '请保留完整结构。'),
      ]
    },
  }),
  practice({
    id: 41,
    track: 'layout',
    title: '卡片横排',
    goal: '用 Flex 把一组卡片排成一行，并留出间距。',
    analogy: '像把三张明信片并排摆在桌上，每张之间留一点缝，看起来不挤。',
    explanation: [
      '卡片行是很常见的展示方式。',
      '请让 .cards 横排，并设置 gap。',
    ],
    vocab: [
      { term: 'card row / 卡片行', meaning: '一排卡片' },
      { term: 'gap', meaning: '间距' },
    ],
    html: '<div class="cards"><article class="card">卡片A</article><article class="card">卡片B</article><article class="card">卡片C</article></div>\n',
    css: '.card { background: #ccfbf1; padding: 16px; }\n',
    editable: ['css'],
    hints: [
      '三张卡片要并排，并且彼此不要贴在一起。',
      '外层用 flex，间距用 gap。',
    ],
    solutionCss: '.card { background: #ccfbf1; padding: 16px; }\n.cards { display: flex; gap: 12px; }\n',
    checks: ({ doc, win }) => {
      const cards = qs(doc, '.cards')
      return [
        item('flex', '卡片容器是 flex', styleOf(win, cards, 'display') === 'flex', '请设置 display: flex。'),
        item('gap', '卡片之间有间距', px(styleOf(win, cards, 'gap') || styleOf(win, cards, 'column-gap')) >= 8, '请设置 gap。'),
      ]
    },
  }),
  practice({
    id: 42,
    track: 'layout',
    title: 'Grid 列和 fr',
    goal: '用 grid-template-columns 和 fr 划分列宽。',
    analogy: 'fr 像分蛋糕的份数。1fr 2fr 就是左边一份、右边两份。',
    explanation: [
      'Grid 先规定有几列、每列多宽。',
      '请把 .grid 做成两列，并且使用 fr 单位。',
    ],
    vocab: [
      { term: 'grid-template-columns', meaning: '网格列的划分' },
      { term: 'fr', meaning: '按份数分配剩余空间' },
    ],
    html: '<div class="grid"><div>左</div><div>右</div><div>左</div><div>右</div></div>\n',
    css: '.grid div { background: #ddd6fe; padding: 12px; }\n',
    editable: ['css'],
    hints: [
      '先打开网格，再告诉浏览器一共几列、每列怎么分。',
      '两列可以用 fr。注意 CSS 源码里要出现 fr。',
    ],
    solutionCss: '.grid div { background: #ddd6fe; padding: 12px; }\n.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 8px; }\n',
    checks: ({ doc, win, code }) => {
      const grid = qs(doc, '.grid')
      const cols = styleOf(win, grid, 'grid-template-columns').split(' ').filter(Boolean)
      return [
        item('grid', '使用了 grid', styleOf(win, grid, 'display') === 'grid', '请设置 display: grid。'),
        item('cols', '网格是两列', cols.length === 2, '请做成两列。'),
        item('fr', '使用了 fr 单位', /fr/.test(code.css), '请在列宽里使用 fr。'),
      ]
    },
  }),
  practice({
    id: 43,
    track: 'layout',
    title: 'repeat 重复列',
    goal: '用 repeat() 快速写出多列相同宽度。',
    analogy: 'repeat 像复印：不用手写三遍 1fr，说“重复 3 次”就行。',
    explanation: [
      'repeat(3, 1fr) 表示三列，每列一份。',
      '请用 repeat 做出三列网格。',
    ],
    vocab: [
      { term: 'repeat', meaning: '重复' },
      { term: 'repeat(3, 1fr)', meaning: '重复 3 次，每次 1 份' },
    ],
    html: '<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>\n',
    css: '.grid div { background: #fed7aa; padding: 12px; }\n',
    editable: ['css'],
    hints: [
      '六宫格需要三列。列宽都一样时，不必手写三遍。',
      'grid-template-columns 里可以使用 repeat。',
    ],
    solutionCss: '.grid div { background: #fed7aa; padding: 12px; }\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n',
    checks: ({ doc, win, code }) => {
      const grid = qs(doc, '.grid')
      const cols = styleOf(win, grid, 'grid-template-columns').split(' ').filter(Boolean)
      return [
        item('grid', '使用了 grid', styleOf(win, grid, 'display') === 'grid', '请设置 display: grid。'),
        item('three', '网格是三列', cols.length === 3, '请做成三列。'),
        item('repeat', '使用了 repeat', /repeat\s*\(/.test(code.css), '请使用 repeat()。'),
      ]
    },
  }),
  practice({
    id: 44,
    track: 'layout',
    title: 'minmax 限制列宽',
    goal: '用 minmax 给列设置最小和最大宽度。',
    analogy: 'minmax 像座位规定：最窄不能小于某个宽度，最宽也不能无限撑开。',
    explanation: [
      'minmax(120px, 1fr) 表示至少 120px，最多按份数分配。',
      '请在列定义里使用 minmax。',
    ],
    vocab: [
      { term: 'minmax', meaning: '最小到最大的范围' },
      { term: 'min', meaning: '最小' },
    ],
    html: '<div class="grid"><div>甲</div><div>乙</div><div>丙</div></div>\n',
    css: '.grid div { background: #ccfbf1; padding: 12px; }\n',
    editable: ['css'],
    hints: [
      '列宽不要写死成一个数字，给它一个可伸缩的范围。',
      '范围写法是 minmax(最小值, 最大值)。',
    ],
    solutionCss:
      '.grid div { background: #ccfbf1; padding: 12px; }\n.grid { display: grid; grid-template-columns: repeat(3, minmax(80px, 1fr)); gap: 8px; }\n',
    checks: ({ doc, win, code }) => [
      item('grid', '使用了 grid', styleOf(win, qs(doc, '.grid'), 'display') === 'grid', '请设置 display: grid。'),
      item('minmax', '使用了 minmax', /minmax\s*\(/.test(code.css), '请使用 minmax()。'),
    ],
  }),
  practice({
    id: 45,
    track: 'layout',
    title: 'auto-fit 自适应列',
    goal: '用 auto-fit 让列数随屏幕宽度自动变化。',
    analogy: '像书架：宽的时候多放几本，窄的时候自动少放几本，不用每次手改列数。',
    explanation: [
      '常见写法：repeat(auto-fit, minmax(120px, 1fr))。',
      '请写出这种自适应列。',
    ],
    vocab: [
      { term: 'auto-fit', meaning: '按空间自动决定重复次数' },
      { term: 'responsive / 自适应', meaning: '随宽度变化' },
    ],
    html: '<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>\n',
    css: '.grid div { background: #fde68a; padding: 12px; }\n',
    editable: ['css'],
    hints: [
      '不要把列数写死。让浏览器根据宽度自己决定能放下几列。',
      'repeat 的第一个参数可以是 auto-fit，再配合 minmax。',
    ],
    solutionCss:
      '.grid div { background: #fde68a; padding: 12px; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; }\n',
    checks: ({ code, doc, win }) => [
      item('grid', '使用了 grid', styleOf(win, qs(doc, '.grid'), 'display') === 'grid', '请设置 display: grid。'),
      item('fit', '使用了 auto-fit 或 auto-fill', /auto-fit|auto-fill/.test(code.css), '请使用 auto-fit。'),
      item('minmax', '配合了 minmax', /minmax\s*\(/.test(code.css), '请配合 minmax。'),
    ],
  }),
  practice({
    id: 46,
    track: 'layout',
    title: '跨列和跨行',
    goal: '用 grid-column 和 grid-row 让一个格子占据更大面积。',
    analogy: '像拼图里有一块特别大的底板，横跨两格或竖跨两格。',
    explanation: [
      'grid-column: span 2 表示横跨两列。',
      'grid-row: span 2 表示竖跨两行。',
      '请让 .hero 至少跨列或跨行。',
    ],
    vocab: [
      { term: 'span', meaning: '跨越' },
      { term: 'grid-column', meaning: '列方向的位置或跨度' },
      { term: 'grid-row', meaning: '行方向的位置或跨度' },
    ],
    html: '<div class="grid"><div class="hero">头条</div><div>A</div><div>B</div><div>C</div></div>\n',
    css: '.grid div { background: #ddd6fe; padding: 12px; }\n',
    editable: ['css'],
    hints: [
      '先做出至少两列的网格，再让头条那一块比别人占得更大。',
      '跨列用 grid-column，跨行用 grid-row，跨越多格常用 span。',
    ],
    solutionCss:
      '.grid div { background: #ddd6fe; padding: 12px; }\n.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n.hero { grid-column: span 2; }\n',
    checks: ({ doc, win, code }) => {
      const hero = qs(doc, '.hero')
      const col = styleOf(win, hero, 'grid-column')
      const row = styleOf(win, hero, 'grid-row')
      return [
        item('grid', '使用了 grid', styleOf(win, qs(doc, '.grid'), 'display') === 'grid', '请设置 display: grid。'),
        item('span', '头条跨越了多列或多行', /span|\/ /.test(`${col} ${row} ${code.css}`), '请让 .hero 使用 grid-column 或 grid-row 跨越。'),
      ]
    },
  }),
  practice({
    id: 47,
    track: 'layout',
    title: '网格区域命名',
    goal: '用 grid-template-areas 给区域起名字并摆放。',
    analogy: '像给房间贴门牌：先画好地图，再让每个家具按名字坐到对应房间。',
    explanation: [
      '可以先写区域地图，再给元素设置 grid-area 名字。',
      '请用 grid-template-areas 排出 header / main / footer。',
    ],
    vocab: [
      { term: 'grid-template-areas', meaning: '用名字画出网格区域' },
      { term: 'grid-area', meaning: '元素要放入的区域名' },
    ],
    html: '<div class="page"><header>头</header><main>中</main><footer>底</footer></div>\n',
    css: 'header, main, footer { background: #ffedd5; padding: 10px; }\n',
    editable: ['css'],
    hints: [
      '先给三个区域起名字，再画一张三行的座位图，最后让每个标签坐到自己的名字上。',
      '容器用 grid-template-areas，子元素用 grid-area。',
    ],
    solutionCss:
      'header, main, footer { background: #ffedd5; padding: 10px; }\n.page { display: grid; grid-template-areas: "head" "main" "foot"; gap: 8px; }\nheader { grid-area: head; }\nmain { grid-area: main; }\nfooter { grid-area: foot; }\n',
    checks: ({ doc, win, code }) => [
      item('grid', '页面是 grid', styleOf(win, qs(doc, '.page'), 'display') === 'grid', '请设置 display: grid。'),
      item('areas', '使用了 grid-template-areas', /grid-template-areas/.test(code.css), '请使用 grid-template-areas。'),
      item('area', '子元素设置了 grid-area', /grid-area/.test(code.css) || /grid-area/.test(allCssText(doc)), '请给子元素设置 grid-area。'),
    ],
  }),
  practice({
    id: 48,
    track: 'layout',
    title: '响应式仪表盘网格',
    goal: '做出宽屏多列、窄屏更少列的仪表盘。',
    analogy: '电脑上看监控墙是四宫格，手机上就改成上下叠放，内容还是那些，只是排法变了。',
    explanation: [
      '仪表盘常用 Grid。',
      '请先做多列网格，再用 @media 在窄屏时改列数。',
    ],
    vocab: [
      { term: 'dashboard / 仪表盘', meaning: '集中展示多块信息的页面' },
      { term: '@media', meaning: '按屏幕条件启用样式' },
    ],
    html: '<div class="dash"><div>访问</div><div>订单</div><div>收入</div><div>提醒</div></div>\n',
    css: '.dash div { background: #ccfbf1; padding: 16px; }\n',
    editable: ['css'],
    hints: [
      '先让四块信息在宽屏时排成网格，再单独准备窄屏时的排法。',
      '窄屏变化写在 @media 里，通常改 grid-template-columns。',
    ],
    solutionCss:
      '.dash div { background: #ccfbf1; padding: 16px; }\n.dash { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n@media (max-width: 600px) {\n  .dash { grid-template-columns: 1fr; }\n}\n',
    checks: ({ doc, win, code }) => [
      item('grid', '仪表盘是 grid', styleOf(win, qs(doc, '.dash'), 'display') === 'grid', '请设置 display: grid。'),
      item('media', '写了响应式规则', /@media/.test(code.css), '请使用 @media。'),
    ],
  }),
]
