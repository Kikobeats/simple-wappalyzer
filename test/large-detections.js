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
  const original = core.analyze
  let first = true
  core.analyze = () => {
    if (!first) return []
    first = false
    return Array(MANY_DETECTIONS).fill(sample)
  }
  try {
    const names = (
      await wappalyzer({
        url: 'https://example.com/',
        headers: {},
        html: ''
      })
    ).map(({ name }) => name)
    t.true(names.includes('Nginx'))
  } finally {
    core.analyze = original
  }
})
