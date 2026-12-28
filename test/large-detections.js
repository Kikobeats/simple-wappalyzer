'use strict'

const test = require('ava')

const core = require('wappalyzer-core')
const wappalyzer = require('../src')

const MANY_DETECTIONS = 500000

test('keeps every detection when analyze returns a large list', async t => {
  await wappalyzer({
    url: 'https://example.com/',
    headers: { server: 'nginx' },
    html: ''
  })
  const sample = core.analyze({
    url: 'https://example.com/',
    meta: {},
    headers: { server: ['nginx'] },
    scriptSrc: [],
    cookies: {},
    html: ''
  })[0]
  const originalAnalyze = core.analyze
  const originalResolve = core.resolve
  let first = true
  let kept = 0
  core.analyze = () => {
    if (!first) return []
    first = false
    return Array(MANY_DETECTIONS).fill(sample)
  }
  core.resolve = detections => {
    kept = detections.length
    return originalResolve(detections)
  }
  try {
    const names = (
      await wappalyzer({
        url: 'https://example.com/',
        headers: {},
        html: ''
      })
    ).map(({ name }) => name)
    t.is(kept, MANY_DETECTIONS)
    t.true(names.includes('Nginx'))
  } finally {
    core.analyze = originalAnalyze
    core.resolve = originalResolve
  }
})
