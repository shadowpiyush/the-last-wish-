import Image from 'next/image'
import { useEffect, useState } from 'react'
import catalog from './hbtu.json'

type Entry = (typeof catalog)[keyof typeof catalog]
type Table = { width: number; height: number; text: string }
type Section = { page: number; title: string; text: string }

export function officialEntry(code?: string): Entry | undefined {
  return code && Object.hasOwn(catalog, code) ? catalog[code as keyof typeof catalog] : undefined
}

export function documentOnly(code?: string) {
  return !!officialEntry(code)?.pages.length && !['CSE', 'AIML', 'CE', 'CHE', 'BC'].includes(code!)
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

// The files contain extracted text, separate from the semester tables.
const readings: Record<string, string> = {
  'programming-2026': 'First-year programming',
  'cse-syllabus-2026': 'Computer Science and Engineering',
  'it-syllabus-2023': 'Information Technology · earlier scheme',
  'bc-syllabus': 'Biochemical Engineering',
  'ce-2023': 'Civil Engineering · semesters 3–8',
  'ce-2022': 'Civil Engineering · earlier full programme',
  'me-2026': 'Mechanical Engineering · semesters 1–2',
  'me-2022': 'Mechanical Engineering · earlier full programme',
  'et-syllabus': 'Electronics Engineering',
  'che-2022': 'Chemical Engineering',
  'ee-2022': 'Electrical Engineering',
  'ft-2022': 'Food Technology',
  'ot-2022': 'Oil Technology',
  'pl-2022': 'Plastic Technology',
  'pt-2022': 'Paint Technology',
  pharmacy: 'Pharmacy Council of India · national syllabus reference',
  leather: 'Leather and Fashion Technology',
}

function useExtract<T>(file: string) {
  const [data, setData] = useState<T[] | null>()
  useEffect(() => {
    const controller = new AbortController()
    fetch('/hbtu/inline/' + file + '.json', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Unavailable')
        return response.json()
      })
      .then(rows => { if (!controller.signal.aborted) setData(rows) })
      .catch(() => { if (!controller.signal.aborted) setData(null) })
    return () => controller.abort()
  }, [file])
  return data
}

function TextReader({ file, start }: { file: string; start?: number }) {
  const rows = useExtract<Section>(file)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(start)
  if (!rows) return <p role="status">{rows === null ? 'Could not load syllabus. Close and reopen to retry.' : 'Loading syllabus…'}</p>
  const matches = query ? rows.filter(row => normalize(row.text).includes(normalize(query))) : rows
  const index = Math.max(0, matches.findIndex(row => row.page === selected))
  const current = matches[index]
  return (
    <div style={{ marginTop: '0.75rem' }}>
      <input type="search" className="form-input" aria-label="Search syllabus" placeholder="Search course code, title or topic" value={query}
        onChange={event => { setQuery(event.target.value); setSelected(undefined) }} />
      {current ? <>
        <select className="form-select" aria-label="Syllabus section" style={{ marginTop: '0.5rem' }}
          value={current.page} onChange={event => setSelected(Number(event.target.value))}>
          {matches.map(row => <option key={row.page} value={row.page}>{row.page} · {row.title}</option>)}
        </select>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', margin: '0.75rem 0' }}>
          <button type="button" className="btn btn-secondary" disabled={!index} onClick={() => setSelected(matches[index - 1].page)}>Previous</button>
          <span>{index + 1} / {matches.length}</span>
          <button type="button" className="btn btn-secondary" disabled={index === matches.length - 1} onClick={() => setSelected(matches[index + 1].page)}>Next</button>
        </div>
        <article style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere', lineHeight: 1.65 }}>{current.text}</article>
      </> : <p>No matching syllabus text.</p>}
    </div>
  )
}

function Reading({ file, start, label }: { file: string; start?: number; label?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <details style={{ marginTop: '0.75rem' }} onToggle={event => setOpen(event.currentTarget.open)}>
      <summary style={{ cursor: 'pointer' }}>{label || (file === 'pharmacy' ? readings[file] : readings[file] + ' · Syllabus')}</summary>
      {open && <TextReader file={file} start={start} />}
    </details>
  )
}

function Tables({ code, semester, search }: { code: string; semester?: number; search: string }) {
  const tables = useExtract<Table>(code)
  if (!tables) return <p role="status">{tables === null ? 'Could not load semester tables.' : 'Loading semester tables…'}</p>
  const query = normalize(search)
  const matches = tables.map((table, i) => ({ ...table, number: i + 1 }))
    .filter(t => (!semester || t.number === semester) && (!query || normalize(t.text).includes(query)))
  if (!matches.length) return <p>No matching semester tables.</p>
  return matches.map(({ number, width, height }) => (
    <details key={number} open={!!semester || !!query} style={{ marginTop: '0.75rem' }}>
      <summary style={{ cursor: 'pointer' }}>Semester {number} · Curriculum and evaluation scheme</summary>
      <div style={{ overflowX: 'auto' }}>
        <Image unoptimized src={`/hbtu/inline/${code}-${number}.webp`} width={width} height={height}
          alt={`${code} semester ${number} courses, credits and assessment marks`} style={{ width: '100%', minWidth: 680, height: 'auto' }} />
      </div>
    </details>
  ))
}

export function OfficialDocuments({ code, semester, search = '' }: {
  code?: string
  semester?: number
  search?: string
}) {
  const entry = officialEntry(code)
  if (!code || (!entry && code !== 'LFT')) return null
  const files = code === 'LFT' ? ['leather'] : code === 'PHARM' ? ['pharmacy']
    : entry?.documents.map(doc => doc.file).filter(file => readings[file]) || []
  return (
    <section key={code} className={semester ? 'syllabus-inline' : 'glass-card'} data-liquid-glass={semester ? undefined : 'regular'}
      style={{ padding: semester ? 0 : '1.25rem', marginBottom: '1.5rem' }}>
      {!semester && <h3 style={{ marginBottom: '0.75rem' }}>HBTU · {code}</h3>}
      {code === 'BT' && <p>Common B.Tech. programming courses only. A Biotechnology-specific scheme has not been verified.</p>}
      {code === 'AIML' && <p>The curriculum covers all eight semesters. The detailed syllabus covers first-year programming only.</p>}
      {code === 'CSE' && <p>Use the semester tables for course codes. The detailed syllabus also contains older codes.</p>}
      {files.map(file => <Reading key={file + semester} file={file} label={semester && code === 'LFT' ? 'Full syllabus' : undefined} start={file === 'programming-2026' && semester === 2 ? 7 : undefined} />)}
      {code === 'PHARM' && <details style={{ marginTop: '0.75rem' }}>
        <summary style={{ cursor: 'pointer' }}>HBTU courses and credits</summary>
        {[6, 7, 8, 9].map(n => <Image key={n} unoptimized src={`/hbtu/inline/credits-${n}.webp`} alt={`B.Pharm credit table ${n - 5}`}
          width={1500} height={2100} style={{ width: '100%', height: 'auto' }} />)}
      </details>}
      {!!entry?.pages.length && <Tables code={code} semester={semester} search={search} />}
    </section>
  )
}

const subjectPages: Record<string, Record<string, number>> = {
  'programming-2026': { DCS101: 3, DCS201: 7 },
  'che-2022': { NCH201: 9, NCH202: 18, NCH303: 29, NCH309: 35, NCH302: 37, NCH304: 39, NCH402: 84 },
  'bc-syllabus': { NBE303: 17, NBE307: 21, NBE304: 24, NBE401: 32, NBE413: 44, NBE421: 53, NBE423: 54, OBE402: 62, NBE408: 64 },
}

export function SubjectReference({ entry, subject }: { entry: Entry; subject: string }) {
  const code = normalize(subject).toUpperCase()
  const document = entry.documents.find(doc => subjectPages[doc.file]?.[code])
  if (!document) return <p>See the semester table above for {subject}.</p>
  return <Reading key={code} file={document.file} start={subjectPages[document.file][code]} label={subject + ' syllabus'} />
}
