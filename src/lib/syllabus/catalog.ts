import type { SupabaseClient } from '@supabase/supabase-js'
import { savedTopicIds } from './api.mjs'

export async function branches(client: SupabaseClient) {
  const { data, error } = await client
    .from('branches')
    .select('id,name,code,programs(short_code)')
    .order('name')
  if (error) throw error
  return data
}

export async function subjects(client: SupabaseClient, branch: string) {
  const { data, error } = await client
    .from('subjects')
    .select('id,subject_code,subject_name,semester_number')
    .neq('status', 'pyq_archive')
    .eq('branch_id', branch)
    .order('semester_number')
    .order('subject_code')
  if (error) throw error
  return data
}

export async function subjectSeed(client: SupabaseClient, id: string) {
  const { data, error } = await client
    .from('subjects')
    .select(
      'subject_code,subject_name,syllabus_units(id,unit_number,unit_title,description,syllabus_topics(id,topic_order,title,details))',
    )
    .neq('status', 'pyq_archive')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  if (!data) return null
  const units = data.syllabus_units
    .sort((a, b) => a.unit_number - b.unit_number)
    .map((unit) => ({
      id: unit.id,
      title: `Unit ${unit.unit_number}: ${unit.unit_title}`,
      description: unit.description ?? '',
      topics: unit.syllabus_topics
        .sort((a, b) => a.topic_order - b.topic_order)
        .map((topic) => ({
          id: topic.id,
          title: topic.title,
          details: topic.details ?? '',
          sourceType: 'syllabus',
          completed: false,
        })),
    }))
  return {
    version: 1,
    courses: [{ code: data.subject_code, name: data.subject_name, units }],
    todos: [],
  }
}

export async function semesterProgress(
  client: SupabaseClient,
  userId: string,
  branch: string,
  semester: number,
) {
  const { data, error } = await client
    .from('subjects')
    .select('id,subject_code,subject_name,syllabus_units(syllabus_topics(id))')
    .neq('status', 'pyq_archive')
    .eq('branch_id', branch)
    .eq('semester_number', semester)
    .order('subject_code')
  if (error) throw error
  return Promise.all(
    data.map(async (subject) => {
      const { completed, updatedAt } = await savedTopicIds(userId, subject.id)
      const topics = subject.syllabus_units.flatMap((unit) =>
        unit.syllabus_topics.map((t) => ({
          id: t.id,
          completed: completed.has(t.id),
        })),
      )
      return {
        id: subject.id,
        code: subject.subject_code,
        name: subject.subject_name,
        updatedAt,
        topics,
      }
    }),
  )
}
