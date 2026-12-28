'use strict'

const test = require('ava')

const core = require('wappalyzer-core')
const wappalyzer = require('../src')

const MAX_BLOCK_SHARE = 0.5
const MAX_TURN_SHARE = 0.5

const largePage = `<html><head><meta name="generator" content="WordPress 6.1"></head><body>${'<div class="card"><a href="/item">Item</a></div>'.repeat(
  40000
)}</body></html>`

const watchTurns = () => {
  let longest = 0
  let turns = 0
  let last = performance.now()
  let isWatching = true
  const watch = () => {
    const now = performance.now()
    longest = Math.max(longest, now - last)
    last = now
    turns++
    if (isWatching) setImmediate(watch)
  }
  setImmediate(watch)
  return () => {
    isWatching = false
    return { turns, longest: Math.max(longest, performance.now() - last) }
  }
}

test('lets the event loop turn while it analyzes a large page', async t => {
  await wappalyzer({
    url: 'https://example.com',
    headers: {},
    html: '<p>warm</p>'
  })
  const start = performance.now()
  const stop = watchTurns()
  const technologies = await wappalyzer({
    url: 'https://example.com',
    headers: {},
    html: largePage
  })
  const { turns, longest } = stop()
  const total = performance.now() - start
  t.true(technologies.some(({ name }) => name === 'WordPress'))
  t.true(turns > 3, `${turns} turns`)
  t.true(
    turns < core.technologies.length * MAX_TURN_SHARE,
    `${turns} turns for ${core.technologies.length} technologies`
  )
  t.true(longest < total * MAX_BLOCK_SHARE, `${longest}ms of ${total}ms`)
})
