'use strict'

const test = require('ava')

const core = require('wappalyzer-core')
const wappalyzer = require('../src')

test('analyze reads the original Buffer html after the caller overwrites it', async t => {
  const markup = '<link rel="stylesheet" href="/wp-content/a.css">'
  const html = Buffer.from(markup)
  const { analyze } = core
  const seen = []
  core.analyze = (items, technologies) => {
    html.fill(32)
    seen.push(items.html)
    return analyze(items, technologies)
  }
  try {
    await wappalyzer({
      url: 'https://example.com/',
      headers: {},
      html
    })
    t.true(seen.length > 0)
    t.true(seen.every(value => value === markup))
  } finally {
    core.analyze = analyze
  }
})
