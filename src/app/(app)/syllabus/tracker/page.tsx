import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export const metadata = { title: 'Syllabus Progress Tracker' }

export default async function TrackerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const client = await createClient()
  const {
    data: { user },
  } = await client.auth.getUser()
  if (!user) redirect('/auth?redirect=/syllabus/tracker')
  const { data: profile, error } = await client
    .from('profiles')
    .select('branch_id,current_semester')
    .eq('id', user.id)
    .maybeSingle()
  if (error) throw new Error('Unable to load your academic profile.')
  const context = new URLSearchParams({ account: user.id })
  if (profile?.branch_id) context.set('profileBranch', profile.branch_id)
  if (
    profile &&
    Number.isInteger(profile.current_semester) &&
    profile.current_semester > 0
  ) {
    context.set('profileSemester', String(profile.current_semester))
  }
  const selected = await searchParams
  const query = new URLSearchParams()
  for (const key of ['branch', 'semester', 'subject']) {
    const value = selected[key]
    if (typeof value === 'string') query.set(key, value)
  }
  return (
    <iframe
      title="Syllabus Progress Tracker"
      src={`/spt/syllabus-tracker.html${query.size ? '?' + query : ''}#${context}`}
      style={{
        width: '100%',
        height: 'calc(100dvh - 9rem)',
        border: 0,
        display: 'block',
      }}
    />
  )
}
