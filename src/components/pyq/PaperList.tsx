'use client'

import { useMemo, useState } from 'react'
import { Calendar, FileCheck } from 'lucide-react'
import { examLabel, groupPapers, paperCode, searchKey, session, type Paper } from './papers'

const types = ['Mid Sem 1', 'Mid Sem 2', 'End Sem']
const colors: Record<string, string> = {
  'Mid-Sem': '#f59e0b',
  'End-Sem': '#e11d48',
  'Class Test': '#10b981',
  'Carry-Over': '#6366f1',
}

export function PaperList({ papers, folder = false }: { papers: Paper[]; folder?: boolean }) {
  const [query, setQuery] = useState('')
  const [exam, setExam] = useState('')
  const [semester, setSemester] = useState('')
  const [limit, setLimit] = useState(30)
  const groups = useMemo(() => groupPapers(papers), [papers])
  const options = Array.from(new Set([...types, ...papers.map(examLabel)]))
  const key = searchKey(query)
  const results = groups.filter(([p]) => {
    const s = p.subjects
    const terms = [s.subject_code, s.subject_name, p.title, session(p.exam_year), examLabel(p)]
    if (paperCode(p) === 'NCT-203' && /chemical process calculation/i.test(s.subject_name)) terms.push('NCT-205')
    if (semester && String(s.semester_number) !== semester) return false
    return (!exam || examLabel(p) === exam) && terms.some(value => searchKey(value).includes(key))
  })

  if (folder && !papers.length) return null
  return (
    <section aria-label="Question papers">
      {folder ? (
        <h3 style={{ fontSize: '1rem', marginBottom: 12 }}>Previous Year Questions (PYQ)</h3>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: '1.25rem' }}>
          <input type="search" className="form-input" style={{ flex: '2 1 255px', minWidth: 0 }}
            placeholder="Search by subject name, code or year" aria-label="Search question papers"
            value={query} onChange={event => { setQuery(event.target.value); setLimit(30) }} />
          <select className="form-select" style={{ flex: '1 1 150px' }} aria-label="Exam type"
            value={exam} onChange={event => { setExam(event.target.value); setLimit(30) }}>
            <option value="">All exams</option>
            {options.map(type => <option key={type}>{type}</option>)}
          </select>
          <select className="form-select" style={{ flex: '1 1 150px' }} aria-label="Semester"
            value={semester} onChange={event => { setSemester(event.target.value); setLimit(30) }}>
            <option value="">All semesters</option>
            {Array.from(new Set(papers.map(p => p.subjects.semester_number))).sort((a, b) => a - b)
              .map(n => <option key={n} value={n}>Semester {n}</option>)}
          </select>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '1rem' }}>
        {results.slice(0, limit).map(group => {
          const [paper] = group
          const color = colors[paper.exam_type] || '#4f46e5'
          const title = paper.title.replace(/ · (Mid Sem(?: [12])?|End Sem|Class Test|Carry-Over)( · Scan \d+)?$/, '')
          return (
            <article key={paper.id} data-liquid-glass="regular" className="glass-card"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span data-liquid-glass="thin" className="badge" style={{ backgroundColor: color + '20', color, fontWeight: 700 }}>
                  {examLabel(paper)}
                </span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Calendar size={13} /> {session(paper.exam_year)}
                </span>
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 6, lineHeight: 1.3 }}>{title}</h3>
                <span data-liquid-glass="thin" className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>
                  {paperCode(paper)} · Sem {paper.subjects.semester_number}
                </span>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: 8, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.map((item, index) => (
                  <a key={item.id} href={`/api/storage/stream?bucket=pyqs&path=${encodeURIComponent(item.file_path)}`}
                    target="_blank" rel="noopener noreferrer" data-liquid-glass="thin" className="btn btn-primary"
                    style={{ padding: '0.4rem 0.875rem', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FileCheck size={14} /> {group.length === 1 ? 'View Paper' : `View Scan ${index + 1}`}
                  </a>
                ))}
              </div>
            </article>
          )
        })}
      </div>
      {limit < results.length && (
        <button type="button" className="btn btn-secondary" style={{ marginTop: 16 }}
          onClick={() => setLimit(n => n + 30)}>
          Show more ({results.length - limit} remaining)
        </button>
      )}
      {!results.length && <p className="glass-card" role="status" style={{ padding: '2rem', textAlign: 'center' }}>No question papers found for the selected criteria.</p>}
    </section>
  )
}
