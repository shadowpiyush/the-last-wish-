export const dynamic = 'force-dynamic'

import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { PaperList } from '@/components/pyq/PaperList'
import { loadPapers } from '@/components/pyq/loadPapers'

export const metadata: Metadata = {
  title: 'Previous Year Questions',
  description: 'Access previous year question papers (PYQs) for all HBTU subjects — Mid-Sem, End-Sem, Class Tests, and Carry-Over exams.',
}

export default async function PYQPage() {
  const papers = await loadPapers(await createClient())

  return (
    <div style={{ padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <span data-liquid-glass="thin" className="badge badge-indigo" style={{ padding: '0.3rem 0.75rem', fontWeight: 700 }}>
            Question Papers
          </span>
        </div>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 800,
          fontFamily: 'var(--font-display)',
          letterSpacing: '-0.025em',
          marginBottom: 6,
        }}>
          Previous Year Questions (PYQ)
        </h1>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
          Access question papers from past Mid-Sem, End-Sem, and other examinations.
        </p>
      </div>

      <PaperList papers={papers} />
    </div>
  )
}
