'use client'

import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/components/providers/AuthProvider'
import type { CachedBranch, CachedProgram } from '@/lib/academic/cache'
import { createClient } from '@/lib/supabase/client'
import { documentOnly } from './OfficialDocuments'

export interface AcademicCatalog {
  initialPrograms: CachedProgram[]
  initialBranches: CachedBranch[]
}

export interface BranchSubject {
  id: string
  subject_code: string
  subject_name: string
  credits: number
  hours: number
  category: string
  semester_number: number
  year_number: number
}

export function useAcademicBranch({ initialPrograms: programs, initialBranches }: AcademicCatalog) {
  const { profile } = useAuth()
  // Store only explicit choices. Profile refreshes must not undo a manual switch.
  const [selection, setSelection] = useState<{ programId: string; branchId?: string }>()
  const home = initialBranches.find(branch => branch.id === profile?.branch_id)
  const profileProgram = programs.find(program => program.id === profile?.program_id)
  const selectedProgram = selection?.programId ?? home?.program_id ?? profileProgram?.id ??
    programs.find(program => program.short_code === 'B.Tech')?.id ?? programs[0]?.id ?? ''

  const branches = useMemo(() => initialBranches
    .filter(branch => branch.program_id === selectedProgram)
    .sort((a, b) => Number(b.id === home?.id) - Number(a.id === home?.id) || a.name.localeCompare(b.name)),
  [initialBranches, selectedProgram, home?.id])

  const currentBranch = branches.find(branch => branch.id === selection?.branchId) ??
    branches.find(branch => branch.id === home?.id) ??
    branches.find(branch => ['CSE', 'MDS', 'BBA'].includes(branch.code)) ?? branches[0]

  return {
    programs, branches, selectedProgram, currentBranch,
    selectedBranch: currentBranch?.id ?? '',
    setSelectedProgram: (programId: string) => setSelection({ programId }),
    setSelectedBranch: (branchId: string) => setSelection({ programId: selectedProgram, branchId }),
  }
}

// Reuse the branch's subjects across semester changes and repeat visits within this page.
export function useBranchSubjects(branch?: CachedBranch) {
  const id = branch && !documentOnly(branch.code) ? branch.id : undefined
  const [byBranch, setByBranch] = useState<Record<string, BranchSubject[]>>({})
  const subjects = id ? byBranch[id] : undefined

  useEffect(() => {
    if (!id || subjects) return
    const controller = new AbortController()
    const { signal } = controller
    createClient().from('subjects')
      .select('id, subject_code, subject_name, credits, hours, category, semester_number, year_number')
      .neq('status', 'pyq_archive')
      .eq('branch_id', id)
      .order('semester_number')
      .order('subject_code')
      .abortSignal(signal)
      .then(({ data }) => {
        if (!signal.aborted) setByBranch(previous => ({ ...previous, [id]: data ?? [] }))
      })
    return () => controller.abort()
  }, [id, subjects])

  return { subjects: subjects ?? [], loading: !!id && !subjects }
}
