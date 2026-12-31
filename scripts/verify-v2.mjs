import puppeteer from 'puppeteer-core'

const BASE = 'http://127.0.0.1:4173/'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function clickText(page, text) {
  await page.evaluate((label) => {
    const btn = [...document.querySelectorAll('button')].find((el) => el.textContent?.includes(label))
    btn?.click()
  }, text)
}

async function bodyText(page) {
  return page.evaluate(() => document.body.innerText)
}

async function main() {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  })
  const page = await browser.newPage()
  const consoleErrors = []
  page.on('pageerror', (err) => consoleErrors.push(String(err)))
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })

  await page.setViewport({ width: 1440, height: 960 })
  await page.goto(BASE, { waitUntil: 'networkidle0' })
  await page.evaluate(() => localStorage.clear())
  await page.reload({ waitUntil: 'networkidle0' })

  const failures = []
  const mapText = await bodyText(page)
  if (!mapText.includes('学习路径地图')) failures.push('学习路径地图没有出现')
  if (!mapText.includes('当前题库共 100 关')) failures.push('题库数量不是 100')

  const ids = await page.evaluate(() => {
    const text = document.body.innerText
    return [...text.matchAll(/第 (\d+) 关/g)].map((m) => Number(m[1]))
  })
  const unique = new Set(ids)
  if (unique.size !== 100) failures.push(`地图上可见关卡数不是 100，实际 ${unique.size}`)

  // 控制台：第 49 关参考解法会 console.log
  await page.goto(`${BASE}#/level/49`, { waitUntil: 'networkidle0' })
  await sleep(250)
  await clickText(page, '查看参考解法')
  await sleep(80)
  await clickText(page, '一键填入参考代码')
  await sleep(500)
  const consoleText = await bodyText(page)
  if (!consoleText.includes('代码运行控制台')) failures.push('控制台面板缺失')
  if (!/苹果|香蕉|橙子/.test(consoleText)) failures.push('控制台没有捕获 console.log')

  // 故意制造运行错误
  await page.goto(`${BASE}#/level/21`, { waitUntil: 'networkidle0' })
  await sleep(200)
  await page.evaluate(() => {
    const area = document.querySelector('textarea')
    if (!area) return
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set
    setter?.call(area, 'notDefinedFunction()')
    area.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await sleep(500)
  const errorText = await bodyText(page)
  if (!/错误|出错|没有定义|notDefinedFunction/.test(errorText)) {
    failures.push('控制台或预览没有显示运行错误')
  }

  // 前面的控制台试验会改写第 49 关代码，正式逐关检查前先清空进度
  await page.evaluate(() => localStorage.clear())
  await page.goto(BASE, { waitUntil: 'networkidle0' })

  const practiceFails = []
  for (let id = 1; id <= 100; id++) {
    await page.goto(`${BASE}#/level/${id}`, { waitUntil: 'networkidle0' })
    await sleep(180)
    const text = await bodyText(page)
    if (!text.includes(`第 ${id} 关`)) {
      failures.push(`关卡 ${id} 打不开`)
      continue
    }

    const isProject = [31, 32, 33, 99, 100].includes(id)
    if (isProject) {
      if (text.includes('查看参考解法') || text.includes('一键填入参考代码')) {
        failures.push(`项目关 ${id} 不应提供参考解法`)
      }
      if (!text.includes('需求说明') || !text.includes('我的检查清单')) {
        failures.push(`项目关 ${id} 缺少需求或清单`)
      }
      continue
    }

    if (text.includes('一键填入参考代码')) failures.push(`关卡 ${id} 参考解法没有默认隐藏`)

    await clickText(page, '看提示')
    await sleep(40)
    await clickText(page, '再给一点提示')
    await sleep(40)
    const hinted = await bodyText(page)
    if (!hinted.includes('提示 1') || !hinted.includes('提示 2')) {
      failures.push(`关卡 ${id} 两段提示不完整`)
    }

    await clickText(page, '检查过关')
    await sleep(id >= 79 ? 1400 : 1100)
    const afterStarter = await bodyText(page)
    if (afterStarter.includes('恭喜，这一关通过了')) {
      practiceFails.push(`关卡 ${id} 起始代码竟然过关`)
    }

    await clickText(page, '查看参考解法')
    await sleep(80)
    await clickText(page, '一键填入参考代码')
    await sleep(350)
    await clickText(page, '检查过关')
    await sleep(id >= 79 ? 1500 : 1200)
    const afterSolution = await bodyText(page)
    if (!afterSolution.includes('恭喜，这一关通过了')) {
      const fails = await page.evaluate(() =>
        [...document.querySelectorAll('.fail')].map((el) => el.textContent).join(' | '),
      )
      practiceFails.push(`关卡 ${id} 参考解法未通过: ${fails}`)
    }
  }
  failures.push(...practiceFails)

  // 徽章与错题、刷新持久化
  await page.goto(`${BASE}#/badges`, { waitUntil: 'networkidle0' })
  await sleep(200)
  const badgeText = await bodyText(page)
  if (!badgeText.includes('初出茅庐') || !badgeText.includes('已解锁')) {
    failures.push('完成关卡后徽章没有解锁')
  }

  await page.goto(`${BASE}#/level/1`, { waitUntil: 'networkidle0' })
  await page.evaluate(() => {
    const area = document.querySelector('textarea')
    if (!area) return
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set
    setter?.call(area, '<!-- 故意写错 -->')
    area.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await sleep(250)
  await clickText(page, '检查过关')
  await sleep(1100)
  await page.goto(`${BASE}#/mistakes`, { waitUntil: 'networkidle0' })
  await sleep(200)
  const mistakeText = await bodyText(page)
  if (!mistakeText.includes('第 1 关')) failures.push('失败后没有进入错题本')

  // 干净重练：不看参考解法，写入可通过的代码后应离开错题队列
  await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem('frontend-quest-progress-v1') || '{}')
    data.code = data.code || {}
    data.code['1'] = {
      html: '<h1>重练标题</h1><p>这是一段重练文字。</p>',
      css: '/* 重练 */',
      js: '// 重练',
    }
    localStorage.setItem('frontend-quest-progress-v1', JSON.stringify(data))
  })
  await page.goto(`${BASE}#/level/1`, { waitUntil: 'networkidle0' })
  await page.reload({ waitUntil: 'networkidle0' })
  await sleep(250)
  await clickText(page, '检查过关')
  await sleep(1100)
  await page.goto(`${BASE}#/mistakes`, { waitUntil: 'networkidle0' })
  await sleep(200)
  const afterRetry = await bodyText(page)
  if (afterRetry.includes('第 1 关 ·')) failures.push('干净重练通过后，错题仍留在待重练队列')

  await page.reload({ waitUntil: 'networkidle0' })
  const persisted = await page.evaluate(() => {
    const raw = localStorage.getItem('frontend-quest-progress-v1')
    return raw ? JSON.parse(raw) : null
  })
  if (!persisted?.completed?.length) failures.push('刷新后进度丢失')
  if (!persisted?.badges?.length) failures.push('刷新后徽章丢失')
  if (!persisted?.mistakes?.['1']) failures.push('刷新后错题记录丢失')

  await browser.close()
  const report = {
    consoleErrors,
    failureCount: failures.length,
    failures,
    completed: persisted?.completed?.length ?? 0,
    badges: persisted?.badges ?? [],
  }
  console.log(JSON.stringify(report, null, 2))
  if (failures.length || consoleErrors.length) process.exit(1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
