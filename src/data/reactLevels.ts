import { practice } from './levelKit'
import { item, qs, qsa, wait } from '../lib/checks'
import { hasTypeMark, syntaxErrorOf } from '../lib/transpile'
import type { CheckItem } from '../types'

function reactBase(code: string, marks: Array<[string, string, RegExp]> = []): CheckItem[] {
  const syntax = syntaxErrorOf(code, 'react')
  return [
    item('syntax', 'React / JSX 语法可以通过检查', !syntax, syntax ? `语法有问题：${syntax}` : ''),
    ...marks.map(([id, label, pattern]) =>
      item(id, label, hasTypeMark(code, pattern), `还没有看到要求的写法：${label}`),
    ),
  ]
}

const rootHtml = '<div id="root"></div>\n'

// React 入门：第 121–140 关
export const reactLevels = [
  practice({
    id: 121,
    track: 'react',
    title: 'JSX 和花括号',
    goal: '用 JSX 写出标签，并用花括号插入变量。',
    analogy: 'JSX 像在网页草稿里直接画标签。花括号像填空：把 JavaScript 的结果填进句子里。',
    explanation: [
      '练习站已经准备好 React，你可以直接写 JSX。',
      '请把一个变量显示到页面上，并挂到 #root。',
    ],
    vocab: [
      { term: 'JSX', meaning: '可以在 JS 里写标签的语法' },
      { term: 'expression / 表达式', meaning: '花括号里能算出结果的代码' },
    ],
    html: rootHtml,
    js: '// 请用 JSX 渲染一句话\n',
    editable: ['js'],
    hints: ['先准备一个名字，再把它填进标签文字里，最后挂到页面的根节点上。', '插入变量用花括号。挂载可以用 createRoot。'],
    solutionJs:
      'const name = "小宁";\nfunction App() {\n  return <h1>你好，{name}</h1>;\n}\ncreateRoot(document.getElementById("root")).render(<App />);\n',
    checks: ({ doc, code }) => [
      ...reactBase(code.js, [['jsx', '使用了 JSX 标签', /<[A-Za-z]/], ['brace', '使用了花括号插值', /\{[^}]+\}/]]),
      item('show', '页面显示了插入后的文字', /小宁|你好/.test((qs(doc, "#root")?.textContent ?? "")), '请把内容渲染到页面。'),
    ],
  }),
  practice({
    id: 122,
    track: 'react',
    title: '第一个函数组件',
    goal: '写出一个返回界面的函数组件。',
    analogy: '函数组件像一张名片模板：调用一次，就印出一块界面。',
    explanation: ['组件名要用大写开头。', '请写一个组件并渲染出来。'],
    vocab: [{ term: 'component / 组件', meaning: '可重复使用的界面积木' }],
    html: rootHtml,
    js: '// 请写一个函数组件\n',
    editable: ['js'],
    hints: ['不要把所有标签都堆在最外层。先做成一个有名字的积木，再把它放到页面上。', '组件就是一个返回 JSX 的函数，名字通常大写开头。'],
    solutionJs:
      'function Welcome() {\n  return <p>欢迎来到 React 练习</p>;\n}\ncreateRoot(document.getElementById("root")).render(<Welcome />);\n',
    checks: ({ doc, code }) => [
      ...reactBase(code.js, [['comp', '定义了大写开头的组件', /function\s+[A-Z]\w*/]]),
      item('show', '组件内容已出现', ((qs(doc, "#root")?.textContent ?? "")).includes('欢迎'), '请渲染组件。'),
    ],
  }),
  practice({
    id: 123,
    track: 'react',
    title: '读取 props',
    goal: '给组件传入 props，并在里面读出来。',
    analogy: 'props 像家长递给孩子的便当盒：外面放什么，里面就吃什么。',
    explanation: ['父组件通过属性传值，子组件用 props 读取。', '请渲染出传入的名字。'],
    vocab: [{ term: 'props', meaning: '传给组件的参数' }],
    html: rootHtml,
    js: '// 请通过 props 传递名字\n',
    editable: ['js'],
    hints: ['名字不要写死在子组件里。让外面传进去，里面再读出来。', '子组件可以接收 props，再用 props.名字 读取。'],
    solutionJs:
      'function Hello(props) {\n  return <p>你好，{props.name}</p>;\n}\ncreateRoot(document.getElementById("root")).render(<Hello name="小宁" />);\n',
    checks: ({ doc, code }) => [
      ...reactBase(code.js, [['props', '使用了 props', /props/]]),
      item('show', '传入的名字已显示', ((qs(doc, "#root")?.textContent ?? "")).includes('小宁'), '请把 props 显示出来。'),
    ],
  }),
  practice({
    id: 124,
    track: 'react',
    title: '解构 props',
    goal: '用解构直接取出 props 里的字段。',
    analogy: '解构像拆快递：不用每次都写 props.name，打开盒子直接拿出 name。',
    explanation: ['可以写成 function Hello({ name })。', '请用解构读取 props 并显示。'],
    vocab: [{ term: 'destructure / 解构', meaning: '按名字直接取出字段' }],
    html: rootHtml,
    js: '// 请解构 props\n',
    editable: ['js'],
    hints: ['参数列表里就可以把需要的字段拆出来，后面直接用这个名字。', '解构写法是花括号包住字段名。'],
    solutionJs:
      'function Hello({ name }) {\n  return <p>你好，{name}</p>;\n}\ncreateRoot(document.getElementById("root")).render(<Hello name="阿宁" />);\n',
    checks: ({ doc, code }) => [
      ...reactBase(code.js, [['dest', '解构了 props', /function\s+[A-Z]\w*\s*\(\s*\{/]]),
      item('show', '解构后的内容已显示', ((qs(doc, "#root")?.textContent ?? "")).includes('阿宁'), '请显示名字。'),
    ],
  }),
  practice({
    id: 125,
    track: 'react',
    title: '条件渲染',
    goal: '用 && 或三元表达式按条件显示内容。',
    analogy: '像看天气决定带不带伞：条件成立才显示那一块界面。',
    explanation: ['请根据一个布尔值，显示“已登录”或“未登录”。'],
    vocab: [
      { term: '&&', meaning: '前面为真才显示后面' },
      { term: 'ternary / 三元表达式', meaning: '条件 ? 真结果 : 假结果' },
    ],
    html: rootHtml,
    js: '// 请做条件渲染\n',
    editable: ['js'],
    hints: ['页面上不要永远只显示一种结果。让一个真假值决定最终文字。', '可以用 && 或问号冒号。'],
    solutionJs:
      'function Status() {\n  const loggedIn = true;\n  return <p>{loggedIn ? "已登录" : "未登录"}</p>;\n}\ncreateRoot(document.getElementById("root")).render(<Status />);\n',
    checks: ({ doc, code }) => [
      ...reactBase(code.js, [['cond', '使用了条件渲染', /\?|&&/]]),
      item('show', '条件结果已显示', /已登录|未登录/.test((qs(doc, "#root")?.textContent ?? "")), '请显示条件结果。'),
    ],
  }),
  practice({
    id: 126,
    track: 'react',
    title: '列表渲染和 key',
    goal: '用 map 渲染列表，并给每项加上 key。',
    analogy: 'map 像按名单点名发卡片。key 像学号，方便 React 认出谁是谁。',
    explanation: ['请把数组渲染成列表，每一项都有 key。'],
    vocab: [
      { term: 'map', meaning: '把数组变成一组界面' },
      { term: 'key', meaning: '列表项的稳定身份' },
    ],
    html: rootHtml,
    js: '// 请用 map 渲染列表\n',
    editable: ['js'],
    hints: ['不要手写三行重复标签。让数组自己变出列表，并给每项一个身份记号。', '列表渲染常用 map，身份记号写在 key 上。'],
    solutionJs:
      'function List() {\n  const fruits = ["苹果", "香蕉", "橙子"];\n  return <ul>{fruits.map(function (item) { return <li key={item}>{item}</li>; })}</ul>;\n}\ncreateRoot(document.getElementById("root")).render(<List />);\n',
    checks: ({ doc, code }) => [
      ...reactBase(code.js, [['map', '使用了 map', /\.map\s*\(/], ['key', '使用了 key', /\bkey=/]]),
      item('li', '列表至少有 3 项', qsa(doc, 'li').length >= 3, '请渲染列表。'),
    ],
  }),
  practice({
    id: 127,
    track: 'react',
    title: 'useState 计数器',
    goal: '用 useState 做一个可以加一的计数器。',
    analogy: 'useState 像组件自己的小黑板：数字写在上面，改了以后界面会跟着刷新。',
    explanation: ['请用 useState 保存数字，点击按钮后加一。'],
    vocab: [{ term: 'useState', meaning: '让组件记住会变化的数据' }],
    html: rootHtml,
    js: '// 请用 useState 做计数器\n',
    editable: ['js'],
    hints: ['数字不能只放在普通变量里，否则点击后界面不一定刷新。要用组件自己的状态。', '状态用 useState，更新用对应的修改函数。'],
    solutionJs:
      'function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={function () { setCount(count + 1); }}>当前：{count}</button>;\n}\ncreateRoot(document.getElementById("root")).render(<Counter />);\n',
    checks: async ({ doc, code }) => {
      const btn = qs(doc, 'button') as HTMLButtonElement | null
      btn?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['state', '使用了 useState', /useState\s*\(/]]),
        item('inc', '点击后数字变成 1', /1/.test((qs(doc, "#root")?.textContent ?? "")), '点击后计数应增加。'),
      ]
    },
  }),
  practice({
    id: 128,
    track: 'react',
    title: 'useState 开关',
    goal: '用布尔状态切换显示内容。',
    analogy: '像电灯开关：点一下亮，再点一下灭。',
    explanation: ['请用 true/false 状态切换一段文字的显示。'],
    vocab: [{ term: 'toggle / 切换', meaning: '在两种状态之间来回变' }],
    html: rootHtml,
    js: '// 请用布尔状态做开关\n',
    editable: ['js'],
    hints: ['准备一个真假状态。点击时把它反过来，界面跟着变。', '布尔状态也可以用 useState。'],
    solutionJs:
      'function Toggle() {\n  const [on, setOn] = useState(false);\n  return (\n    <div>\n      <button onClick={function () { setOn(!on); }}>切换</button>\n      <p>{on ? "灯亮了" : "灯灭了"}</p>\n    </div>\n  );\n}\ncreateRoot(document.getElementById("root")).render(<Toggle />);\n',
    checks: async ({ doc, code }) => {
      const before = (qs(doc, "#root")?.textContent ?? "")
      ;(qs(doc, 'button') as HTMLButtonElement | null)?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['state', '使用了 useState', /useState\s*\(/]]),
        item('toggle', '点击后文字发生变化', ((qs(doc, "#root")?.textContent ?? "")) !== before, '点击后应切换显示。'),
      ]
    },
  }),
  practice({
    id: 129,
    track: 'react',
    title: '受控输入框',
    goal: '用 value 和 onChange 做成受控输入框。',
    analogy: '受控输入框像老师盯着的答题卡：格子里写什么，状态里就同步记什么。',
    explanation: ['请让输入框的值来自 state，并在输入时更新。'],
    vocab: [
      { term: 'controlled / 受控', meaning: '输入内容由 state 管理' },
      { term: 'onChange', meaning: '内容变化时触发' },
    ],
    html: rootHtml,
    js: '// 请做受控输入框\n',
    editable: ['js'],
    hints: ['输入框显示什么，由状态说了算。用户每改一次，就更新状态。', '输入框用 value，变化时用 onChange。'],
    solutionJs:
      'function Form() {\n  const [text, setText] = useState("");\n  return (\n    <div>\n      <input value={text} onChange={function (event) { setText(event.target.value); }} />\n      <p>你输入了：{text}</p>\n    </div>\n  );\n}\ncreateRoot(document.getElementById("root")).render(<Form />);\n',
    checks: async ({ doc, code }) => {
      const input = qs(doc, 'input') as HTMLInputElement | null
      if (input) {
        input.value = '苹果'
        input.dispatchEvent(new Event('input', { bubbles: true }))
        input.dispatchEvent(new Event('change', { bubbles: true }))
      }
      await wait(80)
      return [
        ...reactBase(code.js, [['value', '使用了 value', /\bvalue=/], ['change', '使用了 onChange', /onChange=/]]),
        item('show', '输入内容同步到页面', ((qs(doc, "#root")?.textContent ?? "")).includes('苹果') || (qs(doc, 'input') as HTMLInputElement | null)?.value === '苹果', '请让输入内容显示出来。'),
      ]
    },
  }),
  practice({
    id: 130,
    track: 'react',
    title: '数组状态增删',
    goal: '用 useState 保存数组，并实现添加或删除。',
    analogy: '数组状态像购物清单：可以往上加一项，也可以划掉一项，界面跟着变。',
    explanation: ['请用数组状态渲染列表，并提供添加按钮。'],
    vocab: [{ term: 'array state', meaning: '保存在状态里的数组' }],
    html: rootHtml,
    js: '// 请用状态管理列表\n',
    editable: ['js'],
    hints: ['列表数据放进状态。点击添加时，做出一份新数组再交回去。', '更新数组时常用展开运算符做出新数组。'],
    solutionJs:
      'function Todo() {\n  const [list, setList] = useState(["苹果"]);\n  return (\n    <div>\n      <button onClick={function () { setList([...list, "香蕉"]); }}>添加</button>\n      <ul>{list.map(function (item) { return <li key={item}>{item}</li>; })}</ul>\n    </div>\n  );\n}\ncreateRoot(document.getElementById("root")).render(<Todo />);\n',
    checks: async ({ doc, code }) => {
      const before = qsa(doc, 'li').length
      ;(qs(doc, 'button') as HTMLButtonElement | null)?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['state', '使用了 useState', /useState\s*\(/]]),
        item('add', '点击后列表变长', qsa(doc, 'li').length > before, '请实现添加。'),
      ]
    },
  }),
  practice({
    id: 131,
    track: 'react',
    title: '对象状态更新',
    goal: '更新对象状态时保留其他字段。',
    analogy: '对象状态像一张登记表：改年龄时，名字那一栏还要留着。',
    explanation: ['请用对象状态，点击后只更新其中一个字段。'],
    vocab: [{ term: 'object state', meaning: '保存在状态里的对象' }],
    html: rootHtml,
    js: '// 请更新对象状态\n',
    editable: ['js'],
    hints: ['不要直接改旧对象。复制一份，只改需要变的那一栏。', '复制对象可以用展开运算符。'],
    solutionJs:
      'function Profile() {\n  const [user, setUser] = useState({ name: "小宁", age: 18 });\n  return (\n    <div>\n      <button onClick={function () { setUser({ ...user, age: user.age + 1 }); }}>长大一岁</button>\n      <p>{user.name}：{user.age}</p>\n    </div>\n  );\n}\ncreateRoot(document.getElementById("root")).render(<Profile />);\n',
    checks: async ({ doc, code }) => {
      ;(qs(doc, 'button') as HTMLButtonElement | null)?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['spread', '更新对象时保留了其他字段', /\.\.\./]]),
        item('age', '点击后年龄发生变化', /19/.test((qs(doc, "#root")?.textContent ?? "")), '请更新对象中的年龄。'),
      ]
    },
  }),
  practice({
    id: 132,
    track: 'react',
    title: '带参数的事件处理',
    goal: '在点击时把参数传给处理函数。',
    analogy: '像点菜：每个按钮代表一道菜，点谁就把谁的名字传进去。',
    explanation: ['请做出两个按钮，点击后显示对应的名字。'],
    vocab: [{ term: 'handler / 处理函数', meaning: '事件发生时执行的函数' }],
    html: rootHtml,
    js: '// 请给事件处理传入参数\n',
    editable: ['js'],
    hints: ['不要为每个按钮复制一整段逻辑。点击时把对应的值传进去。', '可以在 onClick 里写一个会调用真正处理函数的小函数。'],
    solutionJs:
      'function Menu() {\n  const [text, setText] = useState("还没选");\n  function pick(name) { setText(name); }\n  return (\n    <div>\n      <button onClick={function () { pick("苹果"); }}>苹果</button>\n      <button onClick={function () { pick("香蕉"); }}>香蕉</button>\n      <p>{text}</p>\n    </div>\n  );\n}\ncreateRoot(document.getElementById("root")).render(<Menu />);\n',
    checks: async ({ doc }) => {
      const buttons = qsa(doc, 'button') as HTMLButtonElement[]
      buttons[1]?.click()
      await wait(80)
      return [item('pick', '点击后显示了对应参数', /香蕉/.test((qs(doc, "#root")?.textContent ?? "")), '点击第二个按钮后应显示对应名字。')]
    },
  }),
  practice({
    id: 133,
    track: 'react',
    title: '状态提升',
    goal: '把状态放到父组件，子组件通过回调通知父组件。',
    analogy: '像孩子把零花钱交给家长保管：真正记账的是家长，孩子只负责喊一声“我花了”。',
    explanation: ['请让子组件按钮调用父组件传来的函数，更新父组件状态。'],
    vocab: [{ term: 'lifting state up / 状态提升', meaning: '把共享状态放到共同的父组件' }],
    html: rootHtml,
    js: '// 请把状态放到父组件\n',
    editable: ['js'],
    hints: ['两个地方要共用的数据，不要各自藏一份。放到它们共同的上级。', '子组件通过 props 接收一个回调函数。'],
    solutionJs:
      'function Child({ onPick }) {\n  return <button onClick={function () { onPick("苹果"); }}>选择</button>;\n}\nfunction Parent() {\n  const [text, setText] = useState("未选择");\n  return <div><Child onPick={setText} /><p>{text}</p></div>;\n}\ncreateRoot(document.getElementById("root")).render(<Parent />);\n',
    checks: async ({ doc, code }) => {
      ;(qs(doc, 'button') as HTMLButtonElement | null)?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['cb', '子组件接收了回调', /onPick|props\./]]),
        item('show', '父组件状态已更新', /苹果/.test((qs(doc, "#root")?.textContent ?? "")), '点击后父组件应显示新结果。'),
      ]
    },
  }),
  practice({
    id: 134,
    track: 'react',
    title: 'children 包装卡片',
    goal: '用 children 做出可以包裹任意内容的卡片组件。',
    analogy: 'children 像相框：框是固定的，里面可以放照片，也可以放画。',
    explanation: ['请写一个 Card 组件，把传入的内容显示在卡片里。'],
    vocab: [{ term: 'children', meaning: '组件标签中间包着的内容' }],
    html: rootHtml,
    js: '// 请使用 children\n',
    editable: ['js'],
    hints: ['卡片外壳可以固定，里面的内容由外面决定。', '组件标签中间的内容会通过 children 传进来。'],
    solutionJs:
      'function Card({ children }) {\n  return <div className="card">{children}</div>;\n}\ncreateRoot(document.getElementById("root")).render(<Card><p>卡片内容</p></Card>);\n',
    checks: ({ doc, code }) => [
      ...reactBase(code.js, [['children', '使用了 children', /children/]]),
      item('show', '卡片内容已显示', ((qs(doc, "#root")?.textContent ?? "")).includes('卡片内容'), '请渲染 children。'),
    ],
  }),
  practice({
    id: 135,
    track: 'react',
    title: 'useEffect 修改标题',
    goal: '用 useEffect 在渲染后修改页面标题或文字。',
    analogy: 'useEffect 像界面画完之后再补做的一件事，比如把教室门牌换成新名字。',
    explanation: ['请在组件出现后，把结果写到页面上。'],
    vocab: [{ term: 'useEffect', meaning: '处理渲染之后的副作用' }],
    html: rootHtml,
    js: '// 请使用 useEffect\n',
    editable: ['js'],
    hints: ['有些事情不适合写在渲染过程中，而是等界面出来后再做。', '渲染后的动作可以放进 useEffect。'],
    solutionJs:
      'function Title() {\n  useEffect(function () {\n    document.title = "React 练习";\n    document.getElementById("root").setAttribute("data-ready", "yes");\n  }, []);\n  return <p>标题已准备</p>;\n}\ncreateRoot(document.getElementById("root")).render(<Title />);\n',
    checks: async ({ doc, code }) => {
      await wait(80)
      return [
        ...reactBase(code.js, [['effect', '使用了 useEffect', /useEffect\s*\(/]]),
        item('show', '副作用已经执行', doc.title === 'React 练习' || Boolean(qs(doc, '[data-ready]')), '请在副作用里更新页面。'),
      ]
    },
  }),
  practice({
    id: 136,
    track: 'react',
    title: '带依赖的 useEffect',
    goal: '让 useEffect 在某个状态变化时重新执行。',
    analogy: '依赖数组像闹钟条件：只有名单上的值变了，才重新做那件事。',
    explanation: ['请让 effect 依赖一个状态，并在状态变化后更新页面。'],
    vocab: [{ term: 'dependency / 依赖', meaning: 'effect 需要关注的值' }],
    html: rootHtml,
    js: '// 请给 useEffect 加上依赖\n',
    editable: ['js'],
    hints: ['不是每次都要重做副作用。只在关键数据变化时再执行。', '依赖写在 useEffect 的第二个参数数组里。'],
    solutionJs:
      'function Demo() {\n  const [count, setCount] = useState(0);\n  useEffect(function () {\n    document.title = "次数" + count;\n  }, [count]);\n  return <button onClick={function () { setCount(count + 1); }}>次数：{count}</button>;\n}\ncreateRoot(document.getElementById("root")).render(<Demo />);\n',
    checks: async ({ doc, code }) => {
      ;(qs(doc, 'button') as HTMLButtonElement | null)?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['dep', 'useEffect 写了依赖数组', /useEffect\([\s\S]*\[/]]),
        item('title', '状态变化后标题已更新', /1/.test(doc.title) || /1/.test((qs(doc, "#root")?.textContent ?? "")), '请让依赖变化后产生新结果。'),
      ]
    },
  }),
  practice({
    id: 137,
    track: 'react',
    title: '定时器清理',
    goal: '在 useEffect 里开启定时器，并在清理函数中关掉它。',
    analogy: '离开教室要关灯。组件不用定时器时，也要把它清掉，免得一直跑。',
    explanation: ['请用 setInterval 更新数字，并 return 清理函数。'],
    vocab: [{ term: 'cleanup / 清理', meaning: '组件结束时收尾' }],
    html: rootHtml,
    js: '// 请写带清理的定时器\n',
    editable: ['js'],
    hints: ['定时器启动后，还要准备一个关掉它的动作。', '清理函数写在 useEffect 的返回值里。'],
    solutionJs:
      'function Clock() {\n  const [n, setN] = useState(0);\n  useEffect(function () {\n    const timer = setInterval(function () { setN(function (x) { return x + 1; }); }, 50);\n    return function () { clearInterval(timer); };\n  }, []);\n  return <p>计数：{n}</p>;\n}\ncreateRoot(document.getElementById("root")).render(<Clock />);\n',
    checks: async ({ doc, code }) => {
      await wait(160)
      return [
        ...reactBase(code.js, [
          ['timer', '使用了定时器', /setInterval|setTimeout/],
          ['clean', '返回了清理函数', /clearInterval|clearTimeout/],
        ]),
        item('run', '定时器已经让数字变化', /[1-9]/.test((qs(doc, "#root")?.textContent ?? "")), '请让定时器更新界面。'),
      ]
    },
  }),
  practice({
    id: 138,
    track: 'react',
    title: '派生筛选列表',
    goal: '根据输入关键字，算出筛选后的列表再渲染。',
    analogy: '派生数据像根据菜谱现做的菜：原料是原列表和关键字，结果是筛过的新清单。',
    explanation: ['请根据输入内容过滤数组，并渲染结果。'],
    vocab: [{ term: 'derived / 派生', meaning: '由现有状态计算出来的新数据' }],
    html: rootHtml,
    js: '// 请做筛选列表\n',
    editable: ['js'],
    hints: ['原列表可以不动。每次根据关键字算出一份新列表再显示。', '筛选用 filter，显示用 map。'],
    solutionJs:
      'function Search() {\n  const [q, setQ] = useState("");\n  const fruits = ["苹果", "香蕉", "橙子"];\n  const shown = fruits.filter(function (item) { return item.indexOf(q) !== -1; });\n  return (\n    <div>\n      <input value={q} onChange={function (event) { setQ(event.target.value); }} />\n      <ul>{shown.map(function (item) { return <li key={item}>{item}</li>; })}</ul>\n    </div>\n  );\n}\ncreateRoot(document.getElementById("root")).render(<Search />);\n',
    checks: async ({ doc, code }) => {
      const input = qs(doc, 'input') as HTMLInputElement | null
      if (input) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
        setter?.call(input, '苹')
        input.dispatchEvent(new Event('input', { bubbles: true }))
        input.dispatchEvent(new Event('change', { bubbles: true }))
      }
      await wait(100)
      return [
        ...reactBase(code.js, [['filter', '使用了 filter', /\.filter\s*\(/]]),
        item('one', '筛选后只留下匹配项', qsa(doc, 'li').length === 1 && /苹果/.test((qs(doc, "#root")?.textContent ?? "")), '输入“苹”后应只显示苹果。'),
      ]
    },
  }),
  practice({
    id: 139,
    track: 'react',
    title: '自定义 Hook',
    goal: '把开关逻辑抽成 useToggle 或类似的自定义 Hook。',
    analogy: '自定义 Hook 像把常用动作写成一张小卡片：别的组件拿去就能用，不用每次重写。',
    explanation: ['自定义 Hook 名字要以 use 开头。', '请抽出一个 Hook，并在组件里使用。'],
    vocab: [{ term: 'custom hook / 自定义 Hook', meaning: '可复用的状态逻辑' }],
    html: rootHtml,
    js: '// 请写一个自定义 Hook\n',
    editable: ['js'],
    hints: ['如果开关逻辑以后还会再用，就把它收成一个独立函数。', '自定义 Hook 的名字要以 use 开头。'],
    solutionJs:
      'function useToggle() {\n  const [on, setOn] = useState(false);\n  function toggle() { setOn(!on); }\n  return [on, toggle];\n}\nfunction Demo() {\n  const [on, toggle] = useToggle();\n  return <button onClick={toggle}>{on ? "开" : "关"}</button>;\n}\ncreateRoot(document.getElementById("root")).render(<Demo />);\n',
    checks: async ({ doc, code }) => {
      const before = (qs(doc, "#root")?.textContent ?? "")
      ;(qs(doc, 'button') as HTMLButtonElement | null)?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['hook', '定义了 use 开头的函数', /function\s+use[A-Z]\w*/]]),
        item('toggle', '使用后可以切换', ((qs(doc, "#root")?.textContent ?? "")) !== before, '请让自定义 Hook 真正工作。'),
      ]
    },
  }),
  practice({
    id: 140,
    track: 'react',
    title: '标签筛选小部件',
    goal: '综合状态、列表和点击，做一个可筛选的标签小部件。',
    analogy: '像文具盒分格：点“铅笔”就只看铅笔，点“全部”又回到完整清单。',
    explanation: ['请准备一组带标签的数据，点击标签后筛选显示。'],
    vocab: [{ term: 'widget / 小部件', meaning: '一块可互动的小界面' }],
    html: rootHtml,
    js: '// 请做一个标签筛选小部件\n',
    editable: ['js'],
    hints: ['先准备数据和当前选中的标签。点不同按钮时，只显示符合条件的项目。', '当前标签放进 state，列表用 filter 算出来。'],
    solutionJs:
      'function FilterBox() {\n  const items = [{ name: "苹果", tag: "水果" }, { name: "牛奶", tag: "饮品" }];\n  const [tag, setTag] = useState("全部");\n  const shown = tag === "全部" ? items : items.filter(function (item) { return item.tag === tag; });\n  return (\n    <div>\n      <button onClick={function () { setTag("全部"); }}>全部</button>\n      <button onClick={function () { setTag("水果"); }}>水果</button>\n      <ul>{shown.map(function (item) { return <li key={item.name}>{item.name}</li>; })}</ul>\n    </div>\n  );\n}\ncreateRoot(document.getElementById("root")).render(<FilterBox />);\n',
    checks: async ({ doc, code }) => {
      const buttons = qsa(doc, 'button') as HTMLButtonElement[]
      buttons[1]?.click()
      await wait(80)
      return [
        ...reactBase(code.js, [['state', '使用了 useState', /useState\s*\(/]]),
        item('filter', '点击后只显示对应标签', qsa(doc, 'li').length === 1 && /苹果/.test((qs(doc, "#root")?.textContent ?? "")), '筛选后应只留下对应项目。'),
      ]
    },
  }),
]
