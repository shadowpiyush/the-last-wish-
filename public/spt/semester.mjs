import { completedTopicIds, percent } from './model.mjs'

export function semesterOverview({
  account,
  branch,
  semester,
  cachedAccounts,
  current,
}) {
  const panel = document.getElementById('semester-progress')
  const status = document.getElementById('semester-status')
  const retry = document.getElementById('semester-retry')
  const overall = document.getElementById('semester-overall')
  const subjects = document.getElementById('semester-subjects')
  const cacheKey = `spt_semester_v1:${account}:${branch}:${semester}`
  panel.hidden = false
  document.getElementById('semester-heading').textContent =
    `Semester ${semester} progress`
  let rows = [],
    loading = false

  function numbers(stats, name) {
    const line = document.createElement('p')
    line.textContent = stats.total
      ? `${percent(stats)}% complete · ${stats.done} of ${stats.total} topics done · ${stats.total - stats.done} left`
      : 'No topics uploaded'
    const bar = document.createElement('progress')
    bar.setAttribute('aria-label', name)
    bar.max = stats.total || 1
    bar.value = stats.done
    bar.hidden = !stats.total
    return [line, bar]
  }

  function render() {
    if (!rows.length) return
    const selected = current()
    const sum = { done: 0, total: 0 }
    const items = rows.map((row) => {
      const stats = row.id === selected?.id ? selected.stats : row.stats
      sum.done += stats.done
      sum.total += stats.total
      const item = document.createElement('li')
      const title = document.createElement('strong')
      title.textContent = row.name + ' (' + row.code + ')'
      item.append(title, ...numbers(stats, row.name))
      return item
    })
    overall.replaceChildren(...numbers(sum, 'Overall semester completion'))
    subjects.replaceChildren(...items)
  }

  async function refresh() {
    if (loading) return
    loading = true
    retry.hidden = true
    status.textContent = 'Loading semester progress…'
    try {
      let snapshot,
        offline = false
      try {
        const query = new URLSearchParams({ branch, semester })
        const response = await fetch('/api/syllabus/semester?' + query, {
          headers: { 'X-SPT-Account': account },
          signal: AbortSignal.timeout(8000),
        })
        if (response.status === 401) {
          status.textContent = 'Sign in again to view your semester progress.'
          rows = []
          overall.replaceChildren()
          subjects.replaceChildren()
          return
        }
        if (!response.ok) throw Error()
        snapshot = await response.json()
        try {
          localStorage.setItem(cacheKey, JSON.stringify(snapshot))
        } catch {
          /* Optional cache */
        }
      } catch {
        snapshot = JSON.parse(localStorage.getItem(cacheKey) || 'null')
        if (!Array.isArray(snapshot)) throw Error()
        offline = true
      }
      const saved = cachedAccounts()
      rows = snapshot.map((subject) => {
        const local = saved[account + ':' + subject.id]
        const useLocal =
          local?.state &&
          (local.dirty ||
            (offline && local.state.updatedAt > (subject.updatedAt || '')))
        const completed = useLocal ? completedTopicIds(local.state) : null
        const done = subject.topics.reduce(
          (sum, t) =>
            sum + Number(completed ? completed.has(t.id) : t.completed),
          0,
        )
        return {
          id: subject.id,
          code: subject.code,
          name: subject.name,
          stats: { done, total: subject.topics.length },
        }
      })
      status.textContent = rows.length
        ? offline
          ? 'Offline · Showing saved progress'
          : ''
        : 'No subjects in this semester.'
      if (!rows.length) {
        overall.replaceChildren()
        subjects.replaceChildren()
      }
      retry.hidden = !offline
      render()
    } catch {
      status.textContent = 'Semester progress is unavailable.'
      retry.hidden = false
    } finally {
      loading = false
    }
  }

  retry.onclick = refresh
  window.addEventListener('online', refresh)
  void refresh()
  return render
}
