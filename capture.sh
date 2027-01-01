#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to an output directory outside the source tree}"

start_ms="$(date +%s%3N)"
if node --input-type=module <<'NODE'
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, realpathSync } from 'node:fs'
import { isAbsolute, join, relative, resolve, sep } from 'node:path'

const projectRoot = realpathSync(process.cwd())
const requestedOutput = process.env.CAPTURE_DIR || ''
const outputPath = resolve(requestedOutput)
const url = process.env.CAPTURE_URL
let browser
const started = Date.now()
const timing = (label, begin) => console.log(`[timing] ${label}: ${Date.now() - begin} ms`)
const transient = (error, label) => {
  const wrapped = new Error(`${label}: ${error?.message || error}`)
  wrapped.exitCode = 75
  return wrapped
}

if (!url || !requestedOutput || !isAbsolute(requestedOutput)) {
  throw new Error('CAPTURE_URL and an absolute CAPTURE_DIR are required.')
}
const fromProject = relative(projectRoot, outputPath)
if (fromProject === '' || (!fromProject.startsWith(`..${sep}`) && fromProject !== '..' && !isAbsolute(fromProject))) {
  throw new Error('CAPTURE_DIR must be outside the project source tree.')
}
let parsedUrl
try { parsedUrl = new URL(url) } catch { throw new Error(`Invalid CAPTURE_URL: ${url}`) }
if (!['http:', 'https:'].includes(parsedUrl.protocol)) throw new Error('CAPTURE_URL must use HTTP or HTTPS.')
mkdirSync(outputPath, { recursive: true })

const runtime = join(process.env.HOME || '', '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
let chromium, config
try {
  ;({ chromium } = require('playwright'))
  config = JSON.parse(readFileSync(join(runtime, 'linux.json'), 'utf8'))
} catch (error) {
  throw transient(error, 'Could not load the installed browser runtime')
}
if (process.platform === 'linux') {
  try { process.env.DISPLAY ||= `:${readFileSync(join(runtime, 'display'), 'utf8').trim()}` }
  catch (error) { throw transient(error, 'Could not configure the browser display') }
}
const launchOptions = { ...config.browser.launchOptions, timeout: 30000 }
if (process.platform === 'linux') {
  launchOptions.args = [...(launchOptions.args || []), '--enable-unsafe-swiftshader']
}

try {
  let begin = Date.now()
  try { browser = await chromium.launch(launchOptions) }
  catch (error) { throw transient(error, 'Browser launch failed') }
  timing('browser launch', begin)

  for (const view of [
    { name: 'desktop', width: 1440, height: 900, isMobile: false, hasTouch: false },
    { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true },
  ]) {
    begin = Date.now()
    let page
    try {
      page = await browser.newPage({ viewport: { width: view.width, height: view.height }, isMobile: view.isMobile, hasTouch: view.hasTouch, deviceScaleFactor: 1 })
      page.setDefaultNavigationTimeout(120000)
      page.setDefaultTimeout(120000)
    } catch (error) {
      throw transient(error, `${view.name} browser page setup failed`)
    }

    const pageErrors = []
    const badResponses = []
    page.on('pageerror', error => pageErrors.push(error.message))
    page.on('response', response => {
      if (response.status() >= 400 && new URL(response.url()).origin === parsedUrl.origin) {
        badResponses.push(`HTTP ${response.status()} ${response.url()}`)
      }
    })

    begin = Date.now()
    let response
    try { response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 }) }
    catch (error) {
      await page.close().catch(() => {})
      throw transient(error, `${view.name} navigation failed`)
    }
    timing(`${view.name} navigation`, begin)
    if (!response) {
      await page.close().catch(() => {})
      throw Object.assign(new Error(`${view.name} navigation returned no response.`), { exitCode: 75 })
    }
    if (response.status() >= 500 || [408, 429].includes(response.status())) {
      await page.close().catch(() => {})
      throw Object.assign(new Error(`Temporary preview response: HTTP ${response.status()}`), { exitCode: 75 })
    }
    if (!response.ok()) {
      await page.close().catch(() => {})
      throw new Error(`Preview returned HTTP ${response.status()} for ${url}`)
    }

    begin = Date.now()
    try {
      await page.locator('#screen-title .title-btn').first().waitFor({ state: 'visible', timeout: 120000 })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(700)
    } catch (error) {
      await page.close().catch(() => {})
      throw new Error(`${view.name} app did not render its title-screen controls: ${error.message}`)
    }
    timing(`${view.name} rendered content`, begin)

    if (badResponses.length) {
      await page.close().catch(() => {})
      throw new Error(`${view.name} failed to load same-origin resources: ${badResponses.join('; ')}`)
    }
    if (pageErrors.length) {
      await page.close().catch(() => {})
      throw new Error(`${view.name} reported browser runtime errors: ${pageErrors.join('; ')}`)
    }
    const visible = await page.locator('#screen-title .title-btn').first().boundingBox()
    if (!visible || visible.width < 1 || visible.height < 1) {
      await page.close().catch(() => {})
      throw new Error(`${view.name} rendered controls have no visible area.`)
    }

    begin = Date.now()
    try { await page.screenshot({ path: join(outputPath, `final-${view.name}.png`), animations: 'disabled' }) }
    catch (error) {
      await page.close().catch(() => {})
      throw transient(error, `${view.name} screenshot failed`)
    }
    timing(`${view.name} screenshot`, begin)
    begin = Date.now()
    await page.close().catch(error => { throw transient(error, `${view.name} page close failed`) })
    timing(`${view.name} page close`, begin)
    console.log(`Captured ${view.name}: ${view.width}x${view.height}`)
  }
} catch (error) {
  console.error(error)
  process.exitCode = error?.exitCode || 1
} finally {
  if (browser) {
    const begin = Date.now()
    try {
      await browser.close()
      timing('browser close', begin)
    } catch (error) {
      console.error(transient(error, 'Browser close failed'))
      process.exitCode ||= 75
    }
  }
  timing('capture total', started)
}
NODE
then
  status=0
else
  status=$?
fi
end_ms="$(date +%s%3N)"
printf '[timing] capture command: %s ms (exit %s)\n' "$((end_ms - start_ms))" "$status" >&2
exit "$status"
