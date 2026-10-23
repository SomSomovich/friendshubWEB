/** Run: node --import tsx --test scripts/push-video-recorder-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

function moduleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
}

function deferred() {
  let resolve
  let reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

function hookHarness() {
  return {
    account: null,
    refs: [],
    state: [],
    cursor: 0,
    effect: null,
    useRef(initial) {
      const index = this.cursor++
      this.refs[index] ??= { current: initial }
      return this.refs[index]
    },
    useState(initial) {
      const index = this.cursor++
      this.state[index] ??= initial
      return [this.state[index], (value) => {
        this.state[index] = typeof value === 'function' ? value(this.state[index]) : value
      }]
    },
    useCallback(callback) {
      this.cursor += 1
      return callback
    },
    useEffect(callback, dependencies) {
      const old = this.effect
      const changed = old === null || dependencies.some((value, index) => value !== old.dependencies[index])
      if (changed) {
        old?.cleanup?.()
        this.effect = { dependencies, cleanup: callback() }
      }
    },
    render(hook) {
      this.cursor = 0
      return hook()
    },
    cleanup() {
      this.effect?.cleanup?.()
      this.effect = null
    },
  }
}

function replaceGlobal(name, value) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, name)
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value })
  return () => {
    if (previous === undefined) delete globalThis[name]
    else Object.defineProperty(globalThis, name, previous)
  }
}

async function loadPushRegistration(harness, ensure) {
  const react = moduleUrl(`
    export const useEffect = (...args) => globalThis.__hookHarness.useEffect(...args)
    export const useRef = (...args) => globalThis.__hookHarness.useRef(...args)
  `)
  const push = moduleUrl(`
    export const ensurePushRegistered = (...args) => globalThis.__pushEnsure(...args)
  `)
  const activeAccount = moduleUrl(`
    export const useActiveAccount = () => globalThis.__hookHarness.account
  `)
  globalThis.__hookHarness = harness
  globalThis.__pushEnsure = ensure
  let source = await readFile(new URL('../src/hooks/usePushRegistration.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
    .replace("from 'react'", `from '${react}'`)
    .replace("from '../pwa/push'", `from '${push}'`)
    .replace("from './useActiveAccount'", `from '${activeAccount}'`)
  return import(moduleUrl(source))
}

async function loadVideoRecorder(harness) {
  const react = moduleUrl(`
    export const useCallback = (...args) => globalThis.__hookHarness.useCallback(...args)
    export const useEffect = (...args) => globalThis.__hookHarness.useEffect(...args)
    export const useRef = (...args) => globalThis.__hookHarness.useRef(...args)
    export const useState = (...args) => globalThis.__hookHarness.useState(...args)
  `)
  const webm = moduleUrl('export const markVideoCircleWebm = async (blob) => blob')
  globalThis.__hookHarness = harness
  let source = await readFile(new URL('../src/hooks/useVideoCircleRecorder.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
    .replace("from 'react'", `from '${react}'`)
    .replace("from '../attachments/webm'", `from '${webm}'`)
  return import(moduleUrl(source))
}

test('an active account retries a shared pending push registration after the old account effect is cancelled', async () => {
  const harness = hookHarness()
  const requests = []
  const ensure = (account) => {
    const request = deferred()
    requests.push({ accountId: account.id, ...request })
    return request.promise
  }
  const restore = [
    replaceGlobal('__hookHarness', harness),
    replaceGlobal('__pushEnsure', ensure),
    replaceGlobal('Notification', { permission: 'granted' }),
    replaceGlobal('navigator', { onLine: true }),
  ]
  const scheduled = []
  const cleared = new Set()
  const previousWarn = console.warn
  console.warn = () => {}
  const previousTimeout = replaceGlobal('setTimeout', (callback, delay) => {
    const timer = { callback, delay }
    scheduled.push(timer)
    return timer
  })
  const previousClearTimeout = replaceGlobal('clearTimeout', (timer) => cleared.add(timer))
  const previousWindow = replaceGlobal('window', {
    addEventListener() {},
    removeEventListener() {},
  })

  try {
    const { usePushRegistration } = await loadPushRegistration(harness, ensure)
    const render = (account) => {
      harness.account = account
      harness.render(usePushRegistration)
    }
    render({ id: 'account-a', sessionToken: 'token-a', deviceNumber: 1 })
    render({ id: 'account-b', sessionToken: 'token-b', deviceNumber: 1 })
    render({ id: 'account-a', sessionToken: 'token-a', deviceNumber: 1 })

    assert.deepEqual(requests.map(({ accountId }) => accountId), ['account-a', 'account-b'])
    requests[0].reject(new Error('temporary network failure'))
    await new Promise((resolve) => setImmediate(resolve))

    assert.equal(scheduled.length, 1, 'the current account lifecycle should own a retry timer')
    assert.equal(scheduled[0].delay, 1_000)
    scheduled[0].callback()
    await Promise.resolve()
    assert.deepEqual(requests.map(({ accountId }) => accountId), ['account-a', 'account-b', 'account-a'])

    requests[2].resolve({ kind: 'subscribed' })
    await new Promise((resolve) => setImmediate(resolve))
  } finally {
    harness.cleanup()
    console.warn = previousWarn
    previousWindow()
    previousClearTimeout()
    previousTimeout()
    for (const restoreGlobal of restore.reverse()) restoreGlobal()
  }
})

test('a MediaRecorder error that leaves the recorder inactive immediately releases capture tracks', async () => {
  const harness = hookHarness()
  const stoppedTracks = []
  const cameraRequests = []
  const makeTrack = (kind) => ({
    kind,
    stop() { stoppedTracks.push(kind) },
    async applyConstraints() {},
  })
  const makeStream = (kind) => {
    const track = makeTrack(kind)
    return {
      getTracks: () => [track],
      getVideoTracks: () => kind === 'camera' || kind === 'canvas' ? [track] : [],
      getAudioTracks: () => kind === 'audio' ? [track] : [],
    }
  }
  let canvasStream
  class FakeCanvas {
    width = 0
    height = 0
    getContext() { return { drawImage() {} } }
    captureStream() {
      canvasStream = makeStream('canvas')
      return canvasStream
    }
  }
  class FakeMediaStream {
    constructor(tracks) { this.tracks = tracks }
  }
  class FakeMediaRecorder {
    static instances = []
    static isTypeSupported() { return true }
    constructor(stream, options) {
      this.stream = stream
      this.mimeType = options.mimeType
      this.state = 'inactive'
      this.listeners = new Map()
      FakeMediaRecorder.instances.push(this)
    }
    addEventListener(name, callback) {
      const listeners = this.listeners.get(name) ?? []
      listeners.push(callback)
      this.listeners.set(name, listeners)
    }
    dispatch(name, event = {}) {
      for (const callback of this.listeners.get(name) ?? []) callback(event)
    }
    start() { this.state = 'recording' }
    failAndBecomeInactive() {
      this.state = 'inactive'
      this.dispatch('error', { error: new Error('capture failed') })
    }
    stop() {
      this.state = 'inactive'
      this.dispatch('stop')
    }
  }
  const video = {
    videoWidth: 640,
    videoHeight: 480,
    srcObject: null,
    async play() {},
    pause() {},
    addEventListener() {},
    removeEventListener() {},
  }
  const restore = [
    replaceGlobal('__hookHarness', harness),
    replaceGlobal('navigator', {
      mediaDevices: {
        async getUserMedia(constraints) {
          const stream = makeStream(constraints.audio ? 'audio' : 'camera')
          cameraRequests.push(stream)
          return stream
        },
      },
    }),
    replaceGlobal('HTMLCanvasElement', FakeCanvas),
    replaceGlobal('MediaStream', FakeMediaStream),
    replaceGlobal('MediaRecorder', FakeMediaRecorder),
    replaceGlobal('document', { createElement: () => new FakeCanvas() }),
    replaceGlobal('requestAnimationFrame', () => 1),
    replaceGlobal('cancelAnimationFrame', () => {}),
    replaceGlobal('setInterval', () => 1),
    replaceGlobal('clearInterval', () => {}),
    replaceGlobal('window', {
      setTimeout,
      clearTimeout,
    }),
  ]
  const previousWarn = console.warn
  console.warn = () => {}

  try {
    const { useVideoCircleRecorder } = await loadVideoRecorder(harness)
    const recorder = useVideoCircleRecorder({ current: video })
    assert.equal(await recorder.start(), true)
    assert.equal(FakeMediaRecorder.instances.length, 1)

    FakeMediaRecorder.instances[0].failAndBecomeInactive()

    assert.deepEqual(stoppedTracks.sort(), ['audio', 'camera', 'canvas'])
    assert.equal(harness.state[0], false, 'recording state must reset as soon as the error is handled')
    assert.equal(await recorder.finish(), null)

    assert.equal(await recorder.start(), true, 'a failed take must not leave the recorder reference blocking the next take')
    assert.equal(FakeMediaRecorder.instances.length, 2)
    recorder.cancel()
  } finally {
    harness.cleanup()
    console.warn = previousWarn
    for (const restoreGlobal of restore.reverse()) restoreGlobal()
  }
})
