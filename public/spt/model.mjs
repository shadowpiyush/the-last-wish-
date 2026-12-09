// Catalog identity and coverage are fixed. Only completion flags and tasks are mutable.
const object = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
const keys = (value, allowed) =>
  object(value) && Object.keys(value).every((key) => allowed.includes(key))
export const taskFields = [
  'title',
  'courseCode',
  'priority',
  'dueDate',
  'completed',
]
export function validTask(t, codes = ['SM', 'PRP']) {
  return (
    keys(t, ['id', ...taskFields]) &&
    typeof t.id === 'string' &&
    /^[\w-]{1,100}$/.test(t.id) &&
    typeof t.title === 'string' &&
    t.title.trim().length > 0 &&
    [...t.title].length <= 500 &&
    !/[\r\n]/.test(t.title) &&
    (t.courseCode === 'General' || codes.includes(t.courseCode)) &&
    ['Medium', 'High', 'Low'].includes(t.priority) &&
    typeof t.completed === 'boolean' &&
    (t.dueDate === '' ||
      (typeof t.dueDate === 'string' &&
        /^[1-9]\d{3}-\d\d-\d\d$/.test(t.dueDate) &&
        new Date(t.dueDate).toJSON()?.slice(0, 10) === t.dueDate))
  )
}
function catalogMatches(value, seed) {
  if (Array.isArray(seed))
    return (
      Array.isArray(value) &&
      seed.length === value.length &&
      seed.every((s, i) => catalogMatches(value[i], s))
    )
  if (object(seed))
    return (
      keys(value, Object.keys(seed)) &&
      Object.entries(seed).every(([k, v]) =>
        k === 'completed'
          ? typeof value[k] === 'boolean'
          : catalogMatches(value[k], v),
      )
    )
  return value === seed
}
export function validState(state, seed) {
  return (
    keys(state, ['version', 'updatedAt', 'courses', 'todos']) &&
    state.version === 1 &&
    catalogMatches(state.courses, seed.courses) &&
    Array.isArray(state.todos) &&
    state.todos.every((t) =>
      validTask(
        t,
        seed.courses.map((c) => c.code),
      ),
    ) &&
    new Set(state.todos.map((t) => t.id)).size === state.todos.length
  )
}
export function telemetry(state) {
  const empty = () => ({ total: 0, done: 0, playlist: 0 })
  const overall = empty(),
    courses = Object.create(null),
    units = Object.create(null)
  for (const course of state.courses) {
    const courseStats = (courses[course.code] = empty())
    for (const unit of course.units) {
      const unitStats = (units[unit.id] = empty())
      for (const topic of unit.topics)
        for (const stats of [overall, courseStats, unitStats]) {
          stats.total++
          stats.done += Number(topic.completed)
          stats.playlist += Number(topic.sourceType === 'playlist')
        }
    }
  }
  return {
    overall,
    courses,
    units,
    active: state.todos.reduce((n, t) => n + Number(!t.completed), 0),
  }
}
export const percent = (s) =>
  s.total ? Math.round((100 * s.done) / s.total) : 0
export const fraction = (s) => `${s.done} / ${s.total} (${percent(s)}%)`
export function markdown(state) {
  const stats = telemetry(state)
  const lines = [
    '# Syllabus Progress Tracker',
    '',
    'Overall: ' + fraction(stats.overall),
  ]
  for (const c of state.courses) {
    lines.push(
      '',
      '## ' + c.name + ' (' + c.code + ')',
      fraction(stats.courses[c.code]),
    )
    for (const u of c.units) {
      lines.push('', '### ' + u.title)
      for (const t of u.topics)
        lines.push(
          `- [${t.completed ? 'x' : ' '}] ${t.title} (${t.sourceType})`,
        )
    }
  }
  lines.push('', '## Active action items')
  for (const t of state.todos.filter((t) => !t.completed))
    lines.push(
      `- [ ] ${t.title} (${[t.courseCode, t.priority, t.dueDate].filter(Boolean).join(', ')})`,
    )
  return lines.join('\n') + '\n'
}

export function completedTopicIds(state) {
  return new Set(
    state.courses.flatMap((c) =>
      c.units.flatMap((u) =>
        u.topics.filter((t) => t.completed).map((t) => t.id),
      ),
    ),
  )
}

// Keep progress by uploaded topic ID when a subject is edited or reordered.
export function reconcileSubject(previous, seed) {
  const state = structuredClone(seed)
  const completed = completedTopicIds(previous)
  for (const unit of state.courses[0].units)
    for (const topic of unit.topics) topic.completed = completed.has(topic.id)
  state.todos = previous.todos.map((t) => ({
    ...t,
    courseCode: t.courseCode === 'General' ? 'General' : state.courses[0].code,
  }))
  if (previous.updatedAt) state.updatedAt = previous.updatedAt
  return state
}
