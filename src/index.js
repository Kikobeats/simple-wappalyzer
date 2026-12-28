'use strict'

const { setImmediate: nextTurn } = require('timers/promises')
const NullProtoObj = require('null-prototype-object')
const wappalyzer = require('wappalyzer-core')
const { Cookie } = require('tough-cookie')
const { elements } = require('html-scripts')

const ELEMENT_TAGS = ['meta', 'script']
const ELEMENT_OPTIONS = { scripting: false }

const SLICE_MS = 20

let technologiesReady = false
let categoriesReady = false

// setTechnologies rewrites its registries in place and is not safe to call again.
// Read categories before that setter so a missing file leaves the registries untouched,
// and retry a failed setCategories without compiling technologies a second time.
const loadTechnologies = () => {
  if (categoriesReady) return
  const categories = require('./categories.json')
  if (!technologiesReady) {
    wappalyzer.setTechnologies(require('./technologies.json'))
    technologiesReady = true
  }
  wappalyzer.setCategories(categories)
  categoriesReady = true
}

const getCookies = setCookie =>
  (setCookie == null ? [] : [].concat(setCookie)).reduce((cookies, header) => {
    const cookie = Cookie.parse(header)
    if (cookie) {
      const name = cookie.key.toLowerCase()
      cookies[name] = cookies[name] || []
      cookies[name].push(cookie.value)
    }
    return cookies
  }, new NullProtoObj())

const getHeaders = headers =>
  Object.entries(headers ?? {}).reduce((normalized, [name, value]) => {
    const key = name.toLowerCase()
    normalized[key] = (normalized[key] || []).concat(value)
    return normalized
  }, new NullProtoObj())

const getHeader = (headers, name) => {
  name = name.toLowerCase()
  let result
  Object.keys(headers ?? {}).find(
    key => name === key.toLowerCase() && (result = headers[key])
  )
  return result
}

const getMeta = metas =>
  metas.reduce((acc, { name, property, content = null }) => {
    const key = name || property
    if (key) acc[key.toLowerCase()] = [content]
    return acc
  }, {})

const resolveUrl = (src, baseUrl) => {
  try {
    return new URL(src, baseUrl).href
  } catch (_) {
    // ASCII whitespace is an empty relative URL. Against about:blank the
    // parser throws, and the raw whitespace would pass filter(Boolean).
    return /^[\t\n\f\r\v ]*$/.test(src) ? '' : src
  }
}

const getScriptSrc = (scripts, baseUrl) => [
  ...new Set(
    scripts
      .filter(({ src }) => src !== undefined)
      .map(({ src }) => resolveUrl(src, baseUrl))
      .filter(Boolean)
  )
]

const analyzeInTurns = async items => {
  const detections = []
  await nextTurn()
  let sliceStart = performance.now()
  for (const technology of wappalyzer.technologies) {
    if (performance.now() - sliceStart >= SLICE_MS) {
      await nextTurn()
      sliceStart = performance.now()
    }
    for (const detection of wappalyzer.analyze(items, [technology])) {
      detections.push(detection)
    }
  }
  return detections
}

module.exports = async ({ url, headers, html }) => {
  loadTechnologies()
  const page = Buffer.isBuffer(html) ? html.toString() : html
  const { href: baseUrl } = new URL(url ?? 'about:blank')
  const { meta, script } = elements(page, ELEMENT_TAGS, ELEMENT_OPTIONS)

  const normalizedHeaders = getHeaders(headers)

  const detections = await analyzeInTurns({
    url,
    meta: getMeta(meta),
    headers: normalizedHeaders,
    scriptSrc: getScriptSrc(script, baseUrl),
    cookies: getCookies(normalizedHeaders['set-cookie']),
    html: page
  })

  return wappalyzer.resolve(detections)
}

module.exports.getHeader = getHeader
