import { practice } from './levelKit'
import { item, qs, textOf } from '../lib/checks'
import { hasTypeMark, syntaxErrorOf } from '../lib/transpile'
import type { CheckItem } from '../types'

function tsBase(code: string, marks: Array<[string, string, RegExp]>): CheckItem[] {
  const syntax = syntaxErrorOf(code, 'ts')
  return [
    item('syntax', 'TypeScript 语法可以通过检查', !syntax, syntax ? `语法有问题：${syntax}` : ''),
    ...marks.map(([id, label, pattern]) =>
      item(id, label, hasTypeMark(code, pattern), `还没有看到要求的类型写法：${label}`),
    ),
  ]
}

// TypeScript 入门：第 101–120 关
export const tsLevels = [
  practice({
    id: 101,
    track: 'ts',
    title: '基础类型标注',
    goal: '给变量写上 string、number、boolean 类型。',
    analogy: '像 C 语言里先写 int age、char name。TypeScript 也是先告诉电脑：这个盒子只能装哪一类东西。',
    explanation: [
      'TypeScript 是带类型的 JavaScript。类型写在变量名后面，用冒号隔开。',
      'string 是文字，number 是数字，boolean 是真假。',
      '请声明这三个变量，并把结果拼到 #out。',
    ],
    vocab: [
      { term: 'string', meaning: '字符串，也就是文字' },
      { term: 'number', meaning: '数字' },
      { term: 'boolean', meaning: '真或假' },
      { term: 'annotation / 类型标注', meaning: '写在变量后面的类型说明' },
    ],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请给变量加上类型，并显示结果\n',
    editable: ['js'],
    hints: [
      '先准备三个不同种类的数据：文字、数字、真假。每个名字后面都要写清楚它是哪一类。',
      '类型写在冒号后面，例如名字后面跟 string。',
    ],
    solutionJs:
      'const nickname: string = "小宁";\nconst age: number = 18;\nconst ready: boolean = true;\nconsole.log(nickname, age, ready);\ndocument.querySelector("#out").textContent = nickname + " / " + age + " / " + ready;\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [
        ['string', '使用了 string', /:\s*string\b/],
        ['number', '使用了 number', /:\s*number\b/],
        ['boolean', '使用了 boolean', /:\s*boolean\b/],
      ]),
      item('show', '页面显示了结果', textOf(qs(doc, '#out')) !== '等待结果', '请把结果写到 #out。'),
    ],
  }),
  practice({
    id: 102,
    track: 'ts',
    title: '数组类型',
    goal: '用 number[] 声明数字数组。',
    analogy: 'number[] 像一排只能放数字的格子，不能突然塞进一句文字。',
    explanation: ['数组类型可以写成 number[]。', '请创建一个数字数组，算出长度并显示。'],
    vocab: [{ term: 'number[]', meaning: '由数字组成的数组' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请写出 number[] 数组\n',
    editable: ['js'],
    hints: ['先准备一组分数，并明确告诉电脑：这里面只能是数字。', '数组类型可以写成 number[]。'],
    solutionJs:
      'const scores: number[] = [90, 80, 70];\ndocument.querySelector("#out").textContent = "共 " + scores.length + " 个分数";\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['arr', '使用了 number[]', /number\s*\[\s*\]/]]),
      item('show', '页面显示了数组信息', /3|分数/.test(textOf(qs(doc, '#out'))), '请显示数组结果。'),
    ],
  }),
  practice({
    id: 103,
    track: 'ts',
    title: '元组 Tuple',
    goal: '用元组固定“第一个是文字、第二个是数字”。',
    analogy: '元组像固定格式的双人座位：左边必须坐名字，右边必须坐年龄，顺序不能乱。',
    explanation: ['元组写成 [string, number]。', '请创建一个元组并显示两项内容。'],
    vocab: [{ term: 'tuple / 元组', meaning: '长度和类型都固定的数组' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请写出一个元组\n',
    editable: ['js'],
    hints: ['这次不是普通数组。第一个位置和第二个位置的类型事先就定好了。', '元组类型可以写成 [string, number]。'],
    solutionJs:
      'const pair: [string, number] = ["小宁", 18];\ndocument.querySelector("#out").textContent = pair[0] + "今年" + pair[1];\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['tuple', '使用了元组类型', /\[\s*string\s*,\s*number\s*\]/]]),
      item('show', '元组内容已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示元组内容。'),
    ],
  }),
  practice({
    id: 104,
    track: 'ts',
    title: 'interface 接口',
    goal: '用 interface 描述一个对象该有哪些字段。',
    analogy: 'interface 像报名表模板：必须有姓名和年龄这两栏，少一栏就不合格。',
    explanation: ['interface 用来约定对象结构。', '请定义 User，创建对象并显示名字。'],
    vocab: [{ term: 'interface', meaning: '接口，用来描述对象形状' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请用 interface 描述用户\n',
    editable: ['js'],
    hints: ['先画一张对象说明书，写清楚必须有哪些字段，再按说明书创建对象。', '对象说明书可以用 interface。'],
    solutionJs:
      'interface User {\n  name: string;\n  age: number;\n}\nconst user: User = { name: "小宁", age: 18 };\ndocument.querySelector("#out").textContent = user.name;\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['iface', '使用了 interface', /\binterface\b/]]),
      item('show', '对象字段已显示', textOf(qs(doc, '#out')).length > 0 && textOf(qs(doc, '#out')) !== '等待结果', '请显示对象内容。'),
    ],
  }),
  practice({
    id: 105,
    track: 'ts',
    title: 'type 类型别名',
    goal: '用 type 给类型起一个好记的名字。',
    analogy: 'type 像给很长的地址起外号。以后说“住址”，大家都知道指的是那一串说明。',
    explanation: ['type ID = string | number 就是类型别名。', '请定义一个别名并使用它。'],
    vocab: [{ term: 'type', meaning: '类型别名' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请用 type 起一个类型名字\n',
    editable: ['js'],
    hints: ['有些类型写起来很长，可以先给它起个短名字，后面反复使用。', '起名字用 type。'],
    solutionJs:
      'type ID = string | number;\nconst userId: ID = "A18";\ndocument.querySelector("#out").textContent = String(userId);\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['alias', '使用了 type 别名', /\btype\s+\w+\s*=/]]),
      item('show', '别名对应的值已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 106,
    track: 'ts',
    title: '可选属性',
    goal: '用 ? 表示对象里某个字段可以没有。',
    analogy: '报名表上“昵称”可以不填。问号就是在说：这一栏可有可无。',
    explanation: ['可选属性写成 nickname?: string。', '请定义带可选字段的类型，并显示已有字段。'],
    vocab: [{ term: 'optional / 可选', meaning: '可以没有的属性' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请写出带问号的可选属性\n',
    editable: ['js'],
    hints: ['有的字段不是每次都填。类型里要允许它缺席。', '可选属性在名字后面加问号。'],
    solutionJs:
      'interface Profile {\n  name: string;\n  nickname?: string;\n}\nconst me: Profile = { name: "小宁" };\ndocument.querySelector("#out").textContent = me.name;\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['opt', '使用了可选属性', /\?\s*:/]]),
      item('show', '对象内容已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 107,
    track: 'ts',
    title: '联合类型',
    goal: '用 string | number 表示一个值可以是两种类型之一。',
    analogy: '联合类型像窗口规定：学号可以写数字，也可以写带字母的编号，两种都收。',
    explanation: ['| 读作“或者”。', '请声明联合类型变量并显示。'],
    vocab: [{ term: 'union / 联合类型', meaning: '多种类型里的一种' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请使用联合类型\n',
    editable: ['js'],
    hints: ['这个值不一定永远是同一种类型，可能是文字，也可能是数字。', '两种类型中间用竖线连接。'],
    solutionJs:
      'let ticket: string | number = 18;\nticket = "A18";\ndocument.querySelector("#out").textContent = String(ticket);\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['union', '使用了联合类型', /string\s*\|\s*number|number\s*\|\s*string/]]),
      item('show', '结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 108,
    track: 'ts',
    title: '字面量类型',
    goal: '把类型限制成几个固定的文字值。',
    analogy: '像电梯按钮只允许“上”“下”“停”，不能随便写别的词。',
    explanation: ['字面量类型可以写成 "up" | "down"。', '请使用字面量类型并显示当前值。'],
    vocab: [{ term: 'literal / 字面量', meaning: '固定不变的具体值' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请使用字面量联合类型\n',
    editable: ['js'],
    hints: ['不要只写 string。把允许出现的几个具体词直接写进类型里。', '多个固定值之间仍然用竖线连接。'],
    solutionJs:
      'let direction: "up" | "down" = "up";\ndocument.querySelector("#out").textContent = direction;\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['literal', '使用了字面量类型', /["']up["']\s*\|\s*["']down["']|["']down["']\s*\|\s*["']up["']/]]),
      item('show', '当前方向已显示', /up|down/.test(textOf(qs(doc, '#out'))), '请显示字面量值。'),
    ],
  }),
  practice({
    id: 109,
    track: 'ts',
    title: '函数参数和返回值类型',
    goal: '给函数参数和返回值都写上类型。',
    analogy: '像窗口规定：递进来的必须是数字，递出去的也必须是数字。',
    explanation: ['参数和返回值都可以标注类型。', '请写一个带类型的加法函数，并显示结果。'],
    vocab: [
      { term: 'parameter type', meaning: '参数类型' },
      { term: 'return type', meaning: '返回值类型' },
    ],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请给函数补上类型\n',
    editable: ['js'],
    hints: ['函数门口和出口都要检查类型，不能只检查其中一边。', '返回值类型写在参数括号后面。'],
    solutionJs:
      'function add(a: number, b: number): number {\n  return a + b;\n}\ndocument.querySelector("#out").textContent = String(add(2, 3));\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [
        ['param', '参数写了类型', /\(\s*\w+\s*:\s*number/],
        ['ret', '返回值写了类型', /\)\s*:\s*number/],
      ]),
      item('show', '函数结果已显示', /5/.test(textOf(qs(doc, '#out'))), '请显示计算结果。'),
    ],
  }),
  practice({
    id: 110,
    track: 'ts',
    title: 'void 无返回值',
    goal: '用 void 表示函数不返回有用的值。',
    analogy: 'void 像广播通知：事情做完了，但不递回一张回执。',
    explanation: ['没有返回值的函数可以标注 void。', '请写一个 void 函数，在里面更新页面。'],
    vocab: [{ term: 'void', meaning: '没有返回值' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请写一个返回 void 的函数\n',
    editable: ['js'],
    hints: ['这个函数的任务是改页面，不是算出一个结果再交回去。', '不返回有用值时，返回类型可以写 void。'],
    solutionJs:
      'function show(text: string): void {\n  document.querySelector("#out").textContent = text;\n}\nshow("已经显示");\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['void', '使用了 void', /:\s*void\b/]]),
      item('show', '页面已被函数更新', textOf(qs(doc, '#out')) !== '等待结果', '请在函数里更新页面。'),
    ],
  }),
  practice({
    id: 111,
    track: 'ts',
    title: '默认参数和可选参数',
    goal: '给参数加上默认值，或用 ? 表示可以不传。',
    analogy: '点奶茶时糖度可以不说，店员就按默认半糖来做。',
    explanation: ['默认参数写成 name: string = "同学"。', '可选参数写成 title?: string。', '请至少使用其中一种，并显示结果。'],
    vocab: [
      { term: 'default parameter', meaning: '默认参数' },
      { term: 'optional parameter', meaning: '可选参数' },
    ],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请使用默认参数或可选参数\n',
    editable: ['js'],
    hints: ['有的信息调用时可能不给。函数要能在缺少参数时仍然正常工作。', '默认值用等号，可选参数用问号。'],
    solutionJs:
      'function greet(name: string = "同学"): string {\n  return "你好，" + name;\n}\ndocument.querySelector("#out").textContent = greet();\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['opt', '使用了默认参数或可选参数', /\?\s*:|=\s*["'`]/]]),
      item('show', '调用结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示函数结果。'),
    ],
  }),
  practice({
    id: 112,
    track: 'ts',
    title: '泛型入门',
    goal: '用 <T> 写出可以处理多种类型的函数。',
    analogy: '泛型像万能快递盒：盒子结构一样，里面可以装书，也可以装杯子，但一次只装同一种约定。',
    explanation: ['泛型把类型当成参数。', '请写一个 identity 函数，原样返回传入的值。'],
    vocab: [{ term: 'generic / 泛型', meaning: '把类型也当成参数' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请写一个带 <T> 的函数\n',
    editable: ['js'],
    hints: ['这个函数不关心具体是文字还是数字，但进去什么类型，出来还是什么类型。', '泛型参数通常写成 <T>。'],
    solutionJs:
      'function identity<T>(value: T): T {\n  return value;\n}\ndocument.querySelector("#out").textContent = identity("前端闯关");\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['generic', '使用了泛型', /<\s*T\s*>/]]),
      item('show', '泛型函数结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 113,
    track: 'ts',
    title: 'readonly 只读',
    goal: '用 readonly 表示数据创建后不要再改。',
    analogy: 'readonly 像塑封后的成绩单：可以看，不能再涂改。',
    explanation: ['只读数组可写成 readonly number[]。', '请创建只读数据并显示。'],
    vocab: [{ term: 'readonly', meaning: '只读，不能再修改' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请使用 readonly\n',
    editable: ['js'],
    hints: ['有一份数据定下来之后就不该再改。类型里要把这件事写明白。', '只读可以写成 readonly。'],
    solutionJs:
      'const scores: readonly number[] = [90, 80];\ndocument.querySelector("#out").textContent = scores.join(",");\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['ro', '使用了 readonly', /\breadonly\b/]]),
      item('show', '只读数据已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 114,
    track: 'ts',
    title: 'as const 常量',
    goal: '用 as const 把一组值收成不能乱改的常量。',
    analogy: 'as const 像把菜单塑封：上面只有这几道菜，名字也不能再改。',
    explanation: ['as const 会让值变成更精确的只读类型。', '请定义一组状态常量并显示其中一个。'],
    vocab: [{ term: 'as const', meaning: '断言为只读常量' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请使用 as const\n',
    editable: ['js'],
    hints: ['一组固定选项不要只写成普通数组。让 TypeScript 记住它们是精确常量。', '可以在值后面写 as const。'],
    solutionJs:
      'const roles = ["student", "teacher"] as const;\ndocument.querySelector("#out").textContent = roles[0];\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['const', '使用了 as const', /as\s+const/]]),
      item('show', '常量值已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 115,
    track: 'ts',
    title: '类型缩小',
    goal: '用 typeof 或 in 判断后，再按具体类型处理。',
    analogy: '拿到一个可能是文字也可能是数字的包裹，先摸一下是什么，再决定怎么拆。',
    explanation: ['typeof value === "string" 可以把类型缩小。', '请写一个函数，根据类型显示不同结果。'],
    vocab: [
      { term: 'narrowing / 类型缩小', meaning: '判断之后得到更具体的类型' },
      { term: 'typeof', meaning: '查看值的基本类型' },
    ],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请用 typeof 或 in 做类型缩小\n',
    editable: ['js'],
    hints: ['联合类型不能直接当某一种用。先判断它到底是哪一种。', '基本类型常用 typeof，对象字段可以用 in。'],
    solutionJs:
      'function show(value: string | number): void {\n  if (typeof value === "string") {\n    document.querySelector("#out").textContent = "文字：" + value;\n  } else {\n    document.querySelector("#out").textContent = "数字：" + value;\n  }\n}\nshow("小宁");\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['narrow', '使用了 typeof 或 in', /typeof\s+\w+|["']\w+["']\s+in\s+/]]),
      item('show', '判断后的结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 116,
    track: 'ts',
    title: 'Record Partial Pick',
    goal: '认识三个常用工具类型。',
    analogy: 'Partial 像报名表允许先填一部分；Pick 像只复印其中几栏；Record 像按名字建一组柜子。',
    explanation: ['请至少使用 Record、Partial、Pick 中的一种，并显示结果。'],
    vocab: [
      { term: 'Record', meaning: '按键名记录一组值' },
      { term: 'Partial', meaning: '所有属性都变成可选' },
      { term: 'Pick', meaning: '从类型里挑出部分属性' },
    ],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请使用 Record、Partial 或 Pick\n',
    editable: ['js'],
    hints: ['不必三个都用上。先选一个工具类型，真正用它描述数据。', '这三个名字都是 TypeScript 自带的工具类型。'],
    solutionJs:
      'interface User { name: string; age: number }\ntype UserName = Pick<User, "name">;\nconst me: UserName = { name: "小宁" };\ndocument.querySelector("#out").textContent = me.name;\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['util', '使用了 Record、Partial 或 Pick', /\b(Record|Partial|Pick)\s*</]]),
      item('show', '结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示结果。'),
    ],
  }),
  practice({
    id: 117,
    track: 'ts',
    title: '给 DOM 元素写类型',
    goal: '把查到的元素标注成 HTMLElement 或 HTMLInputElement。',
    analogy: 'querySelector 找回来的东西可能什么都是。写上 HTMLInputElement，就等于确认：这是输入框，可以读 value。',
    explanation: ['可以用类型断言或标注告诉 TypeScript 元素种类。', '请读取输入框的值并显示。'],
    vocab: [
      { term: 'HTMLElement', meaning: '普通页面元素' },
      { term: 'HTMLInputElement', meaning: '输入框元素' },
    ],
    html: '<input id="name" value="小宁">\n<p id="out">等待结果</p>\n',
    js: '// 请给 DOM 元素加上类型\n',
    editable: ['js'],
    hints: ['找到输入框后，要明确它是输入框，这样才能安心读取里面的文字。', '输入框类型可以写成 HTMLInputElement。'],
    solutionJs:
      'const input = document.querySelector("#name") as HTMLInputElement;\nconst out = document.querySelector("#out") as HTMLElement;\nout.textContent = input.value;\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [['dom', '使用了 HTMLElement 或 HTMLInputElement', /HTML(Input)?Element/]]),
      item('show', '输入框的值已显示', textOf(qs(doc, '#out')).includes('小宁'), '请把输入框内容显示出来。'),
    ],
  }),
  practice({
    id: 118,
    track: 'ts',
    title: '带类型的事件处理',
    goal: '给点击或输入事件写上事件类型。',
    analogy: '事件对象像一张通知单。写上 MouseEvent，就知道这张单子来自鼠标点击。',
    explanation: ['事件处理函数的参数可以标注 MouseEvent。', '请点击按钮后更新页面。'],
    vocab: [{ term: 'MouseEvent', meaning: '鼠标事件类型' }],
    html: '<button id="btn">点我</button>\n<p id="out">还没点</p>\n',
    js: '// 请给事件参数加上类型\n',
    editable: ['js'],
    hints: ['点击发生时，处理函数会收到一个事件对象。给这个对象写上类型。', '鼠标点击事件可以标注 MouseEvent。'],
    solutionJs:
      'const btn = document.querySelector("#btn") as HTMLButtonElement;\nbtn.addEventListener("click", function (event: MouseEvent) {\n  document.querySelector("#out").textContent = "已经点过";\n  console.log(event.type);\n});\n',
    checks: ({ doc, code }) => {
      ;(qs(doc, '#btn') as HTMLButtonElement | null)?.click()
      return [
        ...tsBase(code.js, [['evt', '事件参数写了类型', /:\s*(MouseEvent|Event)\b/]]),
        item('show', '点击后页面已更新', textOf(qs(doc, '#out')) !== '还没点', '请在点击后更新页面。'),
      ]
    },
  }),
  practice({
    id: 119,
    track: 'ts',
    title: '带类型的 Promise',
    goal: '用 Promise<string> 表示将来会得到一段文字。',
    analogy: 'Promise<string> 像取餐号上写明：做好后给你的是一份文字结果，不是随便什么东西。',
    explanation: ['异步函数可以返回 Promise<T>。', '请写出带类型的异步结果并显示。'],
    vocab: [{ term: 'Promise<T>', meaning: '将来会得到类型为 T 的结果' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请使用 Promise<string> 或类似写法\n',
    editable: ['js'],
    hints: ['异步结果现在还没到，但你可以先规定它将来必须是什么类型。', 'Promise 后面用尖括号写出结果类型。'],
    solutionJs:
      'function loadName(): Promise<string> {\n  return Promise.resolve("小宁");\n}\nloadName().then(function (name: string) {\n  document.querySelector("#out").textContent = name;\n});\n',
    checks: async ({ doc, code }) => {
      await new Promise((resolve) => window.setTimeout(resolve, 60))
      return [
        ...tsBase(code.js, [['promise', '使用了 Promise 泛型', /Promise\s*</]]),
        item('show', '异步结果已显示', textOf(qs(doc, '#out')) !== '等待结果', '请显示异步结果。'),
      ]
    },
  }),
  practice({
    id: 120,
    track: 'ts',
    title: 'TypeScript 小重构',
    goal: '把一段松散代码整理成带 interface 和函数类型的版本。',
    analogy: '像把随手记的购物清单，重新抄成有栏目的表格：名字、价格、合计都各就各位。',
    explanation: [
      '这一关是小综合。请定义商品类型，写一个计算总价的函数，并把结果和类型都写清楚。',
      '至少要出现 interface 或 type，以及函数参数/返回值类型。',
    ],
    vocab: [{ term: 'refactor / 重构', meaning: '不改变结果，把代码整理得更清楚' }],
    html: '<p id="out">等待结果</p>\n',
    js: '// 请用类型整理这段商品计算\n',
    editable: ['js'],
    hints: [
      '先规定一件商品长什么样，再写一个专门算总价的函数，最后把结果放到页面上。',
      '对象结构可以用 interface，函数的输入输出也要写类型。',
    ],
    solutionJs:
      'interface Goods {\n  name: string;\n  price: number;\n}\nfunction total(list: Goods[]): number {\n  return list.reduce(function (sum: number, item: Goods) {\n    return sum + item.price;\n  }, 0);\n}\nconst cart: Goods[] = [{ name: "笔", price: 2 }, { name: "本子", price: 6 }];\ndocument.querySelector("#out").textContent = "总价：" + total(cart);\n',
    checks: ({ doc, code }) => [
      ...tsBase(code.js, [
        ['shape', '使用了 interface 或 type', /\b(interface|type)\b/],
        ['fn', '函数写了类型', /:\s*(number|string|void)\b/],
      ]),
      item('show', '计算结果已显示', /\d+/.test(textOf(qs(doc, '#out'))) && textOf(qs(doc, '#out')) !== '等待结果', '请显示计算结果。'),
    ],
  }),
]
