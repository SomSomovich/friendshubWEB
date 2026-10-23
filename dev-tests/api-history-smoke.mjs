/** A real Firefox check of history import and IndexedDB; no live API is called. */
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

async function waitForExit(child, timeoutMs) {
  if (child.exitCode !== null || child.signalCode !== null) return true
  return new Promise((resolveExit) => {
    const timer = setTimeout(() => {
      child.off('exit', onExit)
      resolveExit(false)
    }, timeoutMs)
    const onExit = () => {
      clearTimeout(timer)
      resolveExit(true)
    }
    child.once('exit', onExit)
  })
}

async function stopBrowser(child) {
  if (child.exitCode !== null || child.signalCode !== null) return
  child.kill('SIGTERM')
  if (await waitForExit(child, 2_000)) return
  child.kill('SIGKILL')
  if (!(await waitForExit(child, 2_000))) {
    throw new Error('[history smoke] Firefox did not exit after SIGKILL')
  }
}

const directory = await mkdtemp(join(tmpdir(), 'friendshub-history-'))
await writeFile(
  join(directory, '.env.production'),
  'VITE_API_BASE=/api/v1\nVITE_WS_URL=ws://127.0.0.1:1/ws\n',
)
let profile
let server
let browser
let timer
let complete
const localApiRequests = []
const httpRequests = []
const browserResults = []
const serverErrors = []

try {
  await build({
    configFile: false,
    envDir: directory,
    plugins: [react(), tailwindcss()],
    logLevel: 'error',
    define: {
      'process.env.NODE_ENV': '"production"',
      'import.meta.env': JSON.stringify({
        VITE_API_BASE: '/api/v1',
        VITE_WS_URL: 'ws://127.0.0.1:1/ws',
      }),
    },
    build: {
      outDir: directory,
      emptyOutDir: false,
      lib: {
        entry: resolve(process.argv[2] ?? 'dev-tests/api-history-smoke.ts'),
        formats: ['es'],
        fileName: () => 'smoke.js',
      },
    },
  })
  const styles = (await readdir(directory))
    .filter((name) => name.endsWith('.css'))
    .map((name) => `<link rel="stylesheet" href="/${name}">`)
    .join('')
  const report = new Promise((resolveReport) => { complete = resolveReport })
  server = createServer(async (request, response) => {
    try {
      httpRequests.push(`${request.method} ${request.url}`)
      if (request.method === 'POST' && request.url === '/result') {
        let body = ''
        for await (const chunk of request) {
          body += chunk
          if (body.length > 250000) {
            serverErrors.push(`oversized /result body (${body.length} chars): ${body.slice(0, 300)}`)
            throw new Error('report too large')
          }
        }
        const result = JSON.parse(body)
        browserResults.push(result)
        complete({ ...result, localApiRequests, httpRequests, browserResults })
        response.end('ok')
        return
      }
      if (request.url?.startsWith('/api/')) {
        localApiRequests.push(`${request.method} ${request.url}`)
        response.writeHead(501, { 'Content-Type': 'text/plain' }).end('unmocked local API request')
        return
      }
      if (request.url === '/') {
        response.setHeader('Content-Type', 'text/html')
        response.end(`<meta http-equiv="Content-Security-Policy" content="img-src 'self' data:">${styles}<script>window.process={env:{VITE_API_BASE:'/api/v1',VITE_WS_URL:'ws://127.0.0.1:1/ws'}};for(const kind of ['error','unhandledrejection'])window.addEventListener(kind,e=>{const d=window.__fhMockDebug;fetch('/result',{method:'POST',body:JSON.stringify({ok:false,error:(String(e.message??e.reason?.message??'')+' '+String(e.error?.stack??e.reason?.stack??e.reason??'')).slice(0,6000),debug:d?{apiBaseUrl:d.apiBaseUrl,fetchCalls:d.fetchCalls?.slice(-20),requests:d.requests?.slice(-20).map(r=>({method:r.method,path:r.path,query:String(r.query)}))}:null})})});</script><script type="module" src="/smoke.js"></script>`)
        return
      }
      const name = new URL(request.url, 'http://localhost').pathname.slice(1)
      if (!name || name.includes('..')) {
        response.writeHead(404).end()
        return
      }
      response.setHeader('Content-Type', name.endsWith('.js') ? 'text/javascript' : name.endsWith('.css') ? 'text/css' : 'application/octet-stream')
      response.end(await readFile(join(directory, name)))
    } catch (error) {
      serverErrors.push(`${request.method} ${request.url}: ${String(error)}`)
      response.writeHead(404).end()
    }
  })
  await new Promise((ready, fail) => {
    server.once('error', fail)
    server.listen(0, '127.0.0.1', ready)
  })

  profile = await mkdtemp(join(tmpdir(), 'friendshub-firefox-'))
  browser = spawn('/usr/bin/firefox', ['--headless', '--no-remote', '--profile', profile, `http://127.0.0.1:${server.address().port}`], { stdio: ['ignore', 'ignore', 'pipe'] })
  let browserErrors = ''
  browser.stderr.on('data', (chunk) => { browserErrors = (browserErrors + chunk).slice(-4000) })
  browser.on('exit', (code) => {
    if (code !== null && code !== 0) complete({ ok: false, error: `Firefox exited ${code}: ${browserErrors}` })
  })
  browser.on('error', (error) => complete({ ok: false, error: error.message }))
  timer = setTimeout(() => complete({
    ok: false,
    error: `Firefox check timed out: ${browserErrors}`,
    localApiRequests,
    httpRequests,
    browserResults,
    serverErrors,
  }), 40000)

  const result = await report
  console.log(JSON.stringify(result, null, 2))
  if (!result.ok) process.exitCode = 1
} finally {
  if (timer !== undefined) clearTimeout(timer)

  const cleanupErrors = []
  if (browser !== undefined) {
    try {
      await stopBrowser(browser)
    } catch (error) {
      cleanupErrors.push(error)
    }
  }
  if (server?.listening) {
    try {
      await new Promise((resolveClose, rejectClose) => {
        server.close((error) => error ? rejectClose(error) : resolveClose())
      })
    } catch (error) {
      cleanupErrors.push(error)
    }
  }
  for (const path of [profile, directory]) {
    if (path === undefined) continue
    try {
      await rm(path, { recursive: true, force: true })
    } catch (error) {
      cleanupErrors.push(error)
    }
  }
  if (cleanupErrors.length > 0) {
    throw new AggregateError(cleanupErrors, '[history smoke] failed to clean up temporary resources')
  }
}
