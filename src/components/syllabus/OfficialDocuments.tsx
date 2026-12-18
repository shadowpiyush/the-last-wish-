import Image from 'next/image'
import { useEffect, useState } from 'react'
import catalog from './hbtu.json'

type Entry = (typeof catalog)[keyof typeof catalog]
type Index = Record<string, { text: string; width: number; height: number }>

export function officialEntry(code?: string): Entry | undefined {
  return code && Object.hasOwn(catalog, code) ? catalog[code as keyof typeof catalog] : undefined
}

// Other branches have semester tables in the PDFs but no complete subject import.
export function documentOnly(code?: string) {
  return !!officialEntry(code)?.pages.length && !['CSE', 'AIML', 'CE', 'CHE', 'BC'].includes(code!)
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

export function OfficialDocuments({ code, semester, search = '' }: {
  code?: string
  semester?: number
  search?: string
}) {
  const entry = officialEntry(code)
  const [index, setIndex] = useState<Index>()
  const hasPages = !!entry?.pages.length
  useEffect(() => {
    if (!hasPages || index) return
    fetch('/hbtu/index.json').then(response => response.json()).then(setIndex).catch(() => {
      // Direct PDF and university links remain usable without previews.
    })
  }, [hasPages, index])

  if (!entry) return null
  const query = normalize(search)
  const matches = entry.pages.flatMap(({ file, page }, i) => {
    if (semester && i + 1 !== semester) return []
    const key = file + '-' + page
    const preview = index?.[key]
    if (query && preview && !normalize(preview.text).includes(query)) return []
    return [{ file, page, key, preview, number: i + 1 }]
  })
  return (
    <section className="glass-card" data-liquid-glass="regular" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
      <h3 style={{ marginBottom: '0.75rem' }}>HBTU · {code}</h3>
      {code === 'BT' && <p>Common B.Tech. programming courses only. A Biotechnology-specific scheme has not been verified.</p>}
      {code === 'AIML' && <p>The curriculum covers all eight semesters. The detailed syllabus covers first-year programming only.</p>}
      {code === 'CSE' && <p>For course codes, use the 2026–27 curriculum. The detailed PDF also contains older codes.</p>}
      {entry.documents.map(doc => (
        <div key={doc.file} style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', margin: '0.5rem 0' }}>
          <a className="btn btn-secondary" href={`/hbtu/${doc.file}.pdf`} target="_blank" rel="noopener noreferrer">{doc.title} (PDF)</a>
          <a href={doc.source} target="_blank" rel="noopener noreferrer">HBTU source</a>
        </div>
      ))}
      {code === 'PHARM' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a className="btn btn-secondary" href="/hbtu/pharm-2024.pdf#page=6" target="_blank" rel="noopener noreferrer">HBTU courses and credits (PDF)</a>
          <a className="btn btn-secondary" href="https://pci.gov.in/documents/1277/Syllabus_B_Pharm_Y4DhvIW.pdf#page=29" target="_blank" rel="noopener noreferrer">PCI syllabus · 2016–17 national reference (PDF)</a>
        </div>
      )}
      {hasPages && !matches.length && <p>No matching semester tables. Check the full PDF for scanned text.</p>}
      {matches.map(({ file, page, key, preview, number }) => (
        <details key={code + '-' + number} open={!!semester || !!query} style={{ marginTop: '0.75rem' }}>
          <summary style={{ cursor: 'pointer' }}>Semester {number} · {entry.documents.find(doc => doc.file === file)?.title} · p. {page}</summary>
          <a href={`/hbtu/${file}.pdf#page=${page}`} target="_blank" rel="noopener noreferrer">
            Open evaluation scheme (PDF)
            {preview && <Image unoptimized src={`/hbtu/${key}.webp`} alt={`${code} semester ${number} evaluation scheme, page ${page}`} width={preview.width} height={preview.height} style={{ width: '100%', height: 'auto' }} />}
          </a>
        </details>
      ))}
    </section>
  )
}

// Only link to a specific syllabus page where the document's course code matches.
const subjectPages: Record<string, Record<string, number>> = {
  'programming-2026': { DCS101: 3, DCS201: 7 },
  'che-2022': { NCH201: 9, NCH202: 18, NCH303: 29, NCH309: 35, NCH302: 37, NCH304: 39, NCH402: 84 },
  'bc-syllabus': { NBE303: 17, NBE307: 21, NBE304: 24, NBE401: 32, NBE413: 44, NBE421: 53, NBE423: 54, OBE402: 62, NBE408: 64 },
}

export function SubjectReference({ entry, semester, subject }: { entry: Entry; semester: number; subject: string }) {
  const code = normalize(subject).toUpperCase()
  const document = entry.documents.find(doc => subjectPages[doc.file]?.[code])
  const target = document
    ? { file: document.file, page: subjectPages[document.file][code] }
    : entry.pages[semester - 1]
  if (!target) return null
  return (
    <a className="btn btn-secondary" target="_blank" rel="noopener noreferrer"
      href={`/hbtu/${target.file}.pdf#page=${target.page}`}>
      {document ? subject + ' syllabus' : 'Semester ' + semester + ' evaluation scheme'} (PDF)
    </a>
  )
}
