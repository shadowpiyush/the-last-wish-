// The directory and tracker share the same uploaded branch, subject and syllabus IDs.
export async function selectSubject(account, beforeSwitch) {
  const panel = document.querySelector('#catalog')
  panel.hidden = false
  const branch = panel.elements.branch,
    semester = panel.elements.semester,
    subject = panel.elements.subject
  const cacheKey = 'spt_catalog_v1:' + account
  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(cacheKey + key))
    } catch {
      return null
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(cacheKey + key, JSON.stringify(value))
    } catch {
      /* Optional offline cache */
    }
  }
  // The host obtains these defaults from the signed-in student's profile.
  const context = new URLSearchParams(location.hash.slice(1))
  const profileBranch = context.get('profileBranch')
  const profileSemester = context.get('profileSemester')
  const params = new URLSearchParams(location.search)
  const selected = params.has('branch')
    ? Object.fromEntries(params)
    : read(':selection') || {}
  async function load(query) {
    try {
      const response = await fetch('/api/syllabus/catalog' + query, {
        headers: { 'X-SPT-Account': account },
        signal: AbortSignal.timeout(8000),
      })
      if (!response.ok) {
        if (response.status === 401)
          throw new Error('Sign in again to load your syllabus.')
        throw new Error()
      }
      const list = await response.json()
      save(query, list)
      return list
    } catch (error) {
      if (error.message.startsWith('Sign in')) throw error
      const list = read(query)
      if (list) return list
      throw new Error('The syllabus directory is unavailable. Try again.')
    }
  }
  function options(control, entries, preferred, empty) {
    control.replaceChildren(
      ...entries.map(([id, label]) => new Option(label, id)),
    )
    control.disabled = !entries.length
    if (control.disabled) control.add(new Option(empty, ''))
    if (entries.some(([id]) => id === preferred)) control.value = preferred
  }
  async function change(values) {
    for (const control of [branch, semester, subject]) control.disabled = true
    await beforeSwitch()
    const url = new URL(location.href)
    url.search = new URLSearchParams(values)
    location.replace(url)
  }
  branch.onchange = () => change({ branch: branch.value })
  semester.onchange = () =>
    change({ branch: branch.value, semester: semester.value })
  subject.onchange = () =>
    change({
      branch: branch.value,
      semester: semester.value,
      subject: subject.value,
    })
  const branches = await load('')
  options(
    branch,
    branches
      .filter((b) => !profileBranch || b.id === profileBranch)
      .map((b) => [
        b.id,
        [b.programs?.short_code, b.name].filter(Boolean).join(' · '),
      ]),
    profileBranch || selected.branch,
    'No branches',
  )
  if (profileBranch) branch.disabled = true
  const subjects = branch.value
    ? await load('?branch=' + encodeURIComponent(branch.value))
    : []
  const terms = [...new Set(subjects.map((s) => s.semester_number))].sort(
    (a, b) => a - b,
  )
  options(
    semester,
    (profileSemester ? [profileSemester] : terms).map((n) => [
      String(n),
      'Semester ' + n,
    ]),
    profileSemester || selected.semester,
    'No semesters',
  )
  if (profileSemester) semester.disabled = true
  const matches = subjects.filter(
    (s) => String(s.semester_number) === semester.value,
  )
  options(
    subject,
    matches.map((s) => [s.id, s.subject_code + ' · ' + s.subject_name]),
    selected.subject,
    'No subjects',
  )
  if (
    (profileBranch || profileSemester) &&
    matches.length &&
    !matches.some((s) => s.id === selected.subject)
  ) {
    const placeholder = new Option('Choose a subject', '', true, true)
    placeholder.disabled = true
    subject.add(placeholder, 0)
    subject.value = ''
  }
  save(':selection', {
    branch: branch.value,
    semester: semester.value,
    subject: subject.value,
  })
  return subject.value
}
