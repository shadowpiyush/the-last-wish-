import { createClient } from '@/lib/supabase/server'
import { syllabusRequest, cors } from '@/lib/syllabus/api.mjs'

import {
  branches,
  subjects,
  subjectSeed,
  semesterProgress,
} from '@/lib/syllabus/catalog'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

async function handle(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  try {
    const client = await createClient()
    const {
      data: { user },
    } = await client.auth.getUser()
    const expected = request.headers.get('X-SPT-Account')
    if (!user || (expected && expected !== user.id))
      return Response.json(
        { error: 'Sign in to this account' },
        { status: 401, headers: cors },
      )
    const path = (await context.params).path.join('/')
    const query = new URL(request.url).searchParams
    const branch = query.get('branch')
    const subject = query.get('subject')
    const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i
    if (
      (branch !== null && !uuid.test(branch)) ||
      (subject !== null && !uuid.test(subject))
    ) {
      return Response.json(
        { error: 'Invalid catalog ID' },
        { status: 400, headers: cors },
      )
    }
    if (path === 'semester' && request.method === 'GET') {
      const term = Number(query.get('semester'))
      if (!branch || !Number.isSafeInteger(term) || term < 1) {
        return Response.json(
          { error: 'Invalid branch or semester' },
          { status: 400, headers: cors },
        )
      }
      return Response.json(
        await semesterProgress(client, user.id, branch, term),
        { headers: cors },
      )
    }
    if (path === 'catalog' && request.method === 'GET') {
      return Response.json(
        branch ? await subjects(client, branch) : await branches(client),
        { headers: cors },
      )
    }
    if (subject) {
      const seed = await subjectSeed(client, subject)
      if (!seed)
        return Response.json(
          { error: 'Subject unavailable' },
          { status: 404, headers: cors },
        )
      return await syllabusRequest(request, path, user.id, { subject, seed })
    }
    return await syllabusRequest(request, path, user.id)
  } catch {
    return Response.json(
      { error: 'Syllabus storage unavailable' },
      { status: 503, headers: cors },
    )
  }
}
export {
  handle as GET,
  handle as PUT,
  handle as POST,
  handle as PATCH,
  handle as DELETE,
}
export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors })
}
