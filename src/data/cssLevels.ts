import type { Level } from '../types'
import {
  allCssText,
  includesIgnoreCase,
  isChangedColor,
  item,
  px,
  qs,
  styleOf,
} from '../lib/checks'

const emptyJs = '// 这一关先专注 CSS，JavaScript 可以先空着\n'

// CSS 第 11–20 关：从改颜色一路练到响应式
export const cssLevels: Level[] = [
  {
    id: 11,
    track: 'css',
    title: '文字颜色和字号',
    goal: '用 color 改文字颜色，用 font-size 改文字大小。',
    analogy: 'CSS 像给作文做批注：color 是换一支彩笔，font-size 是把字写大一点或写小一点。',
    explanation: [
      'HTML 负责结构，CSS 负责样子。这一关的 HTML 已经准备好，你主要改右边或中间的 CSS。',
      '选择器用来“点名”要打扮的标签。比如 h1 { ... } 就是在打扮所有一级标题。',
      'color 改文字颜色，font-size 改字号，单位常用 px。',
      '请让 h1 变成不是默认黑色的颜色，并让段落字号大于 16px。',
    ],
    vocab: [
      { term: 'CSS', meaning: '层叠样式表，负责网页外观' },
      { term: 'color', meaning: '颜色' },
      { term: 'font-size', meaning: '字体大小' },
      { term: 'selector / 选择器', meaning: '用来选中要修改的元素' },
      { term: 'px', meaning: '像素，常用的长度单位' },
    ],
    starter: {
      html: '<h1>欢迎来到打扮关</h1>\n<p>先把文字变得更好看吧。</p>\n',
      css: '/* 请修改标题颜色，并加大段落字号 */\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '先分别点名两个对象：一个是大标题，一个是段落。一个改颜色，一个改大小。',
      '规则写在花括号里，属性和值用冒号连接，末尾加分号。颜色可以用英文色名或 # 开头的色号。',
    ],
    solution: {
      html: '<h1>欢迎来到打扮关</h1>\n<p>先把文字变得更好看吧。</p>\n',
      css: 'h1 {\n  color: #c2410c;\n}\n\np {\n  font-size: 20px;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win }) => {
      const h1 = qs(doc, 'h1')
      const p = qs(doc, 'p')
      const color = styleOf(win, h1, 'color')
      const size = px(styleOf(win, p, 'font-size'))
      return [
        item('color', 'h1 文字颜色已经改过', isChangedColor(color), 'h1 还是默认黑色。请用 color 换一种颜色。'),
        item('size', '段落字号大于 16px', size > 16, `当前段落字号大约是 ${size || 16}px，请用 font-size 加大。`),
      ]
    },
  },
  {
    id: 12,
    track: 'css',
    title: '背景和圆角',
    goal: '给卡片加上 background 背景色，并用 border-radius 做出圆角。',
    analogy: '背景像给卡片换一张彩纸，圆角像把身份证的直角剪成圆角，看起来更温和。',
    explanation: [
      'background 可以设置背景颜色。',
      'border-radius 设置圆角大小，数值越大角越圆。',
      '页面上已经有一个 class 为 card 的盒子。',
      '请让这张卡片有明显背景色，并且圆角大于 0。',
    ],
    vocab: [
      { term: 'background', meaning: '背景' },
      { term: 'border-radius', meaning: '边框圆角' },
      { term: 'class 选择器', meaning: '用 .class名 选中一类元素' },
    ],
    starter: {
      html: '<div class="card">\n  <h2>今日卡片</h2>\n  <p>给这张卡片换一张彩纸，再剪个圆角。</p>\n</div>\n',
      css: '/* 请打扮 .card */\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '先用类别名找到这张卡片，再分别处理“底色”和“角的形状”。',
      'class 选择器前面有一个点。背景和圆角是两个不同属性，圆角需要带单位。',
    ],
    solution: {
      html: '<div class="card">\n  <h2>今日卡片</h2>\n  <p>给这张卡片换一张彩纸，再剪个圆角。</p>\n</div>\n',
      css: '.card {\n  background: #ffedd5;\n  border-radius: 16px;\n  padding: 16px;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win }) => {
      const card = qs(doc, '.card')
      const bg = styleOf(win, card, 'background-color')
      const radius = px(styleOf(win, card, 'border-radius'))
      return [
        item('bg', '卡片有背景色', isChangedColor(bg) && bg !== 'rgba(0, 0, 0, 0)', '卡片背景还是透明的，请设置 background。'),
        item('radius', '卡片有圆角', radius > 0, '还没有圆角，请设置 border-radius。'),
      ]
    },
  },
  {
    id: 13,
    track: 'css',
    title: '内边距和边框',
    goal: '理解盒子模型，给盒子加上 padding 和 border。',
    analogy: 'padding 像相框里照片和边框之间的留白；border 就是相框本身那一圈边。',
    explanation: [
      '一个盒子从里到外通常是：内容、padding、border、margin。',
      'padding 是内边距，让文字不要贴着边。',
      'border 是边框，常见写法：2px solid #0f766e。',
      '请给 .box 同时加上内边距和看得见的边框。',
    ],
    vocab: [
      { term: 'padding', meaning: '内边距' },
      { term: 'border', meaning: '边框' },
      { term: 'solid', meaning: '实线' },
      { term: 'box model / 盒子模型', meaning: '内容、内边距、边框、外边距组成的盒子' },
    ],
    starter: {
      html: '<div class="box">这是一个盒子，文字现在贴着边。</div>\n',
      css: '/* 请给 .box 加上 padding 和 border */\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '先让文字离开边缘，再给盒子描一圈边。两件事分别对应盒子模型里相邻的两层。',
      '内边距用 padding，边框要同时考虑粗细、线型和颜色。',
    ],
    solution: {
      html: '<div class="box">这是一个盒子，文字现在贴着边。</div>\n',
      css: '.box {\n  padding: 20px;\n  border: 2px solid #0f766e;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win }) => {
      const box = qs(doc, '.box')
      const padding = px(styleOf(win, box, 'padding-top'))
      const border = px(styleOf(win, box, 'border-top-width'))
      const borderStyle = styleOf(win, box, 'border-top-style')
      return [
        item('padding', '盒子有内边距', padding >= 8, 'padding 还太小或没有设置，文字会贴边。'),
        item('border', '盒子有看得见的边框', border > 0 && borderStyle !== 'none', '还没有边框。border 需要粗细、线型和颜色。'),
      ]
    },
  },
  {
    id: 14,
    track: 'css',
    title: '外边距和水平居中',
    goal: '用 margin 拉开距离，并用左右 auto 让固定宽度的盒子水平居中。',
    analogy: 'margin 像课桌之间的过道。左右都设成 auto，就像把桌子摆到教室正中间，两边留一样宽的过道。',
    explanation: [
      'margin 是外边距，管盒子外面的空隙。',
      '如果盒子有固定 width，再写 margin-left: auto; margin-right: auto;，它就会水平居中。',
      '也可以写成 margin: 24px auto; 表示上下 24px、左右自动。',
      '请让 .box 有宽度，并且左右外边距相等且大于 0。',
    ],
    vocab: [
      { term: 'margin', meaning: '外边距' },
      { term: 'width', meaning: '宽度' },
      { term: 'auto', meaning: '自动，浏览器帮忙计算' },
    ],
    starter: {
      html: '<div class="box">把我放到中间</div>\n',
      css: '/* 请给 .box 设置宽度，并水平居中 */\n.box {\n  background: #ccfbf1;\n  padding: 12px;\n}\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '一个很宽的盒子没法看出“居中”。先给它一个明确宽度，再让左右空隙自动分配。',
      '水平居中的关键是左右 margin 使用 auto。上下可以另外给一点距离。',
    ],
    solution: {
      html: '<div class="box">把我放到中间</div>\n',
      css: '.box {\n  background: #ccfbf1;\n  padding: 12px;\n  width: 220px;\n  margin: 24px auto;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win }) => {
      const box = qs(doc, '.box')
      const width = px(styleOf(win, box, 'width'))
      const ml = px(styleOf(win, box, 'margin-left'))
      const mr = px(styleOf(win, box, 'margin-right'))
      const parentWidth = box?.parentElement ? px(styleOf(win, box.parentElement, 'width')) : 0
      return [
        item('width', '盒子设置了明确宽度', width > 0 && width < parentWidth - 8, '请给 .box 一个小于页面宽度的 width。'),
        item('center', '左右外边距相等且大于 0', ml > 0 && Math.abs(ml - mr) < 2, '还没有水平居中。试试左右 margin 设为 auto。'),
      ]
    },
  },
  {
    id: 15,
    track: 'css',
    title: 'class 和 id 选择器',
    goal: '会用 .class 选中一类元素，用 #id 选中唯一元素。',
    analogy: 'class 像“三班同学都穿校服”，一次点名一整类；id 像“学号 8 号”，只点一个人。',
    explanation: [
      'HTML 已经准备好：一个 id="title" 的标题，两个 class="note" 的段落。',
      'CSS 里 class 选择器写成 .note，id 选择器写成 #title。',
      '请让标题和备注变成两种不同颜色，这样就能看出两种选择器都生效了。',
    ],
    vocab: [
      { term: '.class', meaning: 'class 选择器，前面有点' },
      { term: '#id', meaning: 'id 选择器，前面有井号' },
    ],
    starter: {
      html: '<h1 id="title">今日任务</h1>\n<p class="note">记得喝水</p>\n<p class="note">记得写作业</p>\n',
      css: '/* 请分别打扮 #title 和 .note */\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '页面上有“一个人”和“一类人”。请用两种不同的点名方式，分别给他们换颜色。',
      '唯一编号前面用 #，可重复的类别名前面用点。两条备注应该一起变色。',
    ],
    solution: {
      html: '<h1 id="title">今日任务</h1>\n<p class="note">记得喝水</p>\n<p class="note">记得写作业</p>\n',
      css: '#title {\n  color: #9a3412;\n}\n\n.note {\n  color: #0f766e;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win, code }) => {
      const title = qs(doc, '#title')
      const notes = Array.from(doc.querySelectorAll('.note'))
      const titleColor = styleOf(win, title, 'color')
      const noteColor = notes[0] ? styleOf(win, notes[0], 'color') : ''
      const noteColor2 = notes[1] ? styleOf(win, notes[1], 'color') : ''
      return [
        item('id-sel', 'CSS 使用了 #title 选择器', /#title/.test(code.css), '请用 #title 选中标题。'),
        item('class-sel', 'CSS 使用了 .note 选择器', /\.note/.test(code.css), '请用 .note 选中备注段落。'),
        item('title-color', '标题颜色已改变', isChangedColor(titleColor), '标题颜色还没改。'),
        item('note-color', '两条备注都改了颜色', isChangedColor(noteColor) && noteColor === noteColor2, '两条 .note 都应该被同一条规则打扮。'),
        item('diff', '标题和备注颜色不一样', titleColor !== noteColor, '请让标题和备注使用不同颜色，方便看出两种选择器。'),
      ]
    },
  },
  {
    id: 16,
    track: 'css',
    title: '鼠标悬停效果',
    goal: '用 :hover 让按钮在鼠标放上去时变样。',
    analogy: '像感应灯：人走近才亮。鼠标没放上去是一个样子，放上去变成另一个样子。',
    explanation: [
      ':hover 是伪类，表示“鼠标悬停在上面的时候”。',
      '写法是在选择器后面加上 :hover。',
      '请先给按钮一个普通样子，再写悬停时的变化，比如换背景色。',
      '写完后把鼠标移到预览里的按钮上试一试。',
    ],
    vocab: [
      { term: ':hover', meaning: '鼠标悬停状态' },
      { term: 'pseudo-class / 伪类', meaning: '描述元素某种状态的选择器' },
      { term: 'background', meaning: '背景' },
    ],
    starter: {
      html: '<button class="btn">把鼠标放上来</button>\n',
      css: '/* 请给按钮加上普通样式和悬停样式 */\n.btn {\n  padding: 10px 16px;\n}\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '按钮需要两套样子：平时一套，鼠标放上去另一套。变化要足够明显，比如换底色。',
      '悬停规则的选择器会在原来的名字后面多一个冒号状态。先确认普通按钮已经被选中。',
    ],
    solution: {
      html: '<button class="btn">把鼠标放上来</button>\n',
      css: '.btn {\n  padding: 10px 16px;\n  background: #0f766e;\n  color: white;\n  border: none;\n}\n\n.btn:hover {\n  background: #c2410c;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win, code }) => {
      const btn = qs(doc, '.btn, button')
      const cssText = `${code.css}\n${allCssText(doc)}`
      const bg = styleOf(win, btn, 'background-color')
      return [
        item('btn-style', '按钮有自己的背景色', isChangedColor(bg), '请先给按钮设置普通状态的 background。'),
        item('hover', 'CSS 里写了 :hover 规则', includesIgnoreCase(cssText, ':hover'), '还没有 :hover。鼠标放上去时需要另一套样式。'),
      ]
    },
  },
  {
    id: 17,
    track: 'css',
    title: 'Flex 横排和间距',
    goal: '用 display: flex 让子元素横着排，并用 gap 留出间距。',
    analogy: 'Flex 像把三本书从叠着放改成并排立在书架上；gap 就是书和书之间留的缝。',
    explanation: [
      '默认情况下，div 会从上到下一块一块叠。',
      '给父盒子写 display: flex，里面的子元素会排成一行。',
      'gap 用来设置子元素之间的空隙。',
      '请让 .row 变成横向弹性布局，并且项目之间有间距。',
    ],
    vocab: [
      { term: 'flex', meaning: '弹性布局' },
      { term: 'display', meaning: '显示方式' },
      { term: 'gap', meaning: '间隙' },
      { term: 'row', meaning: '行，横向' },
    ],
    starter: {
      html: '<div class="row">\n  <div class="item">语文</div>\n  <div class="item">数学</div>\n  <div class="item">英语</div>\n</div>\n',
      css: '/* 请让三门课横着排，并留出间距 */\n.item {\n  background: #fed7aa;\n  padding: 12px;\n}\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '要排队的是里面三门课，但发号施令的是外面那个大盒子。先改父元素的排列方式，再考虑缝隙。',
      '横向弹性布局的关键是 display 设为 flex。缝隙可以用 gap。',
    ],
    solution: {
      html: '<div class="row">\n  <div class="item">语文</div>\n  <div class="item">数学</div>\n  <div class="item">英语</div>\n</div>\n',
      css: '.item {\n  background: #fed7aa;\n  padding: 12px;\n}\n\n.row {\n  display: flex;\n  gap: 12px;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win }) => {
      const row = qs(doc, '.row')
      const display = styleOf(win, row, 'display')
      const gap = px(styleOf(win, row, 'gap') || styleOf(win, row, 'column-gap'))
      return [
        item('flex', '.row 使用了 flex 布局', display === 'flex', '请给 .row 设置 display: flex。'),
        item('gap', '项目之间有间距', gap >= 8, '请用 gap 留出至少 8px 的间距。'),
      ]
    },
  },
  {
    id: 18,
    track: 'css',
    title: 'Flex 对齐和居中',
    goal: '用 justify-content 和 align-items 把内容放到舞台正中间。',
    analogy: '舞台上站一个人：justify-content 管左右居中，align-items 管上下居中。两个都打开，人就站在正中央。',
    explanation: [
      '在横向 flex 里，justify-content 管主轴（通常是左右），align-items 管交叉轴（通常是上下）。',
      '两个都设为 center，再给舞台一个高度，就能看到垂直水平都居中。',
      '请让 .hero 出现在 .stage 的正中间。',
    ],
    vocab: [
      { term: 'justify-content', meaning: '主轴对齐方式' },
      { term: 'align-items', meaning: '交叉轴对齐方式' },
      { term: 'center', meaning: '居中' },
      { term: 'min-height', meaning: '最小高度' },
    ],
    starter: {
      html: '<div class="stage">\n  <div class="hero">我在正中间</div>\n</div>\n',
      css: '/* 请让舞台里的内容上下左右都居中 */\n.stage {\n  background: #ecfeff;\n}\n.hero {\n  background: #0f766e;\n  color: white;\n  padding: 10px 14px;\n}\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '只左右居中还不够，还要上下居中。舞台也需要有高度，否则看不出上下位置。',
      '先让舞台成为 flex 容器，再分别设置主轴和交叉轴的对齐，并给一个最小高度。',
    ],
    solution: {
      html: '<div class="stage">\n  <div class="hero">我在正中间</div>\n</div>\n',
      css: '.stage {\n  background: #ecfeff;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 180px;\n}\n.hero {\n  background: #0f766e;\n  color: white;\n  padding: 10px 14px;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win }) => {
      const stage = qs(doc, '.stage')
      return [
        item('flex', '舞台是 flex 布局', styleOf(win, stage, 'display') === 'flex', '请给 .stage 设置 display: flex。'),
        item('justify', '水平方向居中', styleOf(win, stage, 'justify-content') === 'center', '请设置 justify-content: center。'),
        item('align', '垂直方向居中', styleOf(win, stage, 'align-items') === 'center', '请设置 align-items: center。'),
        item('height', '舞台有足够高度', px(styleOf(win, stage, 'height')) >= 120 || px(styleOf(win, stage, 'min-height')) >= 120, '请给舞台一个高度或 min-height，才能看出上下居中。'),
      ]
    },
  },
  {
    id: 19,
    track: 'css',
    title: 'Grid 网格布局',
    goal: '用 CSS Grid 把四个格子排成两列。',
    analogy: 'Grid 像 Excel 表格或宿舍床位图：先规定有几列，东西会自动按格子填进去。',
    explanation: [
      'Grid 适合做真正的行列布局。',
      'display: grid 打开网格。',
      'grid-template-columns 规定列宽。写 1fr 1fr 就是两列平分。',
      '请把 .grid 做成两列网格，并留一点 gap。',
    ],
    vocab: [
      { term: 'grid', meaning: '网格' },
      { term: 'grid-template-columns', meaning: '网格列的划分方式' },
      { term: 'fr', meaning: 'fraction，按份数分配剩余空间' },
    ],
    starter: {
      html: '<div class="grid">\n  <div>晨读</div>\n  <div>上课</div>\n  <div>午饭</div>\n  <div>自习</div>\n</div>\n',
      css: '/* 请把四个日程排成两列网格 */\n.grid div {\n  background: #ddd6fe;\n  padding: 16px;\n}\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '四个盒子要变成“两行两列”，而不是一直往下叠。先打开网格，再告诉浏览器一共几列。',
      '网格容器用 display: grid。两列平分可以让每列都占一份。',
    ],
    solution: {
      html: '<div class="grid">\n  <div>晨读</div>\n  <div>上课</div>\n  <div>午饭</div>\n  <div>自习</div>\n</div>\n',
      css: '.grid div {\n  background: #ddd6fe;\n  padding: 16px;\n}\n\n.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win }) => {
      const grid = qs(doc, '.grid')
      const cols = styleOf(win, grid, 'grid-template-columns')
      const colCount = cols.split(' ').filter(Boolean).length
      return [
        item('grid', '.grid 使用了 grid 布局', styleOf(win, grid, 'display') === 'grid', '请设置 display: grid。'),
        item('cols', '网格是两列', colCount === 2, `当前检测到的列是：${cols || '无'}。请做成两列。`),
      ]
    },
  },
  {
    id: 20,
    track: 'css',
    title: '媒体查询响应式',
    goal: '用 @media 让页面在窄屏幕上换一种样子。',
    analogy: '像同一件衣服：教室里穿校服外套，体育课换成运动服。屏幕宽窄不同，样式也可以换一套。',
    explanation: [
      '@media 叫媒体查询，可以根据屏幕宽度决定要不要启用某段 CSS。',
      '常见写法是 @media (max-width: 600px) { ... }，意思是屏幕不超过 600px 时生效。',
      '请写一条媒体查询，让窄屏时 .panel 的背景色发生变化。',
      '写完后可以把浏览器窗口拉窄，或用手机预览看看。',
    ],
    vocab: [
      { term: '@media', meaning: '媒体查询，按条件启用样式' },
      { term: 'max-width', meaning: '最大宽度，不超过这个宽度时匹配' },
      { term: 'responsive / 响应式', meaning: '页面能适应不同屏幕' },
    ],
    starter: {
      html: '<div class="panel">把窗口拉窄，看看我会不会换衣服。</div>\n',
      css: '/* 请先给面板一个宽屏背景，再写窄屏时的变化 */\n.panel {\n  padding: 16px;\n}\n',
      js: emptyJs,
    },
    editable: ['css'],
    hints: [
      '先保证宽屏时面板已经有颜色，再单独准备一套“屏幕变窄才启用”的规则。',
      '条件变化要写在 @media 里面。窄屏判断常用 max-width。',
    ],
    solution: {
      html: '<div class="panel">把窗口拉窄，看看我会不会换衣服。</div>\n',
      css: '.panel {\n  padding: 16px;\n  background: #fed7aa;\n}\n\n@media (max-width: 600px) {\n  .panel {\n    background: #99f6e4;\n  }\n}\n',
      js: emptyJs,
    },
    checks: ({ doc, win, code }) => {
      const panel = qs(doc, '.panel')
      const cssText = `${code.css}\n${allCssText(doc)}`
      return [
        item('base', '面板有基础背景色', isChangedColor(styleOf(win, panel, 'background-color')), '请先给 .panel 设置宽屏时的 background。'),
        item('media', 'CSS 里写了 @media 规则', /@media/i.test(cssText), '还没有 @media。响应式需要媒体查询。'),
        item('max', '媒体查询考虑了屏幕宽度', /max-width|min-width/i.test(cssText), '请在 @media 里使用 max-width 或 min-width。'),
      ]
    },
  },
]
