export interface Paper {
  id: string
  title: string
  exam_year: number
  exam_type: string
  file_path: string
  subjects: {
    id: string
    subject_code: string
    subject_name: string
    semester_number: number
  }
}

export const searchKey = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

// Mid-Sem is the database category. The exam number is part of the paper title.
export function examLabel(paper: Paper) {
  if (paper.exam_type === 'End-Sem') return 'End Sem'
  if (paper.exam_type !== 'Mid-Sem') return paper.exam_type
  const number = paper.title.match(/\b(?:mid[ -]?sem(?:ester)?|mse)[ -]*(II|I|[12])\b/i)?.[1]
  if (!number) return 'Mid Sem'
  return /^(2|II)$/i.test(number) ? 'Mid Sem 2' : 'Mid Sem 1'
}

export function session(year: number) {
  return `${year}–${String(year + 1).slice(-2)}`
}

export function paperCode(paper: Paper) {
  return paper.subjects.subject_code.replace(/^([A-Z]+)[ -]?(\d+)$/, '$1-$2')
}

export function matchesFolder(paper: Paper, subject: { id: string; subject_code: string; subject_name: string }) {
  if (paper.subjects.id === subject.id) return true
  const code = searchKey(subject.subject_code)
  const printed = searchKey(paper.subjects.subject_code)
  // The leather curriculum lists Chemical Process Calculations under both codes.
  if (code === 'nce102' && /graphics/i.test(subject.subject_name)) return false
  return code === printed || (code === 'nct205' && printed === 'nct203' &&
    /chemical process calculation/i.test(subject.subject_name))
}

export function groupPapers(papers: Paper[]) {
  const groups = new Map<string, Paper[]>()
  for (const paper of papers) {
    const name = paper.title.replace(/ · Scan \d+$/i, '')
    const key = [paper.subjects.id, paper.exam_year, paper.exam_type, name].join('|')
    const group = groups.get(key)
    if (group) group.push(paper)
    else groups.set(key, [paper])
  }
  return Array.from(groups.values())
}
