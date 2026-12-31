import type { ProjectLevel } from '../types'
import { item, qsa, qs, styleOf, textOf } from '../lib/checks'

const blankStarter = {
  html: '<!-- 从零开始写你的项目结构 -->\n',
  css: '/* 从零开始写样式 */\n',
  js: '// 如果项目需要互动，就在这里写 JavaScript\n',
}

// 综合小项目：只给需求和清单，不给参考代码
export const projectLevels: ProjectLevel[] = [
  {
    id: 31,
    track: 'project',
    title: '个人简介页',
    goal: '独立完成一张介绍自己的网页。',
    analogy: '像做一张电子版自我介绍海报：别人打开就能知道你是谁、会什么、怎么联系你。',
    explanation: [
      '从这一关开始，不再给参考代码。请根据需求和检查清单自己设计。',
      '你可以自由使用前面学过的 HTML、CSS，必要时也可以加一点 JavaScript。',
      '建议先搭结构，再打扮样子。做完一项，就在清单上勾一项。',
      '也可以点“自动检查”，看看页面结构是否已经达到基本要求。',
    ],
    vocab: [
      { term: 'profile / 简介', meaning: '介绍一个人的页面' },
      { term: 'avatar / 头像', meaning: '代表自己的图片' },
      { term: 'checklist / 清单', meaning: '逐项核对的要求列表' },
    ],
    requirements: [
      '页面要有清楚的顶部区域，并写出你的名字或昵称。',
      '放一张头像或代表图片，并写好替代文字。',
      '用一段话介绍自己，比如专业、兴趣或学习目标。',
      '用列表写出至少 3 项技能或爱好。',
      '提供一个联系方式或个人链接。',
      '页面底部有页脚说明。',
      '用 CSS 设置背景、字体或颜色，让页面不再是光秃秃的白纸。',
    ],
    checklist: [
      { id: 'header', label: '我已经做了顶部区域和名字' },
      { id: 'avatar', label: '我已经放了头像或代表图片' },
      { id: 'intro', label: '我已经写了自我介绍' },
      { id: 'skills', label: '我已经列出至少 3 项技能或爱好' },
      { id: 'contact', label: '我已经放了联系方式或链接' },
      { id: 'footer', label: '我已经做了页脚' },
      { id: 'style', label: '我已经用 CSS 打扮了页面' },
    ],
    starter: blankStarter,
    editable: ['html', 'css', 'js'],
    hints: [
      '先不要急着调颜色。拿出一张纸，把页面从上到下分成：我是谁、我的照片、我的介绍、我会什么、怎么找到我。',
      '结构上可以考虑 header、main、footer。技能适合用列表。图片记得写 alt。样式至少改背景和文字颜色。',
    ],
    checks: ({ doc, win }) => {
      const heading = qs(doc, 'h1, h2')
      const img = qs(doc, 'img')
      const listItems = qsa(doc, 'li')
      const bodyBg = styleOf(win, doc.body, 'background-color')
      return [
        item('name', '页面上有名字标题', textOf(heading).length > 0, '请用 h1 或 h2 写出名字。'),
        item('img', '有带 alt 的图片', Boolean(img) && (img?.getAttribute('alt') ?? '').trim().length > 0, '请放一张图片并写 alt。'),
        item('intro', '有介绍文字', qsa(doc, 'p').some((p) => textOf(p).length >= 6), '请写一段自我介绍。'),
        item('skills', '列表至少 3 项', listItems.length >= 3, '请用列表写出至少 3 项技能或爱好。'),
        item('link', '有链接或联系方式', Boolean(qs(doc, 'a')) || /微信|邮箱|电话|QQ|联系/.test(doc.body.textContent ?? ''), '请提供链接或联系方式。'),
        item('footer', '有页脚或底部说明', Boolean(qs(doc, 'footer')) || Boolean(qs(doc, 'header')), '建议使用 header / footer 把页面分区。'),
        item('css', '页面背景或标题颜色已经打扮过', bodyBg !== 'rgb(255, 253, 248)' || styleOf(win, heading, 'color') !== 'rgb(0, 0, 0)', '请用 CSS 改一改背景或颜色。'),
      ]
    },
  },
  {
    id: 32,
    track: 'project',
    title: '商品卡片',
    goal: '独立做出一张好看、信息完整的商品卡片。',
    analogy: '像超市货架上的价签加实物图：顾客一眼能看到这是什么、多少钱、能不能买。',
    explanation: [
      '这一关重点练习卡片布局和视觉层次。',
      '商品卡片至少要让人看清：图片、名称、价格、购买按钮。',
      '请用 CSS 做出边框或阴影、圆角，以及按钮的悬停效果。',
      '没有参考代码，你可以做成零食、文具、课程或任何你喜欢的商品。',
    ],
    vocab: [
      { term: 'product / 商品', meaning: '要展示或出售的东西' },
      { term: 'price / 价格', meaning: '多少钱' },
      { term: 'shadow / 阴影', meaning: '让卡片看起来浮起来的效果' },
    ],
    requirements: [
      '卡片里有商品图片，并写好 alt。',
      '有清楚的商品名称。',
      '有价格，最好带上人民币符号或“元”。',
      '有“加入购物车”或“立即购买”按钮。',
      '卡片有边框或阴影，并且有圆角。',
      '按钮在鼠标悬停时会变样。',
      '整体排版整齐，文字不要贴边。',
    ],
    checklist: [
      { id: 'img', label: '我已经放了商品图' },
      { id: 'name', label: '我已经写了商品名' },
      { id: 'price', label: '我已经标了价格' },
      { id: 'btn', label: '我已经放了购买按钮' },
      { id: 'card', label: '卡片有圆角，并且有边框或阴影' },
      { id: 'hover', label: '按钮有悬停效果' },
      { id: 'space', label: '文字和边缘之间有留白' },
    ],
    starter: blankStarter,
    editable: ['html', 'css', 'js'],
    hints: [
      '先把卡片当成一个小盒子：上面放图，中间放名字和价格，下面放按钮。信息顺序比花样更重要。',
      '外观上至少处理圆角和边框/阴影。按钮的悬停需要单独写一种状态。内边距能避免文字贴边。',
    ],
    checks: ({ doc, win, code }) => {
      const img = qs(doc, 'img')
      const btn = qs(doc, 'button, a')
      const card = qs(doc, '.card, article, .product, div')
      const radius = Number.parseFloat(styleOf(win, card, 'border-radius')) || 0
      const shadow = styleOf(win, card, 'box-shadow')
      const border = Number.parseFloat(styleOf(win, card, 'border-top-width')) || 0
      const padding = Number.parseFloat(styleOf(win, card, 'padding-top')) || 0
      const text = doc.body.textContent ?? ''
      return [
        item('img', '有商品图片', Boolean(img) && (img?.getAttribute('src') ?? '').length > 0, '请放上商品图片。'),
        item('name', '有商品名称', Boolean(qs(doc, 'h1, h2, h3')) || text.trim().length > 4, '请写出商品名称。'),
        item('price', '页面上能看到价格', /¥|￥|元|\d+\.\d+|\d+/.test(text), '请标出价格。'),
        item('btn', '有购买相关按钮', Boolean(btn), '请放一个按钮或购买链接。'),
        item('look', '卡片有圆角，并且有边框或阴影', radius > 0 && (shadow !== 'none' || border > 0), '请给卡片加上圆角，以及边框或阴影。'),
        item('hover', '写了悬停效果', /:hover/.test(code.css), '请给按钮加上 :hover。'),
        item('space', '卡片有内边距', padding >= 8, '请给卡片加 padding，避免文字贴边。'),
      ]
    },
  },
  {
    id: 33,
    track: 'project',
    title: '简单购物车',
    goal: '做出能添加商品、显示数量和总价的简单购物车。',
    analogy: '像小卖部记账本：顾客每拿一件货，本子上就多一笔，最后能算出一共多少钱。',
    explanation: [
      '这是最后一关综合练习，会用到 HTML 结构、CSS 打扮和 JavaScript 互动。',
      '页面上至少准备 2 个商品，每个商品都能加入购物车。',
      '购物车要能看到已选商品、数量，以及总价。',
      '如果愿意，还可以做删除功能，或用 localStorage 记住购物车。',
      '没有参考代码。先让功能跑通，再慢慢变好看。',
    ],
    vocab: [
      { term: 'cart / 购物车', meaning: '暂时存放想买商品的地方' },
      { term: 'total / 总价', meaning: '全部商品加起来的钱' },
      { term: 'quantity / 数量', meaning: '买了几件' },
    ],
    requirements: [
      '至少展示 2 个商品，每个商品有名称和价格。',
      '每个商品都有“加入购物车”按钮。',
      '点击后，购物车区域能看到对应商品。',
      '能显示商品数量或购物车件数。',
      '能显示总价，并且总价会跟着变化。',
      '页面结构清楚，并用 CSS 做过基本排版。',
      '鼓励实现删除商品；这是加分项，自动检查时如果没有删除也可以先过基础关。',
    ],
    checklist: [
      { id: 'goods', label: '我已经放了至少 2 个商品' },
      { id: 'add', label: '每个商品都能加入购物车' },
      { id: 'list', label: '购物车能显示已选商品' },
      { id: 'count', label: '我能看到数量或件数' },
      { id: 'total', label: '总价会跟着变化' },
      { id: 'style', label: '我已经做了基本排版' },
      { id: 'remove', label: '加分项：我做了删除功能' },
    ],
    starter: blankStarter,
    editable: ['html', 'css', 'js'],
    hints: [
      '先想清楚三块地方：货架、购物车清单、结账总价。点击加入时，清单和总价都要跟着变。',
      '商品数据可以放进数组或对象。用点击事件把商品加进购物车，再重新计算总价并显示出来。',
    ],
    checks: ({ doc, code }) => {
      const buttons = qsa(doc, 'button')
      const text = doc.body.textContent ?? ''
      const hasPrice = (text.match(/\d+/g) ?? []).length >= 2
      return [
        item('goods', '页面上至少有两个商品相关信息', hasPrice && text.length > 8, '请至少展示 2 个带价格的商品。'),
        item('buttons', '有加入购物车的按钮', buttons.length >= 2, '请给商品准备加入购物车的按钮。'),
        item('js', '写了 JavaScript 互动', code.js.replace(/\/\/.*$/gm, '').trim().length > 20, '购物车需要 JavaScript 才能点起来。'),
        item('cart', '页面上有购物车或清单区域', /购物车|清单|已选|cart/i.test(text) || Boolean(qs(doc, '#cart, .cart, ul')), '请准备一个显示已选商品的区域。'),
        item('total', '页面上有总价或合计', /总价|合计|总计|一共/.test(text), '请显示总价或合计。'),
      ]
    },
  },
  {
    id: 99,
    track: 'project',
    title: '待办清单应用',
    goal: '独立完成一个可以添加、完成和删除的待办清单。',
    analogy: '像一本随身备忘录：写下要做的事，做完就勾掉，不需要的就撕掉。',
    explanation: [
      '这一关没有参考代码。请根据需求和检查清单自己完成。',
      '建议先做出添加功能，再补完成状态和删除。',
      '如果愿意，还可以用 localStorage 记住清单。',
    ],
    vocab: [
      { term: 'todo', meaning: '待办事项' },
      { term: 'complete / 完成', meaning: '把事项标成已做完' },
    ],
    requirements: [
      '有输入框和添加按钮。',
      '点击添加后，新待办出现在列表里。',
      '每条待办可以标记为完成。',
      '每条待办可以删除。',
      '空输入时不要添加空白项。',
      '页面有基本排版，文字不贴边。',
      '加分项：刷新后仍能看到原来的待办。',
    ],
    checklist: [
      { id: 'input', label: '我已经做了输入框和添加按钮' },
      { id: 'add', label: '我能把新待办加进列表' },
      { id: 'done', label: '我能把待办标成完成' },
      { id: 'remove', label: '我能删除待办' },
      { id: 'empty', label: '空白内容不会被加进去' },
      { id: 'style', label: '我已经做了基本排版' },
      { id: 'save', label: '加分项：我做了本地保存' },
    ],
    starter: blankStarter,
    editable: ['html', 'css', 'js'],
    hints: [
      '先保证“写下一件事，列表里就多一行”。完成和删除可以等添加跑通后再做。',
      '列表项可以用 createElement 创建。完成状态可以切换 class，删除可以移除节点。',
    ],
    checks: ({ doc, code }) => {
      const text = doc.body.textContent ?? ''
      return [
        item('input', '有输入框', Boolean(qs(doc, 'input')), '请放一个输入框。'),
        item('button', '有添加按钮', Boolean(qs(doc, 'button')), '请放添加按钮。'),
        item('list', '有列表区域', Boolean(qs(doc, 'ul, ol, #list, .list')), '请准备待办列表。'),
        item('js', '写了互动脚本', code.js.replace(/\/\/.*$/gm, '').trim().length > 20, '待办应用需要 JavaScript。'),
        item('words', '页面能看出这是待办清单', /待办|todo|清单/i.test(text) || Boolean(qs(doc, 'input')), '请让页面主题清楚。'),
      ]
    },
  },
  {
    id: 100,
    track: 'project',
    title: '模拟接口数据看板',
    goal: '独立完成一个从内置模拟接口读取数据并展示的看板。',
    analogy: '像教室门口的电子屏：先显示加载中，数据到了再列出今天的商品和价格。',
    explanation: [
      '这一关没有参考代码。预览页里已经内置了离线模拟接口。',
      '可以用 GET /api/fruits 或 /api/goods 获取列表。',
      '请自己处理加载中、成功和失败三种状态。',
    ],
    vocab: [
      { term: 'dashboard / 看板', meaning: '集中展示数据的页面' },
      { term: 'fetch', meaning: '请求数据' },
    ],
    requirements: [
      '页面有标题，说明这是数据看板。',
      '使用 fetch 请求内置模拟接口。',
      '请求过程中有加载中提示。',
      '成功后把至少 3 条数据渲染到页面。',
      '失败时有错误提示。可以故意请求 /api/boom 来自测。',
      '提供重新加载或重试按钮。',
      '用 CSS 做出基本的卡片或表格排版。',
    ],
    checklist: [
      { id: 'title', label: '我已经写了看板标题' },
      { id: 'fetch', label: '我已经用 fetch 请求模拟接口' },
      { id: 'loading', label: '我做了加载中提示' },
      { id: 'render', label: '成功后能渲染多条数据' },
      { id: 'error', label: '失败时有错误提示' },
      { id: 'retry', label: '我做了重试或重新加载' },
      { id: 'style', label: '我已经做了基本排版' },
    ],
    starter: blankStarter,
    editable: ['html', 'css', 'js'],
    hints: [
      '先把三种状态想清楚：正在加载、加载成功、加载失败。页面同一时间只突出其中一种。',
      '成功后把返回的数组渲染成列表或卡片。重试按钮可以再次调用同一个请求函数。模拟地址可以用 /api/fruits。',
    ],
    checks: ({ doc, code }) => {
      const text = doc.body.textContent ?? ''
      return [
        item('title', '有看板标题', Boolean(qs(doc, 'h1, h2')) || /看板|数据/.test(text), '请写上看板标题。'),
        item('fetch', '使用了 fetch', /fetch\s*\(/.test(code.js), '请使用 fetch 请求模拟接口。'),
        item('retry', '有重新加载或重试按钮', qsa(doc, 'button').length >= 1, '请提供重试或重新加载按钮。'),
        item('area', '有展示数据的区域', Boolean(qs(doc, 'ul, table, .list, #list, .board')), '请准备展示数据的区域。'),
      ]
    },
  },
]
