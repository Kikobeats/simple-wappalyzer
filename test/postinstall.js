'use strict'

const { mkdtemp, readFile, rm } = require('fs/promises')
const { execFile } = require('child_process')
const { promisify } = require('util')
const { createServer } = require('http')
const { tmpdir } = require('os')
const path = require('path')
const test = require('ava')

const POSTINSTALL = path.resolve(__dirname, '../scripts/postinstall.js')
const OFFLINE = path.resolve(__dirname, 'helpers/offline.js')
const DATA_PATH = 'raw.githubusercontent.com/enthec/webappanalyzer/main/src'
const POSTINSTALL_TIMEOUT_MS = 30000
const TECHNOLOGY_FILES = ['_', ...'abcdefghijklmnopqrstuvwxyz']
const CATEGORIES = { 1: { name: 'CMS' } }

const UPSTREAM = {
  [`${DATA_PATH}/categories.json`]: CATEGORIES,
  ...Object.fromEntries(
    TECHNOLOGY_FILES.map(file => [
      `${DATA_PATH}/technologies/${file}.json`,
      { [`Technology ${file}`]: { cats: [1] } }
    ])
  )
}

const runPostinstall = async (t, upstream) => {
  const server = createServer((req, res) => {
    const body = upstream[`${req.headers.host}${req.url}`]
    res.statusCode = body ? 200 : 404
    res.end(JSON.stringify(body))
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const cwd = await mkdtemp(path.join(tmpdir(), 'postinstall-'))

  t.context.cleanup = async () => {
    server.close()
    await rm(cwd, { recursive: true, force: true })
  }

  const { stderr } = await promisify(execFile)(
    process.execPath,
    ['--require', OFFLINE, POSTINSTALL, '--force'],
    {
      cwd,
      env: { ...process.env, OFFLINE_PORT: String(server.address().port) },
      timeout: POSTINSTALL_TIMEOUT_MS
    }
  )

  const read = async file =>
    JSON.parse(await readFile(path.join(cwd, 'src', file), 'utf8'))

  return { read, stderr }
}

test.afterEach.always(t => t.context.cleanup())

test('write the downloaded technologies and categories', async t => {
  const { read } = await runPostinstall(t, UPSTREAM)

  t.deepEqual(await read('categories.json'), CATEGORIES)
  t.deepEqual(
    Object.keys(await read('technologies.json')).sort(),
    TECHNOLOGY_FILES.map(file => `Technology ${file}`).sort()
  )
})

test('report a failed download without failing the install', async t => {
  const { read, stderr } = await runPostinstall(t, {})

  t.regex(stderr, /HTTPError.*404/)
  await t.throwsAsync(read('categories.json'))
})
