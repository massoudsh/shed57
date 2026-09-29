/**
 * smoke-test.ts
 * تست سریع سایت روی Raspberry Pi 400 (یا هر host دیگری)
 *
 * استفاده:
 *   npx tsx scripts/smoke-test.ts [base-url]
 *
 * مثال (لوکال):
 *   npx tsx scripts/smoke-test.ts http://localhost:4321
 *
 * مثال (Pi روی شبکه):
 *   npx tsx scripts/smoke-test.ts http://192.168.1.x:4321
 */

const BASE_URL = process.argv[2]?.replace(/\/$/, '') || 'http://localhost:4321'

interface TestCase {
  name: string
  path: string
  expectedStatus: number
  bodyContains?: string
}

const TESTS: TestCase[] = [
  { name: 'صفحه اصلی', path: '/', expectedStatus: 200, bodyContains: 'سوله' },
  { name: 'وبلاگ', path: '/blog', expectedStatus: 200 },
  { name: 'درباره', path: '/about', expectedStatus: 200 },
  { name: 'پروژه‌ها', path: '/projects', expectedStatus: 200 },
  { name: 'ران‌بوک', path: '/runbook', expectedStatus: 200 },
  { name: 'RSS Feed', path: '/rss.xml', expectedStatus: 200, bodyContains: '<rss' },
  { name: 'Sitemap', path: '/sitemap-index.xml', expectedStatus: 200 },
  { name: 'Quote API', path: '/api/quote.json', expectedStatus: 200 },
  { name: 'صفحه ۴۰۴', path: '/this-does-not-exist-xyz', expectedStatus: 404 },
  { name: 'Robots.txt', path: '/robots.txt', expectedStatus: 200, bodyContains: 'User-agent' },
  { name: 'فونت Vazir', path: '/fonts/persian/Vazir.ttf', expectedStatus: 200 },
  { name: 'favicon', path: '/favicon/favicon.ico', expectedStatus: 200 },
]

async function runTest(test: TestCase): Promise<{ pass: boolean; note: string }> {
  const url = `${BASE_URL}${test.path}`
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
    if (res.status !== test.expectedStatus) {
      return { pass: false, note: `status ${res.status} (expected ${test.expectedStatus})` }
    }
    if (test.bodyContains) {
      const text = await res.text()
      if (!text.includes(test.bodyContains)) {
        return { pass: false, note: `بدنه شامل "${test.bodyContains}" نیست` }
      }
    }
    return { pass: true, note: `${res.status} OK` }
  } catch (err) {
    return { pass: false, note: (err as Error).message }
  }
}

async function main() {
  console.log(`\n🔍 Smoke Test — ${BASE_URL}`)
  console.log('─'.repeat(55))

  let passed = 0
  let failed = 0

  for (const test of TESTS) {
    const { pass, note } = await runTest(test)
    const icon = pass ? '✓' : '✗'
    const label = test.name.padEnd(18)
    const path = test.path.padEnd(30)
    console.log(`${icon} ${label} ${path} ${note}`)
    if (pass) passed++
    else failed++
  }

  console.log('─'.repeat(55))
  console.log(`نتیجه: ${passed} موفق / ${failed} ناموفق از ${TESTS.length} تست\n`)

  if (failed > 0) process.exit(1)
}

main()
