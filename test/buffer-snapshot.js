'use strict'

const test = require('ava')

const core = require('wappalyzer-core')
const wappalyzer = require('../src')

test('keeps Buffer html detections when the Buffer is overwritten during analyze', async t => {
  const html = Buffer.from('<link rel="stylesheet" href="/wp-content/a.css">')
  const { analyze } = core
  core.analyze = (items, technologies) => {
    html.fill(32)
    return analyze(items, technologies)
  }
  try {
    t.deepEqual(
      (
        await wappalyzer({
          url: 'https://example.com/',
          headers: {},
          html
        })
      ).map(({ name }) => name),
      ['WordPress', 'MySQL', 'PHP']
    )
  } finally {
    core.analyze = analyze
  }
})
