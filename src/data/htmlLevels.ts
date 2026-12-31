import type { Level } from '../types'
import { item, qsa, qs, textOf } from '../lib/checks'

const emptyCss = '/* 这一关先专注 HTML，CSS 可以先空着 */\n'
const emptyJs = '// 这一关先专注 HTML，JavaScript 可以先空着\n'

// HTML 第 1–10 关：从标题段落一路练到迷你卡片
export const htmlLevels: Level[] = [
  {
    id: 1,
    track: 'html',
    title: '标题和段落',
    goal: '学会用 h1 写出大标题，用 p 写出一段说明文字。',
    analogy:
      '把网页想成一张作文纸：h1 像作文题目，字最大；p 像正文段落，一句一句往下写。',
    explanation: [
      'HTML 是网页的骨架。浏览器看到标签，就知道哪里是标题、哪里是段落。',
      '标签通常成对出现：前面是开始标签，后面是结束标签。结束标签多一个斜杠 /。',
      '这一关请你写出一个大标题，再写一段自我介绍或随便一句完整的话。',
      '和 C / Python 比一比：C 用 printf 打印文字，Python 用 print；网页里则是把文字放进标签，让浏览器负责显示。',
    ],
    vocab: [
      { term: 'HTML', meaning: '超文本标记语言，用来描述网页结构' },
      { term: 'h1', meaning: 'heading 1，一级大标题' },
      { term: 'p', meaning: 'paragraph，段落' },
      { term: 'tag / 标签', meaning: '用尖括号包起来的记号，比如 <p>' },
    ],
    starter: {
      html: '<!-- 在下面写出你的 HTML。注释不会显示在页面上。 -->\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '先想作文纸：最上面要有题目，题目下面要有一段话。页面上至少要能看到这两块文字。',
      '大标题用 <h1>文字</h1>，段落用 <p>文字</p>。注意结束标签里有斜杠。',
    ],
    solution: {
      html: '<h1>我开始学网页了</h1>\n<p>我以前学过 C 和一点 Python，现在来练习 HTML。</p>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => {
      const h1 = qs(doc, 'h1')
      const p = qs(doc, 'p')
      return [
        item('h1', '页面里有 h1 大标题', Boolean(h1), '还没有找到 <h1>。大标题要写成 <h1>标题文字</h1>。'),
        item('h1-text', '大标题里有文字', textOf(h1).length > 0, 'h1 标签在，但里面是空的。请写上标题文字。'),
        item('p', '页面里有 p 段落', Boolean(p), '还没有找到 <p>。段落要写成 <p>一段话</p>。'),
        item('p-text', '段落里有文字', textOf(p).length > 0, 'p 标签在，但里面是空的。请写上一句完整的话。'),
      ]
    },
  },
  {
    id: 2,
    track: 'html',
    title: '强调和换行',
    goal: '用 strong 表示重点，用 em 表示语气强调，用 br 换到下一行。',
    analogy:
      '写作文时，重点词可以加粗，语气词可以倾斜；写到一半想另起一行，就像按了回车。',
    explanation: [
      'strong 表示“这段话很重要”，浏览器通常会加粗。',
      'em 表示“这里要加重语气”，浏览器通常会变成斜体。',
      'br 是换行标签，它比较特别：只有开始，没有结束。写一个 <br> 就会跳到下一行。',
      '这一关请在一段话里同时用上这三种标签。',
    ],
    vocab: [
      { term: 'strong', meaning: '重要，通常显示为加粗' },
      { term: 'em', meaning: 'emphasis，强调语气，通常显示为斜体' },
      { term: 'br', meaning: 'break，换行' },
    ],
    starter: {
      html: '<!-- 请写出一段话，里面要有重点、语气强调，并且换一行 -->\n<p>今天开始练习网页。</p>\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '先保留一段完整的话，再挑一个词表示“很重要”，挑另一个词表示“语气加重”，最后让某句话换到下一行。',
      '加粗重点用 <strong>文字</strong>，语气强调用 <em>文字</em>，换行写一个 <br> 即可。',
    ],
    solution: {
      html: '<p>网页里的<strong>重点</strong>可以加粗，<em>语气</em>也可以轻轻强调。<br>这是换行后的下一句。</p>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => [
      item('strong', '用了 strong 标出重点', Boolean(qs(doc, 'strong')) && textOf(qs(doc, 'strong')).length > 0, '还没有带文字的 <strong>。'),
      item('em', '用了 em 表示语气强调', Boolean(qs(doc, 'em')) && textOf(qs(doc, 'em')).length > 0, '还没有带文字的 <em>。'),
      item('br', '用了 br 换行', Boolean(qs(doc, 'br')), '还没有找到 <br>。换行标签不用写结束标签。'),
    ],
  },
  {
    id: 3,
    track: 'html',
    title: '超链接',
    goal: '用 a 标签做出可以点击跳转的链接。',
    analogy: '链接就像门牌上的“由此进入”。文字是门牌，href 是门后面真正要去的地址。',
    explanation: [
      'a 来自 anchor，意思是锚点，网页里用来做链接。',
      'href 是链接要去的地址，就像快递单上的收件地址。',
      '链接中间的文字是给同学看的，地址是给浏览器看的。',
      '请做一个链接，文字清楚，并且 href 指向一个真实网址，比如 https://www.baidu.com 。',
    ],
    vocab: [
      { term: 'a', meaning: 'anchor，链接标签' },
      { term: 'href', meaning: 'hypertext reference，链接地址' },
      { term: 'https', meaning: '安全的网址开头' },
    ],
    starter: {
      html: '<!-- 请做一个可以点击的链接 -->\n<p>我想去一个网站看看。</p>\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '链接至少要有两样东西：给人看的文字，以及浏览器要打开的地址。',
      '写法骨架是 <a href="网址">链接文字</a>。网址建议以 https:// 开头。',
    ],
    solution: {
      html: '<p>我想去一个网站看看。</p>\n<a href="https://www.baidu.com">打开百度首页</a>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => {
      const links = qsa(doc, 'a')
      const withHref = links.find((a) => (a.getAttribute('href') ?? '').trim().length > 0)
      const href = withHref?.getAttribute('href') ?? ''
      return [
        item('a', '页面里有 a 链接', links.length > 0, '还没有找到 <a> 标签。'),
        item('a-text', '链接上有可以看懂的文字', textOf(withHref ?? links[0] ?? null).length > 0, '链接文字是空的，请在 <a> 和 </a> 中间写字。'),
        item('href', '链接写了 href 地址', Boolean(withHref), '还没有给链接加上 href。'),
        item('href-url', 'href 看起来像一个网址或路径', /^(https?:\/\/|\/|\.\/|#)/.test(href), 'href 请写成网址，例如 https://www.baidu.com 。'),
      ]
    },
  },
  {
    id: 4,
    track: 'html',
    title: '插入图片',
    goal: '用 img 插入一张图片，并写好 alt 替代文字。',
    analogy: 'img 像相框。src 告诉相框照片放在哪，alt 是照片下面的说明：万一照片加载失败，还能看到这句话。',
    explanation: [
      'img 也是单标签，没有结束标签。',
      'src 是图片地址。本站准备了一张示例图，地址是 ./sample-photo.svg 。',
      'alt 是替代文字，对看不清图片的同学也很重要。',
      '请插入这张示例图，并写一句中文 alt。',
    ],
    vocab: [
      { term: 'img', meaning: 'image，图片' },
      { term: 'src', meaning: 'source，来源地址' },
      { term: 'alt', meaning: 'alternative，替代文字' },
    ],
    starter: {
      html: '<!-- 示例图片地址：./sample-photo.svg -->\n<p>下面请放一张图。</p>\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '图片标签要说清楚两件事：图从哪里来，以及图的意思是什么。',
      '可以写成 <img src="./sample-photo.svg" alt="一句中文说明">。注意 img 没有结束标签。',
    ],
    solution: {
      html: '<p>下面请放一张图。</p>\n<img src="./sample-photo.svg" alt="蓝天、太阳和青山的示例风景">\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => {
      const img = qs(doc, 'img')
      const src = img?.getAttribute('src') ?? ''
      const alt = img?.getAttribute('alt') ?? ''
      return [
        item('img', '页面里有 img 图片', Boolean(img), '还没有找到 <img>。'),
        item('src', '图片写了 src 地址', src.trim().length > 0, 'img 还没有 src。可以试试 ./sample-photo.svg 。'),
        item('alt', '图片写了 alt 替代文字', alt.trim().length > 0, '请给图片加上 alt，用中文说明图里有什么。'),
      ]
    },
  },
  {
    id: 5,
    track: 'html',
    title: '有序和无序列表',
    goal: '用 ul 做无序列表，用 ol 做有序列表，每一项都放进 li。',
    analogy: 'ul 像购物清单，前面是小圆点；ol 像比赛名次，前面是 1、2、3。li 就是清单上的每一行。',
    explanation: [
      'ul 是 unordered list，不强调顺序。',
      'ol 是 ordered list，会自动排出 1、2、3。',
      'li 是 list item，列表里的每一项。',
      '请各做一个列表，每个列表至少两项。',
    ],
    vocab: [
      { term: 'ul', meaning: '无序列表' },
      { term: 'ol', meaning: '有序列表' },
      { term: 'li', meaning: '列表中的一项' },
    ],
    starter: {
      html: '<!-- 请分别写出一个无序列表和一个有序列表 -->\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '想一想：哪些东西没有先后之分，哪些东西必须排出第一第二。两种列表都要有，而且不能只有一项。',
      '无序列表外壳是 <ul>，有序列表外壳是 <ol>，里面每一项都写成 <li>内容</li>。',
    ],
    solution: {
      html: '<ul>\n  <li>苹果</li>\n  <li>香蕉</li>\n</ul>\n<ol>\n  <li>起床</li>\n  <li>刷牙</li>\n  <li>出门</li>\n</ol>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => {
      const ulItems = qsa(doc, 'ul li')
      const olItems = qsa(doc, 'ol li')
      return [
        item('ul', '有一个 ul 无序列表', Boolean(qs(doc, 'ul')), '还没有 <ul>。'),
        item('ul-li', '无序列表至少有两项', ulItems.length >= 2, 'ul 里面至少要有两个 <li>。'),
        item('ol', '有一个 ol 有序列表', Boolean(qs(doc, 'ol')), '还没有 <ol>。'),
        item('ol-li', '有序列表至少有两项', olItems.length >= 2, 'ol 里面至少要有两个 <li>。'),
      ]
    },
  },
  {
    id: 6,
    track: 'html',
    title: '表格',
    goal: '用 table、tr、th、td 做出一张简单表格。',
    analogy: '表格像课程表：table 是整张表，tr 是一行，th 是表头格子，td 是普通格子。',
    explanation: [
      '先写 table，再一行一行写 tr。',
      '第一行常常放 th，用来写“姓名”“分数”这种栏目名。',
      '后面的行用 td 填具体内容。',
      '请做一张至少两列、两行的小表格。',
    ],
    vocab: [
      { term: 'table', meaning: '表格' },
      { term: 'tr', meaning: 'table row，表格中的一行' },
      { term: 'th', meaning: 'table header，表头单元格' },
      { term: 'td', meaning: 'table data，普通单元格' },
    ],
    starter: {
      html: '<!-- 请做一张简单表格，比如成绩表或课程表 -->\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '先画出格子纸：要有表头，也要有具体数据。至少两行，这样才看得出“一行一行”。',
      '结构是 table 包着 tr，第一行里放 th，后面的行里放 td。',
    ],
    solution: {
      html: '<table>\n  <tr>\n    <th>姓名</th>\n    <th>分数</th>\n  </tr>\n  <tr>\n    <td>小明</td>\n    <td>90</td>\n  </tr>\n</table>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => [
      item('table', '页面里有 table', Boolean(qs(doc, 'table')), '还没有 <table>。'),
      item('tr', '表格至少有两行 tr', qsa(doc, 'table tr').length >= 2, '请至少写两行 <tr>。'),
      item('th', '有 th 表头单元格', qsa(doc, 'th').length >= 1, '第一行可以用 <th> 写栏目名。'),
      item('td', '有 td 普通单元格', qsa(doc, 'td').length >= 1, '请用 <td> 填上具体内容。'),
    ],
  },
  {
    id: 7,
    track: 'html',
    title: '表单和输入框',
    goal: '用 form、input、button 做出可以填写的小表单。',
    analogy: '表单像食堂窗口的点菜单：form 是整张单子，input 是填写栏，button 是“提交”按钮。',
    explanation: [
      'form 把相关的输入框和按钮包在一起。',
      'input 用来输入文字。常见写法是 <input type="text">。',
      'button 是按钮，上面的文字告诉同学点了会发生什么。',
      '请做一个包含输入框和按钮的表单。',
    ],
    vocab: [
      { term: 'form', meaning: '表单' },
      { term: 'input', meaning: '输入框' },
      { term: 'button', meaning: '按钮' },
      { term: 'type', meaning: '类型，比如 text 表示文本' },
    ],
    starter: {
      html: '<!-- 请做一个可以填写名字的小表单 -->\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '想象你在窗口填表：要有一张表、一个能写字的空，以及一个确认按钮。',
      '可以用 <form> 包住 <input> 和 <button>。输入框记得写 type="text"。',
    ],
    solution: {
      html: '<form>\n  <input type="text" placeholder="请输入名字">\n  <button type="submit">提交</button>\n</form>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => [
      item('form', '页面里有 form 表单', Boolean(qs(doc, 'form')), '还没有 <form>。'),
      item('input', '表单里有 input 输入框', Boolean(qs(doc, 'form input, input')), '还没有 <input>。'),
      item('button', '有 button 按钮', Boolean(qs(doc, 'button')) && textOf(qs(doc, 'button')).length > 0, '请放一个带文字的 <button>。'),
    ],
  },
  {
    id: 8,
    track: 'html',
    title: '语义化布局',
    goal: '用 header、main、footer 把页面分成顶部、中间和底部。',
    analogy: '一份报纸：header 是报头，main 是正文新闻，footer 是页脚的版权和联系方式。',
    explanation: [
      '语义化就是让标签本身说出“这块是干什么的”。',
      'header 放网站标题或导航。',
      'main 放页面最主要的内容，一个页面通常只有一个 main。',
      'footer 放底部说明。请把这三块都写出来，并且每块都有文字。',
    ],
    vocab: [
      { term: 'header', meaning: '页头、顶部区域' },
      { term: 'main', meaning: '主要内容' },
      { term: 'footer', meaning: '页脚、底部区域' },
      { term: 'semantic / 语义化', meaning: '标签名字能说明用途' },
    ],
    starter: {
      html: '<!-- 请把页面分成顶部、中间、底部三块 -->\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '先按报纸来分区：上面是报头，中间是正文，下面是页脚。三块都要能看见字。',
      '三个标签分别是 <header>、<main>、<footer>，记得写结束标签。',
    ],
    solution: {
      html: '<header>前端闯关练习站</header>\n<main>这里是今天的学习内容。</main>\n<footer>练习使人进步</footer>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => [
      item('header', '有 header 且里面有文字', textOf(qs(doc, 'header')).length > 0, '请添加带文字的 <header>。'),
      item('main', '有 main 且里面有文字', textOf(qs(doc, 'main')).length > 0, '请添加带文字的 <main>。'),
      item('footer', '有 footer 且里面有文字', textOf(qs(doc, 'footer')).length > 0, '请添加带文字的 <footer>。'),
    ],
  },
  {
    id: 9,
    track: 'html',
    title: '容器和属性',
    goal: '认识 div、span，并学会给标签加上 class 和 id。',
    analogy: 'div 像一个大收纳盒，span 像盒子里贴的小标签。class 是“同一类东西的队服”，id 是“独一无二的学号”。',
    explanation: [
      'div 是块级容器，常用来把一块内容包起来。',
      'span 是行内容器，常用来包住一小段文字。',
      'class 可以重复使用，方便以后用 CSS 一起打扮。',
      'id 在一个页面里最好只出现一次。请做出带 class 的 div，以及带 id 的 span。',
    ],
    vocab: [
      { term: 'div', meaning: 'division，块级容器' },
      { term: 'span', meaning: '一小段行内容器' },
      { term: 'class', meaning: '类别名，可以重复' },
      { term: 'id', meaning: '身份编号，通常唯一' },
      { term: 'attribute / 属性', meaning: '写在开始标签里的额外信息' },
    ],
    starter: {
      html: '<!-- 请做一个带 class 的盒子，里面放一个带 id 的小标签 -->\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '先准备一个大盒子装内容，再在里面放一个小小的记号。大盒子用类别名，小记号用唯一编号。',
      '属性写在开始标签里，例如 class="名字" 或 id="名字"。div 和 span 都要有结束标签。',
    ],
    solution: {
      html: '<div class="card">\n  今日身份：<span id="role">新手学员</span>\n</div>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => {
      const div = qs(doc, 'div[class]')
      const span = qs(doc, 'span[id]')
      return [
        item('div', '有带 class 的 div', Boolean(div), '请写一个带 class 的 <div>。'),
        item('div-text', '这个 div 里有内容', textOf(div).length > 0, 'div 里面还是空的。'),
        item('span', '有带 id 的 span', Boolean(span), '请写一个带 id 的 <span>。'),
        item('span-text', '这个 span 里有文字', textOf(span).length > 0, 'span 里面请写上文字。'),
      ]
    },
  },
  {
    id: 10,
    track: 'html',
    title: 'HTML 迷你卡片',
    goal: '把标题、图片、段落和链接组合进一张简单卡片。',
    analogy: '像做一张纸质名片：上面有名字，中间有照片和介绍，下面有“了解更多”。',
    explanation: [
      '这一关是 HTML 阶段的小综合，不再只练一个标签。',
      '请用一个带 class 的容器把内容包起来。',
      '卡片里至少要有：一个标题、一张图片、一段介绍、一个链接。',
      '图片仍可使用 ./sample-photo.svg 。先把结构写对，好看不好看留给后面的 CSS。',
    ],
    vocab: [
      { term: 'card / 卡片', meaning: '一块独立的内容区域' },
      { term: 'h2', meaning: '二级标题，比 h1 小一点' },
      { term: '组合', meaning: '把前面学过的标签放到一起用' },
    ],
    starter: {
      html: '<!-- 请组合出一张迷你卡片：标题、图片、介绍、链接 -->\n',
      css: emptyCss,
      js: emptyJs,
    },
    editable: ['html'],
    hints: [
      '先准备一个容器当卡片外壳，再按“名字 → 照片 → 介绍 → 链接”的顺序往里放。',
      '标题可用 h1 或 h2，图片用 img，介绍用 p，跳转用 a。外壳建议用带 class 的 div。',
    ],
    solution: {
      html: '<div class="card">\n  <h2>小猫名片</h2>\n  <img src="./sample-photo.svg" alt="示例风景图，当作小猫的照片">\n  <p>一只爱晒太阳的小猫，正在学习晒网页。</p>\n  <a href="https://example.com">了解更多</a>\n</div>\n',
      css: emptyCss,
      js: emptyJs,
    },
    checks: ({ doc }) => {
      const card = qs(doc, 'div[class], article, section')
      const heading = qs(doc, 'h1, h2, h3')
      const img = qs(doc, 'img')
      const p = qs(doc, 'p')
      const a = qs(doc, 'a')
      return [
        item('card', '有一个卡片容器', Boolean(card), '请用带 class 的 div（或 article / section）把内容包起来。'),
        item('heading', '卡片里有标题', textOf(heading).length > 0, '请加上 h1 或 h2 标题。'),
        item('img', '卡片里有带 alt 的图片', Boolean(img) && (img?.getAttribute('alt') ?? '').trim().length > 0, '请插入图片，并写好 alt。'),
        item('p', '卡片里有介绍段落', textOf(p).length > 0, '请写一段介绍文字。'),
        item('a', '卡片里有链接', Boolean(a) && (a?.getAttribute('href') ?? '').trim().length > 0, '请加上带 href 的链接。'),
      ]
    },
  },
]
