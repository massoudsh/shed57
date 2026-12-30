import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import test from 'node:test'
import sitemap from '@/app/sitemap'
import { renderFeed } from '@/lib/feed'
import { collectPublications } from '@/lib/publications'
import { ramaShowcase } from '@/lib/rama'
import { searchContent } from '@/lib/search'
import { site } from '@/lib/site'

test('publications have unique canonical links and consistent discovery', () => {
  const works = collectPublications()
  const paths = new Set(sitemap().map(({ url }) => url))
  const feed = renderFeed()
  assert.ok(works.length > 0)
  assert.equal(new Set(works.map(({ href }) => href)).size, works.length)
  for (const [index, work] of works.entries()) {
    assert.ok(Number.isFinite(work.date.getTime()))
    if (index) assert.ok(works[index - 1].date >= work.date)
    assert.equal(paths.has(`${site.url}${work.href}`), work.discovery.sitemap)
    assert.equal(feed.includes(`<link>${site.url}${work.href}</link>`), work.discovery.feed)
  }
  for (const href of ['/rama', '/playbook/charter', '/rhythm', '/fekrgah']) {
    assert.ok(paths.has(`${site.url}${href}`))
    assert.ok(!feed.includes(`<link>${site.url}${href}</link>`))
  }
  assert.ok(!paths.has(`${site.url}/search`))
  assert.ok(searchContent('مرام نامه', { kind: 'page' }).results.some(({ href }) => href === '/playbook/charter'))
  assert.ok(searchContent('فکرگاه', { kind: 'tool' }).results.some(({ href }) => href === '/fekrgah'))
})

test('homepage artwork variants exist and are smaller than the source files', () => {
  for (const { src } of ramaShowcase) {
    const name = src.split('/').at(-1)?.replace(/\.jpg$/, '')
    const original = statSync(`public${src}`).size
    for (const width of [480, 960]) {
      const { size } = statSync(`public/home/${name}-${width}.webp`)
      assert.ok(size > 0 && size < original, `${name}-${width}`)
    }
  }
  assert.ok(statSync('public/home/portrait-192.webp').size < statSync('public/images/portrait.jpg').size)
})
