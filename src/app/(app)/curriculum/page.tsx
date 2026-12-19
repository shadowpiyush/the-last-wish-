export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import { CurriculumClient } from './CurriculumClient'
import { getCachedPrograms, getCachedBranches } from '@/lib/academic/cache'

export const metadata: Metadata = {
  title: 'Curriculum Roadmap',
  description: 'Semester-by-semester view of all subjects, credits, and lecture hours for HBTU academic programs.',
}

export default async function CurriculumPage() {
  // Use in-memory cached academic hierarchy
  const [programs, branches] = await Promise.all([
    getCachedPrograms(),
    getCachedBranches(),
  ])

  return (
    <div style={{ padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <span data-liquid-glass="thin" className="badge badge-indigo" style={{ padding: '0.3rem 0.75rem', fontWeight: 700 }}>
            Academic Roadmap
          </span>
          <span data-liquid-glass="thin" className="badge badge-neutral">Curriculum Structure</span>
        </div>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 800,
          fontFamily: 'var(--font-display)',
          letterSpacing: '-0.025em',
          marginBottom: 6,
        }}>
          Curriculum Roadmap
        </h1>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
          Detailed semester-wise subject distribution, credits, and evaluation schemes.
        </p>
      </div>

      <CurriculumClient initialPrograms={programs} initialBranches={branches} />
    </div>
  )
}
