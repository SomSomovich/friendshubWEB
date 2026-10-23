/** Run: node --import tsx --test scripts/voice-recorder-regressions.test.mjs */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

let testModuleId = 0

function moduleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
}

function createHookRuntime() {
  const states = []
  const refs = []
  return {
    stateIndex: 0,
    refIndex: 0,
    beginRender() {
      this.stateIndex = 0
      this.refIndex = 0
    },
    useState(initial) {
      const index = this.stateIndex++
      if (!(index in states)) states[index] = initial
      return [states[index], (next) => {
        states[index] = typeof next === 'function' ? next(states[index]) : next
      }]
    },
    useRef(initial) {
      const index = this.refIndex++
      if (!(index in refs)) refs[index] = { current: initial }
      return refs[index]
    },
  }
}

async function loadRecorder(runtime) {
  const hooks = moduleUrl(`
    export function useCallback(callback) { return callback }
    export function useEffect() {}
    export function useRef(initial) { return globalThis.__voiceTestHooks.useRef(initial) }
    export function useState(initial) { return globalThis.__voiceTestHooks.useState(initial) }
  `)
  let source = await readFile(new URL('../src/hooks/useVoiceRecorder.ts', import.meta.url), 'utf8')
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText.replace("from 'react'", `from '${hooks}'`)
  globalThis.__voiceTestHooks = runtime
  return import(moduleUrl(`${source}\n// regression ${++testModuleId}`))
}

test('a cancelled recorder cannot append its final chunk to the next take', async () => {
  const runtime = createHookRuntime()
  const originalHooks = globalThis.__voiceTestHooks
  const module = await loadRecorder(runtime)
  runtime.beginRender()

  const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  const originalRecorder = Object.getOwnPropertyDescriptor(globalThis, 'MediaRecorder')
  const originalNow = Date.now
  let now = 1000
  Date.now = () => now

  class FakeMediaRecorder {
    static instances = []
    static isTypeSupported() { return true }
    constructor(stream) {
      this.stream = stream
      this.mimeType = 'audio/webm'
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
    stop() {
      this.state = 'inactive'
      this.stopHook?.()
    }
  }

  const stream = { getTracks: () => [{ stop() {} }] }
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { mediaDevices: { getUserMedia: async () => stream } } })
  Object.defineProperty(globalThis, 'MediaRecorder', { configurable: true, value: FakeMediaRecorder })

  try {
    const recorder = module.useVoiceRecorder()
    await recorder.start()
    const cancelledTake = FakeMediaRecorder.instances[0]
    recorder.cancel()
    await recorder.start()
    const nextTake = FakeMediaRecorder.instances[1]
    cancelledTake.dispatch('dataavailable', { data: new Blob(['discarded take']) })
    nextTake.dispatch('dataavailable', { data: new Blob(['current take']) })
    nextTake.stopHook = () => nextTake.dispatch('stop')
    now += 600

    const result = await recorder.finish()
    assert.equal(await result.text(), 'current take')
  } finally {
    Date.now = originalNow
    globalThis.__voiceTestHooks = originalHooks
    if (originalNavigator === undefined) delete globalThis.navigator
    else Object.defineProperty(globalThis, 'navigator', originalNavigator)
    if (originalRecorder === undefined) delete globalThis.MediaRecorder
    else Object.defineProperty(globalThis, 'MediaRecorder', originalRecorder)
  }
})

test('starting without browser recording support returns false and exposes its error', async () => {
  const runtime = createHookRuntime()
  const originalHooks = globalThis.__voiceTestHooks
  const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  const originalRecorder = Object.getOwnPropertyDescriptor(globalThis, 'MediaRecorder')

  try {
    const module = await loadRecorder(runtime)
    runtime.beginRender()
    const recorder = module.useVoiceRecorder()
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: {} })
    Object.defineProperty(globalThis, 'MediaRecorder', { configurable: true, value: undefined })

    assert.equal(await recorder.start(), false)
    runtime.beginRender()
    assert.equal(module.useVoiceRecorder().error, 'unsupported')
  } finally {
    globalThis.__voiceTestHooks = originalHooks
    if (originalNavigator === undefined) delete globalThis.navigator
    else Object.defineProperty(globalThis, 'navigator', originalNavigator)
    if (originalRecorder === undefined) delete globalThis.MediaRecorder
    else Object.defineProperty(globalThis, 'MediaRecorder', originalRecorder)
  }
})
