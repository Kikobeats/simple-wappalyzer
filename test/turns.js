'use strict'

const test = require('ava')

const core = require('wappalyzer-core')
const wappalyzer = require('../src')

const MAX_TURN_SHARE = 0.5

const largePage = `<html><head><meta name="generator" content="WordPress 6.1"></head><body>${'<div class="card"><a href="/item">Item</a></div>'.repeat(
  40000
)}</body></html>`

const watchTurns = () => {
  let turns = 0
  let isWatching = true
  const watch = () => {
    turns++
    if (isWatching) setImmediate(watch)
  }
  setImmediate(watch)
  return () => {
    isWatching = false
    return turns
  }
}

test('lets the event loop turn while it analyzes a large page', async t => {
  await wappalyzer({
    url: 'https://example.com',
    headers: {},
    html: '<p>warm</p>'
  })
  const stop = watchTurns()
  const technologies = await wappalyzer({
    url: 'https://example.com',
    headers: {},
    html: largePage
  })
  const turns = stop()
  t.true(technologies.some(({ name }) => name === 'WordPress'))
  t.true(turns > 3, `${turns} turns`)
  t.true(
    turns < core.technologies.length * MAX_TURN_SHARE,
    `${turns} turns for ${core.technologies.length} technologies`
  )
})
