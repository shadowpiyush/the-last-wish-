import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import {
  markdown,
  completedTopicIds,
  reconcileSubject,
  taskFields,
  validState,
  validTask,
} from '../../../public/spt/model.mjs'
import exampleSeed from '../../../public/spt/seed.json' with { type: 'json' }

const locks = new Map()
export const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PUT, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-SPT-Account',
  'Cache-Control': 'no-store',
}
const json = (value, status = 200) =>
  Response.json(value, { status, headers: cors })
const error = (message, status) => json({ error: message }, status)

async function transact(file, method, path, body, seed, subject) {
  let state,
    fresh = false
  try {
    state = JSON.parse(await readFile(file, 'utf8'))
    if (subject) state = reconcileSubject(state, seed)
    if (!validState(state, seed)) throw Error('Invalid stored syllabus')
  } catch (e) {
    if (e.code !== 'ENOENT') throw e
    state = structuredClone(seed)
    fresh = true
  }
  let result,
    status = 200
  if (path === 'state' && method === 'PUT') {
    if (!validState(body, seed)) {
      if (
        subject &&
        Array.isArray(body?.courses) &&
        !validState({ ...body, todos: [] }, seed)
      )
        return error('The uploaded syllabus changed. Reload and retry.', 409)
      return error('Invalid syllabus state', 400)
    }
    state = body
  } else if (path === 'reset' && method === 'POST') {
    state = structuredClone(seed)
  } else if (path === 'todos' && method === 'POST') {
    const task = { id: randomUUID(), ...body }
    if (
      !validTask(
        task,
        seed.courses.map((c) => c.code),
      )
    )
      return error('Invalid task', 400)
    if (state.todos.some((t) => t.id === task.id))
      return error('Duplicate task ID', 409)
    state.todos.push(task)
    result = task
    status = 201
  } else if (
    /^todos\/[\w-]+$/.test(path) &&
    ['PATCH', 'DELETE'].includes(method)
  ) {
    const index = state.todos.findIndex((t) => t.id === path.slice(6))
    if (index < 0) return error('Task not found', 404)
    if (method === 'DELETE') {
      state.todos.splice(index, 1)
      status = 204
    } else {
      if (
        !body ||
        Array.isArray(body) ||
        typeof body !== 'object' ||
        Object.keys(body).some((k) => !taskFields.includes(k))
      )
        return error('Invalid task fields', 400)
      result = { ...state.todos[index], ...body }
      if (
        !validTask(
          result,
          seed.courses.map((c) => c.code),
        )
      )
        return error('Invalid task', 400)
      state.todos[index] = result
    }
  } else if (!(method === 'GET' && ['state', 'export.md'].includes(path))) {
    return error('Unknown endpoint or method', 404)
  }
  if (fresh || method !== 'GET') {
    state.updatedAt = new Date().toISOString()
    const temp = file + '.' + randomUUID()
    try {
      await writeFile(temp, JSON.stringify(state), { flag: 'wx', mode: 0o600 })
      await rename(temp, file)
    } finally {
      await rm(temp, { force: true })
    }
  }
  if (path === 'export.md')
    return new Response(markdown(state), {
      headers: { ...cors, 'Content-Type': 'text/markdown; charset=utf-8' },
    })
  return status === 204
    ? new Response(null, { status, headers: cors })
    : json(result ?? state, status)
}

function stateFile(userId, subject) {
  return join(
    process.env.SPT_DATA_DIR || '.spt-data',
    encodeURIComponent(userId) + (subject ? '.' + subject : '') + '.json',
  )
}

// Atomic file replacement lets the overview read a complete snapshot without
// creating progress files for subjects the student has never opened.
export async function savedTopicIds(userId, subject) {
  try {
    const state = JSON.parse(await readFile(stateFile(userId, subject), 'utf8'))
    return { completed: completedTopicIds(state), updatedAt: state.updatedAt }
  } catch (error) {
    if (error.code === 'ENOENT')
      return { completed: new Set(), updatedAt: null }
    throw error
  }
}

// Serialize the entire read/modify/rename transaction per student in this process.
export async function syllabusRequest(
  request,
  path,
  userId,
  { subject = '', seed = exampleSeed } = {},
) {
  let body
  if (
    ['PUT', 'PATCH'].includes(request.method) ||
    (path === 'todos' && request.method === 'POST')
  ) {
    try {
      const chunks = []
      let bytes = 0
      for await (const chunk of request.body ?? []) {
        bytes += chunk.length
        if (bytes > 1048576) return error('Payload too large', 413)
        chunks.push(chunk)
      }
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    } catch {
      return error('Invalid JSON', 400)
    }
  }
  const dir = process.env.SPT_DATA_DIR || '.spt-data'
  await mkdir(dir, { recursive: true, mode: 0o700 })
  const file = stateFile(userId, subject)
  const next = (locks.get(file) ?? Promise.resolve())
    .catch(() => {})
    .then(() => transact(file, request.method, path, body, seed, subject))
  locks.set(file, next)
  try {
    return await next
  } finally {
    if (locks.get(file) === next) locks.delete(file)
  }
}
