// Presentation only. Controls retain their original event handlers and semantics.
// The tracker runs in its own same-origin document and shares the host theme.
if (
  document.body.id === 'spt-root' &&
  window.parent !== window &&
  document.referrer &&
  new URL(document.referrer).origin === location.origin
) {
  const host = window.parent.document.documentElement
  const updateTheme = () => {
    document.documentElement.dataset.theme = host.dataset.theme || 'dark'
  }
  updateTheme()
  new MutationObserver(updateTheme).observe(host, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
}
const material = '[data-liquid-glass]'
const segment = '[data-lg-segments]'
const active =
  ':is([aria-pressed=true],[aria-selected=true],.auth-tab-active,.tab-item-active,.active)'
const segmentButton = '.auth-tab,.segmented-tab,.filter-chip'
const motion = matchMedia(
  '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (prefers-reduced-transparency:no-preference)',
)
const mounted = new WeakSet()
const pendingGroups = new Set()
let groupFrame = 0
let glintFrame = 0
let hover = null
let point = null

function clearGlint() {
  cancelAnimationFrame(glintFrame)
  glintFrame = 0
  point = null
  hover?.removeAttribute('data-lg-glint')
  hover = null
}

function drawGlint() {
  glintFrame = 0
  const { target, x, y } = point
  if (hover !== target) hover?.removeAttribute('data-lg-glint')
  hover = target
  if (!hover?.isConnected || !hover.hasAttribute('data-lg-visible')) return
  const rect = hover.getBoundingClientRect()
  hover.style.setProperty('--lg-x', x - rect.left + 'px')
  hover.style.setProperty('--lg-y', y - rect.top + 'px')
  hover.setAttribute('data-lg-glint', '')
}

function pointerMove(e) {
  const target = e.target.closest?.(material + '[data-lg-visible]')
  if (!target || target.matches(':disabled,input,select,textarea')) {
    clearGlint()
    return
  }
  point = { target, x: e.clientX, y: e.clientY }
  if (!glintFrame) glintFrame = requestAnimationFrame(drawGlint)
}

function configurePointer() {
  document.removeEventListener('pointermove', pointerMove)
  clearGlint()
  document.removeEventListener('scroll', clearGlint, true)
  if (motion.matches) {
    document.addEventListener('pointermove', pointerMove, { passive: true })
    document.addEventListener('scroll', clearGlint, { capture: true, passive: true })
  }
}
motion.addEventListener('change', configurePointer)
configurePointer()
document.documentElement.addEventListener('pointerleave', clearGlint)
window.addEventListener('blur', clearGlint)

function positionIndicators() {
  groupFrame = 0
  const layouts = []
  for (const group of pendingGroups) {
    if (!group.isConnected || !group.hasAttribute('data-lg-visible')) continue
    const current = group.querySelector(':scope > button' + active)
    if (!current || !current.offsetWidth) {
      group.removeAttribute('data-lg-indicator')
      continue
    }
    layouts.push([
      group,
      current.offsetLeft,
      current.offsetTop,
      current.offsetWidth,
      current.offsetHeight,
    ])
  }
  pendingGroups.clear()
  for (const [group, x, y, w, h] of layouts) {
    for (const [name, value] of [
      ['left', x],
      ['top', y],
      ['w', w],
      ['h', h],
    ])
      group.style.setProperty('--lg-' + name, value + 'px')
    group.setAttribute('data-lg-indicator', '')
  }
}
function queueGroup(group) {
  if (!group?.hasAttribute('data-lg-visible')) return
  pendingGroups.add(group)
  if (!groupFrame) groupFrame = requestAnimationFrame(positionIndicators)
}
const resize = new ResizeObserver((entries) => {
  for (const { target } of entries) queueGroup(target.closest(segment))
})
const viewport = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    target.toggleAttribute('data-lg-visible', isIntersecting)
    if (!isIntersecting && target === hover) clearGlint()
    if (target.matches(segment)) {
      for (const node of [target, ...target.children]) {
        if (isIntersecting) resize.observe(node)
        else resize.unobserve(node)
      }
      if (isIntersecting) queueGroup(target)
      else target.removeAttribute('data-lg-indicator')
    }
  }
})

// Some Android WebViews report a fine pointer for a touchscreen with a stylus.
// Keep the existing glass finish but avoid restyling cards as they cross the viewport.
const touchWithStylus = navigator.maxTouchPoints > 0 && matchMedia('(hover: none) and (pointer: fine)').matches
function watch(node) {
  if (touchWithStylus && node.matches(material) && !node.matches(segment)) {
    node.toggleAttribute('data-lg-visible', true)
    return
  }
  if (!mounted.has(node)) {
    mounted.add(node)
    viewport.observe(node)
  }
}
// Touch devices use CSS surfaces. Only moving selection indicators need observation.
const touch = matchMedia('(hover: none) and (pointer: coarse)').matches
const candidates = (touch ? [segment, segmentButton] : [material, segment, segmentButton]).join(',')
function scan(root) {
  if (!(root instanceof Element)) return
  const nodes = root.querySelectorAll(candidates)
  function register(node) {
    if (node.matches(segmentButton) && node.parentElement) {
      const group = node.parentElement
      group.dataset.lgSegments = ''
      watch(group)
      if (group.hasAttribute('data-lg-visible')) {
        resize.observe(node)
        queueGroup(group)
      }
    }
    watch(node)
  }
  if (root.matches(candidates)) register(root)
  nodes.forEach(register)
}
function release(root) {
  if (!(root instanceof Element) || root.isConnected) return
  for (const node of [root, ...root.querySelectorAll(candidates)]) {
    viewport.unobserve(node)
    resize.unobserve(node)
    mounted.delete(node)
    pendingGroups.delete(node)
  }
}
scan(document.documentElement)
new MutationObserver((records) => {
  for (const record of records) {
    if (record.attributeName === 'data-lg-segments') watch(record.target)
    if (record.type === 'childList') {
      record.removedNodes.forEach(release)
      record.addedNodes.forEach(scan)
    }
    queueGroup(record.target.closest?.(segment))
  }
}).observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: [
    'data-lg-segments',
    'class',
    'aria-selected',
    'aria-pressed',
    'hidden',
  ],
})
