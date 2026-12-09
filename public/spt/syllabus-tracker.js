import { semesterOverview } from './semester.mjs'
import { selectSubject } from './catalog.mjs'
import {
  validState,
  reconcileSubject,
  validTask,
  telemetry,
  fraction,
  percent,
  markdown,
} from './model.mjs'
const $ = (id) => document.getElementById(id)
const el = (tag, text, cls) => {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  if (cls) node.className = cls
  if (tag === 'button' || cls?.startsWith('spt-badge') || cls === 'spt-code')
    node.dataset.liquidGlass = 'thin'
  if (['spt-metric','spt-unit','spt-banner'].includes(cls))
    node.dataset.liquidGlass = 'regular'
  return node
}
const button = (text, action) => {
  const b = el('button', text)
  b.type = 'button'
  b.onclick = action
  return b
}
const badge = (text, color = '') => el('span', text, 'spt-badge ' + color)
const account =
  new URLSearchParams(location.hash.slice(1)).get('account') || 'standalone'
const api =
  account === 'standalone' && location.port === '8000'
    ? 'http://localhost:8080/api/syllabus'
    : '/api/syllabus'
const key = 'spt_state_v1'
const uploaded = account !== 'standalone'
let subjectId = ''
let renderSemester, selectedStats
const ownerKey = () => (subjectId ? account + ':' + subjectId : account)
const stateUrl = () =>
  api +
  '/state' +
  (subjectId ? '?subject=' + encodeURIComponent(subjectId) : '')
let seed,
  state,
  dirty = false,
  revision = 0,
  timer,
  storageOK = true
let view = 'Overview',
  source = 'All Topics',
  taskStatus = 'All',
  taskCourse = 'All',
  editing = null
const selectors = [],
  cards = [],
  groups = []
function cachedAccounts() {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}')
    return value && typeof value === 'object' && !Array.isArray(value)
      ? value
      : {}
  } catch {
    return {}
  }
}
function cache() {
  try {
    const accounts = cachedAccounts()
    accounts[ownerKey()] = { state, dirty }
    localStorage.setItem(key, JSON.stringify(accounts))
    storageOK = true
  } catch {
    storageOK = false
  }
}
function status(text) {
  $('connection').textContent =
    text + (storageOK ? '' : ' · Browser storage unavailable')
}
function mutate() {
  revision++
  dirty = true
  render()
  cache()
  status('Saving…')
  clearTimeout(timer)
  timer = setTimeout(sync, 120)
}
// Only one request at a time. An older acknowledgement cannot clear newer offline edits.
let pendingSync
function sync() {
  if (!pendingSync)
    pendingSync = synchronize().finally(() => {
      pendingSync = null
    })
  return pendingSync
}
async function synchronize() {
  const sent = revision,
    write = dirty
  try {
    const headers = account === 'standalone' ? {} : { 'X-SPT-Account': account }
    if (write) headers['Content-Type'] = 'application/json'
    const response = await fetch(stateUrl(), {
      method: write ? 'PUT' : 'GET',
      headers,
      credentials: account === 'standalone' ? 'omit' : 'same-origin',
      body: write ? JSON.stringify(state) : undefined,
      signal: AbortSignal.timeout(8000),
    })
    if (uploaded && write && response.status === 409) {
      location.reload()
      return
    }
    if (!response.ok) throw Error()
    const remote = await response.json()
    if (!validState(remote, seed)) {
      if (uploaded && !write) {
        location.reload()
        return
      }
      throw Error()
    }
    if (revision === sent) {
      state = remote
      dirty = false
      cache()
      render()
      status('Synced')
    }
  } catch {
    status(storageOK ? 'Offline · Saved on this device' : 'Offline')
    clearTimeout(timer)
    timer = setTimeout(sync, 15000)
  } finally {
    if (revision !== sent) {
      clearTimeout(timer)
      timer = setTimeout(sync, 0)
    }
  }
}
function pills(id, entries, get, set) {
  const container = $(id)
  container.classList.add('spt-pills')
  container.dataset.lgSegments = ''
  for (const [value, label] of entries) {
    const b = button(label, () => {
      set(value)
      render()
    })
    container.append(b)
    selectors.push(() =>
      b.setAttribute('aria-pressed', String(get() === value)),
    )
  }
}
const options = (list) => list.map((v) => [v, v])
function checkbox(title, onchange) {
  const label = el('label'),
    input = el('input')
  input.type = 'checkbox'
  input.onchange = () => onchange(input.checked)
  label.append(input, el('span', title))
  return { label, input }
}
function createViews() {
  const views = [
    ['Overview', uploaded ? 'Subject syllabus' : 'Overview (Both Courses)'],
    ...(uploaded
      ? []
      : seed.courses.map((c) => [c.code, c.name + ' (' + c.code + ')'])),
    ['Tasks', 'Action Items / To-Do'],
  ]
  pills(
    'views',
    views,
    () => view,
    (v) => (view = v),
  )
  $('views').lastChild.append(
    ' ',
    Object.assign(badge('0'), { id: 'active-count' }),
  )
  pills(
    'sources',
    options(
      uploaded
        ? ['All Topics', 'Completed', 'Pending']
        : [
            'All Topics',
            'Covered in Playlist',
            'Remaining (Not in Playlist)',
            'Completed',
            'Pending',
          ],
    ),
    () => source,
    (v) => (source = v),
  )
  pills(
    'task-status',
    options(['All', 'Active', 'Completed']),
    () => taskStatus,
    (v) => (taskStatus = v),
  )
  pills(
    'task-course',
    options(['All', ...seed.courses.map((c) => c.code), 'General']),
    () => taskCourse,
    (v) => (taskCourse = v),
  )
  const codes = seed.courses.map((c) => c.code)
  $('composer').elements.courseCode.replaceChildren(
    ...[...codes, 'General'].map((code) => new Option('Course: ' + code, code)),
  )
  if (uploaded)
    $('composer').elements.title.placeholder =
      'Add a study task for this subject…'
  $('subtitle').textContent = seed.courses
    .map((c) => c.name + ' (' + c.code + ')')
    .join(' • ')
  for (const name of uploaded
    ? ['Subject progress']
    : ['Overall progress', ...seed.courses.map((c) => c.name)]) {
    const card = el('article', undefined, 'spt-metric'),
      pct = el('strong'),
      track = el('div', undefined, 'spt-track'),
      bar = el('span'),
      done = el('p'),
      split = el('small')
    track.append(bar)
    card.append(el('h2', name), pct, track, done, split)
    $('metrics').append(card)
    cards.push((s, i) => {
      pct.textContent = percent(s) + '%'
      bar.style.transform = `scaleX(${s.total ? s.done / s.total : 0})`
      done.textContent = `${s.done} / ${s.total} topics done`
      split.textContent = uploaded
        ? `${s.total - s.done} pending`
        : `${s.playlist} Playlist • ${s.total - s.playlist} ${i === 2 ? 'Self-Study' : 'Remaining'}`
    })
  }
  for (const [ci, c] of seed.courses.entries()) {
    const section = el('section'),
      banner = el('header', undefined, 'spt-banner'),
      info = el('div', undefined, 'spt-grow'),
      summary = el('strong')
    const coverage = el('p')
    info.append(el('h2', c.name), coverage)
    banner.append(el('span', c.code, 'spt-code'), info, summary)
    section.append(banner)
    $('courses').append(section)
    const units = []
    for (const [ui, u] of c.units.entries()) {
      const article = el('article', undefined, 'spt-unit'),
        head = el('header'),
        stat = el('strong'),
        list = el('ul')
      const topics = () => state.courses[ci].units[ui].topics
      const toggle = button('Complete Unit', () => {
        const target = topics().some((t) => !t.completed)
        topics().forEach((t) => (t.completed = target))
        mutate()
      })
      head.append(el('h3', u.title, 'spt-grow'), stat, toggle)
      article.append(head)
      if (u.description)
        article.append(el('p', u.description, 'spt-description'))
      if (uploaded && !u.topics.length)
        article.append(
          el('p', 'No topics uploaded for this unit.', 'spt-description'),
        )
      article.append(list)
      section.append(article)
      const rows = []
      for (const [ti, t] of u.topics.entries()) {
        const row = el('li', undefined, 'spt-row'),
          isPlaylist = t.sourceType === 'playlist'
        const { label, input } = checkbox(t.title, (v) => {
          topics()[ti].completed = v
          mutate()
        })
        if (t.details) label.append(el('small', t.details))
        const taskId = 'topic-' + t.id
        const queue = button('+ To-Do', () => {
          if (state.todos.some((item) => item.id === taskId)) return
          state.todos.push({
            id: taskId,
            title: '[' + u.title.split(':')[0] + '] ' + t.title,
            courseCode: c.code,
            priority: 'Medium',
            dueDate: '',
            completed: false,
          })
          mutate()
        })
        row.append(
          label,
          queue,
          ...(uploaded
            ? []
            : [
                badge(
                  isPlaylist
                    ? '• Covered in Playlist'
                    : '• Remaining / Self-Study',
                  isPlaylist ? 'spt-green' : 'spt-amber',
                ),
              ]),
        )
        list.append(row)
        rows.push({
          row,
          input,
          queue,
          taskId,
          isPlaylist,
          search: (u.title + ' ' + t.title).toLowerCase(),
        })
      }
      units.push({ article, stat, toggle, rows, id: u.id, topics })
    }
    groups.push({ section, summary, coverage, units, code: c.code })
  }
  $('courses').append(
    Object.assign(el('p', 'No topics match these filters.', 'spt-empty'), {
      id: 'empty',
    }),
  )
}
function clearEditor() {
  editing = null
  $('composer').reset()
  $('submit').textContent = '+ Add'
  $('cancel-edit').hidden = true
}
function renderTasks() {
  const list = $('tasks')
  const focus = document.activeElement?.dataset.focus
  list.replaceChildren()
  for (const t of state.todos) {
    if (
      (taskCourse !== 'All' && taskCourse !== t.courseCode) ||
      (taskStatus !== 'All' && (taskStatus === 'Completed') !== t.completed)
    )
      continue
    const row = el('li', undefined, 'spt-row')
    row.dataset.liquidGlass = 'regular'
    const { label, input } = checkbox(t.title, (v) => {
      t.completed = v
      mutate()
    })
    input.checked = t.completed
    const edit = button('✎', () => {
      editing = t.id
      for (const k of ['title', 'courseCode', 'priority', 'dueDate'])
        $('composer').elements[k].value = t[k]
      $('submit').textContent = 'Save changes'
      $('cancel-edit').hidden = false
      $('composer').elements.title.focus()
    })
    const del = button('🗑', () => {
      state.todos = state.todos.filter((item) => item.id !== t.id)
      if (editing === t.id) clearEditor()
      mutate()
    })
    edit.setAttribute('aria-label', 'Edit ' + t.title)
    del.setAttribute('aria-label', 'Delete ' + t.title)
    row.append(
      label,
      badge(t.courseCode),
      badge(
        t.priority,
        { Medium: 'spt-amber', High: 'spt-high', Low: 'spt-low' }[t.priority],
      ),
    )
    if (t.dueDate)
      row.append(
        badge(
          new Date(t.dueDate + 'T12:00:00').toLocaleDateString(undefined, {
            dateStyle: 'medium',
          }),
        ),
      )
    row.append(edit, del)
    list.append(row)
    for (const [i, control] of [input, edit, del].entries()) {
      control.dataset.focus = t.id + '-' + i
      if (focus === control.dataset.focus)
        control.focus({ preventScroll: true })
    }
  }
  if (!list.childElementCount)
    list.append(el('li', 'No action items in this view.', 'spt-empty'))
}
function render() {
  const s = telemetry(state),
    taskView = view === 'Tasks'
  if (selectedStats?.done !== s.overall.done || selectedStats?.total !== s.overall.total) {
    selectedStats = s.overall
    renderSemester?.()
  }
  selectors.forEach((update) => update())
  cards.forEach((update, i) =>
    update(i === 0 ? s.overall : s.courses[seed.courses[i - 1].code], i),
  )
  $('active-count').textContent = s.active
  $('summary').textContent =
    `${s.active} Active • ${state.todos.length - s.active} Done`
  $('filters').hidden = $('courses').hidden = taskView
  $('queue').hidden = !taskView
  if (taskView) {
    renderTasks()
    return
  }
  const query = $('search').value.trim().toLowerCase(),
    queued = new Set(state.todos.map((t) => t.id))
  let matches = 0
  for (const g of groups) {
    const courseStats = s.courses[g.code]
    g.coverage.textContent = uploaded
      ? `${g.units.length} units • ${courseStats.total} uploaded topics`
      : `${courseStats.playlist} topics in the playlist • ${courseStats.total - courseStats.playlist} for independent study`
    g.summary.textContent = fraction(s.courses[g.code]).replace(
      ' (',
      ' Completed (',
    )
    let courseMatches = 0
    for (const u of g.units) {
      const stats = s.units[u.id]
      u.stat.textContent = fraction(stats)
      u.toggle.textContent =
        stats.done === stats.total ? 'Uncheck Unit' : 'Complete Unit'
      let count = 0
      u.rows.forEach((r, i) => {
        const done = u.topics()[i].completed
        r.input.checked = done
        r.queue.disabled = queued.has(r.taskId)
        r.queue.textContent = r.queue.disabled ? '✓ Queued' : '+ To-Do'
        r.row.hidden =
          !r.search.includes(query) ||
          !{
            'All Topics': true,
            'Covered in Playlist': r.isPlaylist,
            'Remaining (Not in Playlist)': !r.isPlaylist,
            Completed: done,
            Pending: !done,
          }[source]
        if (!r.row.hidden) count++
      })
      const emptyUnit =
        uploaded &&
        !u.rows.length &&
        source === 'All Topics' &&
        u.article.querySelector('h3').textContent.toLowerCase().includes(query)
      u.toggle.disabled = !stats.total
      u.article.hidden = !count && !emptyUnit
      courseMatches += count + Number(emptyUnit)
    }
    g.section.hidden =
      !courseMatches || (view !== 'Overview' && view !== g.code)
    if (!g.section.hidden) matches += courseMatches
  }
  $('empty').hidden = !!matches
}
async function start() {
  let loadedFromServer = false
  $('retry').onclick = () => location.reload()
  if (uploaded) {
    for (const id of ['playlist', 'export', 'reset', 'filters'])
      $(id).hidden = true
    subjectId = await selectSubject(account, async () => {
      clearTimeout(timer)
      if (pendingSync) await pendingSync
      if (dirty) await sync()
    })
    const {branch, semester} = $('catalog').elements
    if (branch.value && semester.value) {
      renderSemester = semesterOverview({
        account, branch:branch.value, semester:semester.value, cachedAccounts,
        current:() => selectedStats && {id:subjectId, stats:selectedStats},
      })
    }
    if (!subjectId) {
      status(
        $('catalog').elements.subject.disabled
          ? 'No subjects have been uploaded for this branch and semester.'
          : 'Choose a subject to track your progress.',
      )
      return
    }
    const cached = cachedAccounts()[ownerKey()]
    let remote
    try {
      const response = await fetch(stateUrl(), {
        headers: { 'X-SPT-Account': account },
        signal: AbortSignal.timeout(8000),
      })
      if (response.status === 404 || response.status === 401)
        throw new Error('Subject unavailable for this account.')
      if (!response.ok) throw new Error()
      remote = await response.json()
      loadedFromServer = true
    } catch (error) {
      if (!cached || error.message.startsWith('Subject unavailable'))
        throw error
      remote = cached.state
    }
    seed = structuredClone(remote)
    seed.todos = []
    for (const unit of seed.courses[0].units)
      for (const topic of unit.topics) topic.completed = false
    state = cached?.dirty ? reconcileSubject(cached.state, seed) : remote
    dirty = !!cached?.dirty
    $('export').hidden = $('reset').hidden = false
  } else {
    seed = await (await fetch('./seed.json')).json()
    state = structuredClone(seed)
    try {
      const cached = cachedAccounts()[ownerKey()]
      if (cached && validState(cached.state, seed)) {
        state = cached.state
        dirty = cached.dirty === true
      }
    } catch {
      /* A stale or unavailable cache can be recovered from the API. */
    }
  }
  cache()
  createViews()
  if (uploaded && !seed.courses[0].units.length)
    $('empty').textContent =
      'No syllabus units have been uploaded for this subject.'
  $('search').oninput = render
  $('playlist').onclick = () => {
    for (const c of state.courses)
      for (const u of c.units)
        for (const t of u.topics)
          if (t.sourceType === 'playlist') t.completed = true
    mutate()
  }
  $('reset').onclick = () => {
    $('confirm').returnValue = ''
    $('confirm').showModal()
  }
  $('confirm').onclose = () => {
    if ($('confirm').returnValue === 'reset') {
      state = structuredClone(seed)
      clearEditor()
      mutate()
    }
  }
  $('export').onclick = () => {
    const a = el('a')
    a.href = URL.createObjectURL(
      new Blob([markdown(state)], { type: 'text/markdown' }),
    )
    a.download = 'syllabus-progress.md'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  $('cancel-edit').onclick = clearEditor
  $('composer').onsubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget,
      values = Object.fromEntries(new FormData(form))
    const old = state.todos.find((t) => t.id === editing)
    const task = {
      id: old?.id ?? crypto.randomUUID(),
      completed: old?.completed ?? false,
      ...values,
      title: values.title.trim(),
    }
    if (
      !validTask(
        task,
        seed.courses.map((c) => c.code),
      )
    ) {
      form.elements.title.focus()
      return
    }
    if (old) Object.assign(old, task)
    else state.todos.push(task)
    clearEditor()
    mutate()
  }
  render()
  window.addEventListener('online', sync)
  if (loadedFromServer && !dirty) status('Synced')
  else await sync()
}
start().catch((error) => {
  status(error.message || 'Unable to load syllabus.')
  $('retry').hidden = false
})
