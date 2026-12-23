import { createClient } from '@/lib/supabase/server'
import type { Paper } from './papers'

export async function loadPapers(supabase: Awaited<ReturnType<typeof createClient>>, semester?: number) {
  const papers: Paper[] = []
  const size = 500
  for (;;) {
    let query = supabase.from('pyqs')
      .select('id, title, exam_year, exam_type, file_path, subjects!inner(id, subject_code, subject_name, semester_number)')
      .eq('status', 'published')
      .order('exam_year', { ascending: false })
      .order('title')
      .order('id')
    if (semester) query = query.eq('subjects.semester_number', semester)
    const { data, error } = await query.range(papers.length, papers.length + size - 1)
    if (error) throw error
    papers.push(...(data as unknown as Paper[]))
    if (data.length < size) return papers
  }
}
