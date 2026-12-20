/**
 * Host half of the composer screenshot shortcut.
 *
 * One owner-only HTTP route captures the desktop on the machine running DSH and
 * returns the image as base64. The Client half turns that image into a draft
 * attachment in the current composer.
 */
import { execFile, spawn } from 'node:child_process'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

export const inject = ['webServer']

const ROUTE = '/api/screenshot-8475ee16/capture'
const GLOBAL_CONFIG_ROUTE = '/api/screenshot-8475ee16/global-hotkeys'
const GLOBAL_STREAM_ROUTE = '/api/screenshot-8475ee16/global-stream'
const SHOT_ROUTE = '/api/screenshot-8475ee16/shot'
const MAX_BUFFER = 128 * 1024 * 1024
const PROCESS_TIMEOUT_MS = 30_000
const HOTKEY_HELPER_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'bin', 'win32', 'hotkeys.exe')
const MOD_NOREPEAT = 0x4000
const RESERVED_PRIMARY = new Set(['KeyC', 'KeyV', 'KeyX', 'KeyZ', 'KeyY', 'KeyQ', 'KeyH'])
const VK_BY_CODE = {
  Space: 0x20, Tab: 0x09, Enter: 0x0d, Backspace: 0x08, Insert: 0x2d, Delete: 0x2e,
  Home: 0x24, End: 0x23, PageUp: 0x21, PageDown: 0x22,
  ArrowLeft: 0x25, ArrowUp: 0x26, ArrowRight: 0x27, ArrowDown: 0x28,
}

class CaptureError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'CaptureError'
    this.code = code
  }
}

class GlobalHotkeyError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'GlobalHotkeyError'
    this.code = code
  }
}

/**
 * Run one helper process without a shell.
 * @param {string} file - executable path or name.
 * @param {string[]} args - argument vector.
 * @returns {Promise<{stdout: Buffer, stderr: Buffer}>} captured process output.
 */
function runProcess(file, args) {
  return new Promise((resolve, reject) => {
    execFile(file, args, {
      encoding: 'buffer',
      maxBuffer: MAX_BUFFER,
      timeout: PROCESS_TIMEOUT_MS,
      windowsHide: true,
    }, (error, stdout, stderr) => {
      if (error !== null) {
        if (error.code === 'ENOENT') {
          reject(new CaptureError('capture-unavailable', `Screen capture helper not found: ${file}`))
          return
        }
        const detail = String(stderr ?? '').trim().split(/\r?\n/).slice(-3).join(' ').slice(0, 400)
        const reason = error.killed === true ? 'Screen capture timed out.' : (detail || error.message)
        reject(new CaptureError('capture-failed', reason))
        return
      }
      resolve({ stdout, stderr })
    })
  })
}

/**
 * Parse the helper's three-line protocol: mime type, extension, base64 data.
 * @param {Buffer} output - helper standard output.
 * @returns {{mimeType: string, extension: string, data: string}} validated image payload.
 */
function parseHelperOutput(output) {
  const lines = output.toString('utf8').replace(/\r/gu, '').trim().split('\n')
  const mimeType = (lines[0] ?? '').trim()
  const extension = (lines[1] ?? '').trim()
  const data = lines.slice(2).join('').replace(/\s+/gu, '')
  const validType = mimeType === 'image/png' && extension === 'png'
  if (!validType || data === '' || !/^[A-Za-z0-9+/]+={0,2}$/u.test(data)) {
    throw new CaptureError('capture-failed', 'The screen capture helper returned an invalid image.')
  }
  return { mimeType, extension, data }
}

/**
 * Capture the whole Windows virtual desktop through the bundled DPI-aware helper.
 * @returns {Promise<{mimeType: string, extension: string, data: string}>} captured image.
 */
async function captureWindows() {
  const result = await runProcess(HOTKEY_HELPER_PATH, ['--capture'])
  return parseHelperOutput(result.stdout)
}

/**
 * Capture the primary macOS display with the system screencapture tool.
 * @returns {Promise<{mimeType: string, extension: string, data: string}>} captured image.
 */
async function captureMac() {
  const result = await runProcess('/usr/sbin/screencapture', ['-x', '-t', 'png', '-'])
  if (result.stdout.length === 0) throw new CaptureError('capture-empty', 'The screen capture was empty.')
  return { mimeType: 'image/png', extension: 'png', data: result.stdout.toString('base64') }
}

/** Capture the local desktop on a supported platform. */
async function captureScreen() {
  if (process.platform === 'win32') return captureWindows()
  if (process.platform === 'darwin') return captureMac()
  throw new CaptureError('unsupported-platform', 'Screenshots are supported on Windows and macOS only.')
}

/** Local-time filename stem for one capture. */
function timestamp(date) {
  const pad = value => String(value).padStart(2, '0')
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
}

/** Map one supported physical key code to a Win32 virtual-key number. */
function vkForCode(code) {
  if (/^Key[A-Z]$/u.test(code)) return code.charCodeAt(3)
  if (/^Digit[0-9]$/u.test(code)) return 0x30 + Number(code[5])
  if (/^F([1-9]|1[0-9]|2[0-4])$/u.test(code)) return 0x70 + Number(code.slice(1)) - 1
  return VK_BY_CODE[code]
}

/** Validate and normalize a global binding received from the client. */
function globalBinding(value) {
  if (value === null || typeof value !== 'object' || typeof value.code !== 'string') return null
  const binding = {
    code: value.code,
    ctrl: value.ctrl === true,
    alt: value.alt === true,
    shift: value.shift === true,
    meta: value.meta === true,
  }
  if (!binding.ctrl && !binding.alt && !binding.meta) return null
  if (vkForCode(binding.code) === undefined) return null
  const primary = process.platform === 'darwin' ? binding.meta : binding.ctrl
  if (primary && RESERVED_PRIMARY.has(binding.code)) return null
  if (primary && binding.code === 'KeyA' && !binding.shift) return null
  return binding
}

function sameBinding(a, b) {
  return a.code === b.code && a.ctrl === b.ctrl && a.alt === b.alt && a.shift === b.shift && a.meta === b.meta
}

function hotkeyArguments(binding) {
  const modifiers = MOD_NOREPEAT
    | (binding.ctrl ? 0x0002 : 0)
    | (binding.alt ? 0x0001 : 0)
    | (binding.shift ? 0x0004 : 0)
    | (binding.meta ? 0x0008 : 0)
  return [String(modifiers), String(vkForCode(binding.code))]
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/** Write one JSON response. */
function sendJson(response, status, payload) {
  const body = JSON.stringify(payload)
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  response.end(body)
}

/**
 * Register the owner-only capture route for the plugin's lifetime.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host plugin context.
 */
export function apply(ctx) {
  let helper = null
  let helperKey = ''
  let helperReady = false
  let helperTail = Promise.resolve()
  let eventSeq = 0
  let shotSeq = 0
  const events = []
  const shots = new Map()
  const streams = new Set()

  const queueHotkey = (mode, shotId) => {
    eventSeq += 1
    const event = { seq: eventSeq, mode }
    if (shotId !== undefined) event.shotId = shotId
    events.push(event)
    if (events.length > 50) events.shift()
    for (const response of [...streams]) {
      try { response.write(`event: hotkey\ndata: ${JSON.stringify(event)}\n\n`) }
      catch { streams.delete(response) }
    }
  }

  const stopHelper = () => {
    const child = helper
    helper = null
    helperReady = false
    helperKey = ''
    if (child === null || child.exitCode !== null) return Promise.resolve()
    return new Promise((resolve) => {
      let settled = false
      const finish = () => {
        if (settled) return
        settled = true
        resolve()
      }
      child.once('exit', finish)
      try { child.kill() } catch { finish() }
      setTimeout(finish, 600)
    })
  }

  const startHelper = (region, fullscreen) => new Promise((resolve, reject) => {
    const args = [String(process.pid), String(process.ppid ?? 0), ...hotkeyArguments(region), ...hotkeyArguments(fullscreen)]
    let child
    try {
      child = spawn(HOTKEY_HELPER_PATH, args, { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true })
    } catch (error) {
      reject(error)
      return
    }
    let settled = false
    let buffer = ''
    let stderr = ''
    const timer = setTimeout(() => fail(new Error('Global hotkey helper timed out.')), 6000)

    function fail(error) {
      if (settled) return
      settled = true
      clearTimeout(timer)
      try { child.kill() } catch {}
      reject(error)
    }

    function handleLine(line) {
      if (line.startsWith('shot ')) {
        if (!settled) return
        const split = line.indexOf(' ', 5)
        if (split < 0) return
        const mode = line.slice(5, split)
        const data = line.slice(split + 1)
        if ((mode !== 'region' && mode !== 'fullscreen') || data === '') return
        shotSeq += 1
        const id = String(shotSeq)
        shots.set(id, { name: `screenshot-${timestamp(new Date())}.png`, mimeType: 'image/png', data })
        setTimeout(() => shots.delete(id), 30000).unref?.()
        queueHotkey(mode, id)
        return
      }
      const value = line.trim()
      if (value === 'ready') {
        if (settled) return
        settled = true
        clearTimeout(timer)
        helper = child
        helperReady = true
        resolve(child)
        return
      }
      if (value.startsWith('shot-error ')) {
        if (!settled) return
        const mode = value.split(' ')[1]
        if (mode === 'region' || mode === 'fullscreen') queueHotkey(mode)
        return
      }
      if (value.startsWith('error ') && !settled) fail(new Error(value))
    }

    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (chunk) => {
      buffer += chunk
      let newline
      while ((newline = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, newline)
        buffer = buffer.slice(newline + 1)
        handleLine(line)
      }
    })
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (chunk) => { stderr = (stderr + chunk).slice(-400) })
    child.once('error', (error) => fail(error))
    child.once('exit', (code, signal) => {
      if (!settled) {
        fail(new Error(stderr.trim() || `Global hotkey helper exited (${code ?? signal ?? 'unknown'}).`))
        return
      }
      if (helper === child) {
        helper = null
        helperReady = false
        helperKey = ''
      }
    })
  })

  const configureGlobal = (payload) => {
    const task = async () => {
      const enabled = payload !== null && typeof payload === 'object' && payload.enabled !== false
      if (!enabled) {
        await stopHelper()
        events.length = 0
        return { active: false }
      }
      if (process.platform !== 'win32') {
        throw new GlobalHotkeyError('unsupported-platform', 'Global shortcuts are supported on Windows only.')
      }
      const region = globalBinding(payload.region)
      const fullscreen = globalBinding(payload.fullscreen)
      if (region === null || fullscreen === null) {
        throw new GlobalHotkeyError('invalid-binding', 'Unsupported or invalid global shortcut.')
      }
      if (sameBinding(region, fullscreen)) {
        throw new GlobalHotkeyError('duplicate-binding', 'The two global shortcuts must differ.')
      }
      const key = JSON.stringify([region, fullscreen])
      if (helper !== null && helperReady && helperKey === key) return { active: true }
      await stopHelper()
      events.length = 0
      let lastError = null
      for (let attempt = 0; attempt < 3; attempt += 1) {
        if (attempt > 0) await delay(220)
        try {
          await startHelper(region, fullscreen)
          helperKey = key
          return { active: true }
        } catch (error) {
          lastError = error
        }
      }
      throw new GlobalHotkeyError(
        'registration-failed',
        lastError instanceof Error ? lastError.message : String(lastError),
      )
    }
    const next = helperTail.then(task, task)
    helperTail = next.catch(() => {})
    return next
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE,
    auth: 'required',
    handler: async (request, response, peer) => {
      if (peer?.principal.kind !== 'owner') {
        sendJson(response, 403, { ok: false, code: 'forbidden', message: 'Owner access required.' })
        return
      }
      if (request.method !== 'POST') {
        response.setHeader('allow', 'POST')
        sendJson(response, 405, { ok: false, code: 'method-not-allowed', message: 'POST required.' })
        return
      }
      request.resume()
      const essence = String(request.headers['content-type']).split(';', 1)[0]?.trim().toLowerCase()
      if (essence !== 'application/json') {
        sendJson(response, 415, { ok: false, code: 'unsupported-media-type', message: 'application/json required.' })
        return
      }

      try {
        const image = await captureScreen()
        const now = new Date()
        sendJson(response, 200, {
          ok: true,
          name: `screenshot-${timestamp(now)}.${image.extension}`,
          mimeType: image.mimeType,
          data: image.data,
        })
      } catch (error) {
        const failure = error instanceof CaptureError
          ? error
          : new CaptureError('capture-failed', error instanceof Error ? error.message : String(error))
        sendJson(response, 500, { ok: false, code: failure.code, message: failure.message })
      }
    },
  }), 'screenshot-shortcut: capture route')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: GLOBAL_CONFIG_ROUTE,
    auth: 'required',
    handler: async (request, response, peer) => {
      if (peer?.principal.kind !== 'owner') {
        sendJson(response, 403, { ok: false, code: 'forbidden', message: 'Owner access required.' })
        return
      }
      if (request.method !== 'POST') {
        response.setHeader('allow', 'POST')
        sendJson(response, 405, { ok: false, code: 'method-not-allowed', message: 'POST required.' })
        return
      }
      const essence = String(request.headers['content-type']).split(';', 1)[0]?.trim().toLowerCase()
      if (essence !== 'application/json') {
        sendJson(response, 415, { ok: false, code: 'unsupported-media-type', message: 'application/json required.' })
        return
      }

      let payload
      try {
        let raw = ''
        for await (const chunk of request) {
          raw += chunk
          if (raw.length > 16_384) {
            sendJson(response, 413, { ok: false, code: 'payload-too-large', message: 'Request body is too large.' })
            return
          }
        }
        payload = raw === '' ? null : JSON.parse(raw)
      } catch {
        sendJson(response, 400, { ok: false, code: 'invalid-request', message: 'Invalid JSON body.' })
        return
      }
      if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
        sendJson(response, 400, { ok: false, code: 'invalid-request', message: 'A JSON object is required.' })
        return
      }

      try {
        const registration = await configureGlobal(payload)
        sendJson(response, 200, { ok: true, ...registration })
      } catch (error) {
        const failure = error instanceof GlobalHotkeyError
          ? error
          : new GlobalHotkeyError('registration-failed', error instanceof Error ? error.message : String(error))
        const status = failure.code === 'registration-failed'
          ? 409
          : failure.code === 'unsupported-platform' ? 501 : 400
        sendJson(response, status, { ok: false, code: failure.code, message: failure.message })
      }
    },
  }), 'screenshot-shortcut: global hotkey config route')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: GLOBAL_STREAM_ROUTE,
    auth: 'required',
    handler: async (request, response, peer) => {
      if (peer?.principal.kind !== 'owner') {
        sendJson(response, 403, { ok: false, code: 'forbidden', message: 'Owner access required.' })
        return
      }
      if (request.method !== 'GET') {
        response.setHeader('allow', 'GET')
        sendJson(response, 405, { ok: false, code: 'method-not-allowed', message: 'GET required.' })
        return
      }
      const url = new URL(request.url ?? '/', 'http://localhost')
      const rawSince = url.searchParams.get('since')
      const parsedSince = rawSince === null ? -1 : Number(rawSince)
      const since = Number.isFinite(parsedSince) ? parsedSince : -1

      response.writeHead(200, {
        'content-type': 'text/event-stream; charset=utf-8',
        'cache-control': 'no-cache, no-transform',
        connection: 'keep-alive',
        'x-accel-buffering': 'no',
      })
      response.write(': connected\n\n')
      if (since >= 0) {
        for (const event of events) {
          if (event.seq > since) response.write(`event: hotkey\ndata: ${JSON.stringify(event)}\n\n`)
        }
      }
      response.write(`event: ready\ndata: ${JSON.stringify({ seq: eventSeq })}\n\n`)
      streams.add(response)

      const keepalive = setInterval(() => {
        try { response.write(': ping\n\n') }
        catch { streams.delete(response) }
      }, 20000)
      const cleanup = () => {
        streams.delete(response)
        clearInterval(keepalive)
      }
      response.on('close', cleanup)
      response.on('error', cleanup)
    },
  }), 'screenshot-shortcut: global hotkey stream route')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: SHOT_ROUTE,
    auth: 'required',
    handler: async (request, response, peer) => {
      if (peer?.principal.kind !== 'owner') {
        sendJson(response, 403, { ok: false, code: 'forbidden', message: 'Owner access required.' })
        return
      }
      if (request.method !== 'GET') {
        response.setHeader('allow', 'GET')
        sendJson(response, 405, { ok: false, code: 'method-not-allowed', message: 'GET required.' })
        return
      }
      const url = new URL(request.url ?? '/', 'http://localhost')
      const shot = shots.get(url.searchParams.get('id') ?? '')
      if (shot === undefined) {
        sendJson(response, 404, { ok: false, code: 'shot-unavailable', message: 'Screenshot is no longer available.' })
        return
      }
      sendJson(response, 200, { ok: true, ...shot })
    },
  }), 'screenshot-shortcut: captured shot route')

  ctx.effect(() => () => {
    for (const response of [...streams]) {
      try { response.end('event: closing\ndata: {}\n\n') } catch {}
    }
    streams.clear()
    const stop = helperTail.then(() => stopHelper(), () => stopHelper())
    helperTail = stop.catch(() => {})
  }, 'screenshot-shortcut: global hotkey helper')
}
