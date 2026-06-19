import './style.css'
import { DEFAULTS, renderBlock, generateEmailHtml } from './blocks.js'
import { TEMPLATES } from './templates.js'

// ── State ──────────────────────────────────────────────────────────────
let blocks = []
let selectedId = null
let dragType = null
let blockCounter = 0

// ── Helpers ────────────────────────────────────────────────────────────
function uid() { return 'b' + (++blockCounter) }
function deepClone(obj) { return JSON.parse(JSON.stringify(obj)) }

function toast(msg, duration = 2000) {
  const el = document.getElementById('toast')
  el.textContent = msg
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), duration)
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => toast('Copied to clipboard!')).catch(() => {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    toast('Copied!')
  })
}

// ── Block management ───────────────────────────────────────────────────
function addBlock(type, atIndex = null) {
  const id = uid()
  const block = { id, type, content: deepClone(DEFAULTS[type]) }
  if (atIndex !== null) {
    blocks.splice(atIndex, 0, block)
  } else {
    blocks.push(block)
  }
  renderCanvas()
  selectBlock(id)
  scrollBlockIntoView(id)
}

function removeBlock(id) {
  blocks = blocks.filter(b => b.id !== id)
  if (selectedId === id) { selectedId = null; renderProps(null) }
  renderCanvas()
}

function moveBlock(id, dir) {
  const idx = blocks.findIndex(b => b.id === id)
  const swap = idx + dir
  if (swap < 0 || swap >= blocks.length) return
  ;[blocks[idx], blocks[swap]] = [blocks[swap], blocks[idx]]
  renderCanvas()
  selectBlock(id)
  scrollBlockIntoView(id)
}

function selectBlock(id) {
  selectedId = id
  document.querySelectorAll('.email-block').forEach(el => el.classList.remove('selected'))
  const el = document.getElementById('el_' + id)
  if (el) el.classList.add('selected')
  const block = blocks.find(b => b.id === id)
  renderProps(block)
}

function scrollBlockIntoView(id) {
  const el = document.getElementById('el_' + id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
}

function loadTemplate(template) {
  blocks = template.blocks.map(tb => ({
    id: uid(),
    type: tb.type,
    content: deepClone(tb.content),
  }))
  selectedId = null
  renderCanvas()
  renderProps(null)
  toast(`Loaded: ${template.name}`)
}

// ── Canvas render ──────────────────────────────────────────────────────
function renderCanvas() {
  const canvas = document.getElementById('emailCanvas')

  if (blocks.length === 0) {
    canvas.innerHTML = `<div class="canvas-empty">
      <i class="fa-light fa-envelope-open"></i>
      <span>Drag a block from the left to start building</span>
    </div>`
    return
  }

  let html = ''
  blocks.forEach((block, i) => {
    html += dropZoneHtml(i)
    html += blockHtml(block, i)
  })
  html += dropZoneHtml(blocks.length, true)

  canvas.innerHTML = html

  if (selectedId) {
    const el = document.getElementById('el_' + selectedId)
    if (el) el.classList.add('selected')
  }

  // Re-attach drop zone listeners
  canvas.querySelectorAll('.drop-zone').forEach(zone => {
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over') })
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'))
    zone.addEventListener('drop', e => {
      e.preventDefault()
      e.stopPropagation()
      zone.classList.remove('drag-over')
      const idx = parseInt(zone.dataset.idx)
      if (dragType) { addBlock(dragType, idx); dragType = null }
    })
  })

  // Block click
  canvas.querySelectorAll('.email-block').forEach(el => {
    el.addEventListener('click', (e) => {
      if (!e.target.closest('.block-ctrl')) {
        selectBlock(el.dataset.id)
      }
    })
  })
}

function dropZoneHtml(idx, isLast = false) {
  return `<div class="drop-zone" data-idx="${idx}">${isLast && blocks.length === 0 ? 'Drop here' : ''}</div>`
}

function blockHtml(block, i) {
  const inner = renderBlock(block)
  return `<div class="email-block" id="el_${block.id}" data-id="${block.id}">
    ${inner}
    <div class="block-controls">
      ${i > 0 ? `<button class="block-ctrl" title="Move up" onclick="window.__moveBlock('${block.id}',-1)"><i class="fa-solid fa-chevron-up" aria-hidden="true"></i></button>` : ''}
      ${i < blocks.length - 1 ? `<button class="block-ctrl" title="Move down" onclick="window.__moveBlock('${block.id}',1)"><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>` : ''}
      <button class="block-ctrl danger" title="Delete" onclick="window.__removeBlock('${block.id}')"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>
    </div>
  </div>`
}

// ── Expose block actions to inline onclick ─────────────────────────────
window.__moveBlock = (id, dir) => { moveBlock(id, dir) }
window.__removeBlock = (id) => { removeBlock(id) }

// ── Props panel ────────────────────────────────────────────────────────
const SWATCHES = [
  { hex: '#D32E2A', label: 'BB Red' },
  { hex: '#8B1E1B', label: 'Dark Red' },
  { hex: '#1a1a1a', label: 'Black' },
  { hex: '#2C3E50', label: 'Navy' },
  { hex: '#1A4B8C', label: 'Blue' },
  { hex: '#FFFFFF', label: 'White', light: true },
  { hex: '#F4F4F4', label: 'Off-white', light: true },
  { hex: '#EBEBEB', label: 'Light grey', light: true },
]

function swatchRow(fieldPath, val) {
  const swatchHtml = SWATCHES.map(s =>
    `<div class="color-swatch${s.hex.toLowerCase() === val.toLowerCase() ? ' active' : ''}${s.light ? ' light-swatch' : ''}"
      style="background:${s.hex};"
      title="${s.label}"
      data-color="${s.hex}"
      data-field="${fieldPath}"></div>`
  ).join('')
  return `<div class="color-row">
    ${swatchHtml}
    <input type="color" class="color-input" value="${val}" data-field="${fieldPath}">
  </div>`
}

function propInput(label, fieldPath, val, type = 'text', extra = '') {
  return `<div class="prop-group">
    <label class="prop-label">${label}</label>
    <input class="prop-input ${extra}" type="${type}" value="${escAttr(val)}" data-field="${fieldPath}">
  </div>`
}

function propTextarea(label, fieldPath, val) {
  return `<div class="prop-group">
    <label class="prop-label">${label}</label>
    <textarea class="prop-textarea" data-field="${fieldPath}">${escHtml(val)}</textarea>
  </div>`
}

function propColor(label, fieldPath, val) {
  return `<div class="prop-group">
    <label class="prop-label">${label}</label>
    ${swatchRow(fieldPath, val)}
  </div>`
}

function escAttr(str) { return String(str).replace(/"/g, '&quot;').replace(/</g, '&lt;') }
function escHtml(str) { return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }

function renderProps(block) {
  const empty = document.getElementById('propsEmpty')
  const content = document.getElementById('propsContent')

  if (!block) {
    empty.style.display = 'flex'
    content.style.display = 'none'
    content.innerHTML = ''
    return
  }

  empty.style.display = 'none'
  content.style.display = 'block'
  const c = block.content
  const type = block.type

  const labels = {
    header: 'Header', hero: 'Hero banner', text: 'Text block',
    cta: 'CTA button', service: 'Service card', twoCol: 'Two column',
    offer: 'Offer block', testimonial: 'Testimonial', divider: 'Divider', footer: 'Footer',
  }
  const icons = {
    header: 'fa-layout-navbar', hero: 'fa-image', text: 'fa-text-size', cta: 'fa-hand-pointer',
    service: 'fa-wrench', twoCol: 'fa-columns', offer: 'fa-tag', testimonial: 'fa-quote-right',
    divider: 'fa-minus', footer: 'fa-layout-navbar-expand',
  }

  let html = `<div class="props-header">
    <i class="fa-solid fa-${icons[type] || 'puzzle-piece'}" aria-hidden="true"></i>
    ${labels[type] || type}
  </div>`

  if (type === 'header') {
    html += propInput('Logo text', 'logoText', c.logoText)
    html += propInput('Tagline', 'tagline', c.tagline)
    html += propInput('Phone number', 'phone', c.phone)
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  if (type === 'hero') {
    html += propInput('Headline', 'headline', c.headline)
    html += propTextarea('Subline', 'subline', c.subline)
    html += propInput('Button text', 'ctaText', c.ctaText)
    html += propInput('Button URL', 'ctaUrl', c.ctaUrl, 'url')
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  if (type === 'text') {
    html += propInput('Heading', 'heading', c.heading)
    html += propTextarea('Body copy', 'body', c.body)
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  if (type === 'cta') {
    html += propInput('Button text', 'text', c.text)
    html += propInput('URL', 'url', c.url, 'url')
    html += propColor('Button colour', 'bgColor', c.bgColor)
    html += propColor('Text colour', 'textColor', c.textColor)
  }

  if (type === 'service') {
    html += propInput('Icon (emoji)', 'icon', c.icon, 'text', 'short')
    html += propInput('Service title', 'title', c.title)
    html += propTextarea('Description', 'description', c.description)
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  if (type === 'twoCol') {
    html += `<div class="sub-label"><i class="fa-solid fa-left-long" aria-hidden="true"></i> Left column</div>`
    html += propInput('Icon', 'left.icon', c.left.icon, 'text', 'short')
    html += propInput('Title', 'left.title', c.left.title)
    html += propTextarea('Body', 'left.body', c.left.body)
    html += `<hr class="prop-divider"><div class="sub-label"><i class="fa-solid fa-right-long" aria-hidden="true"></i> Right column</div>`
    html += propInput('Icon', 'right.icon', c.right.icon, 'text', 'short')
    html += propInput('Title', 'right.title', c.right.title)
    html += propTextarea('Body', 'right.body', c.right.body)
    html += `<hr class="prop-divider">`
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  if (type === 'offer') {
    html += propInput('Badge text', 'badge', c.badge)
    html += propInput('Headline', 'headline', c.headline)
    html += propTextarea('Detail text', 'detail', c.detail)
    html += propInput('Button text', 'ctaText', c.ctaText)
    html += propInput('Button URL', 'ctaUrl', c.ctaUrl, 'url')
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  if (type === 'testimonial') {
    html += propTextarea('Quote', 'quote', c.quote)
    html += propInput('Author name', 'author', c.author)
    html += propInput('Stars (1–5)', 'stars', c.stars, 'number', 'short')
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  if (type === 'divider') {
    html += propInput('Spacing each side (px)', 'spacer', c.spacer, 'number', 'short')
    html += propColor('Line colour', 'color', c.color)
    html += propColor('Background colour', 'bgColor', c.bgColor || '#F4F4F4')
  }

  if (type === 'footer') {
    html += propInput('Address', 'address', c.address)
    html += propInput('Phone', 'phone', c.phone)
    html += propInput('Email', 'email', c.email, 'email')
    html += propInput('Unsubscribe URL', 'unsubUrl', c.unsubUrl)
    html += `<div style="font-size:11px;color:#888;margin-top:-8px;margin-bottom:10px;">Use <code style="background:#f0f0f0;padding:1px 4px;border-radius:3px;">*|UNSUB|*</code> for Mailchimp</div>`
    html += propColor('Background colour', 'bgColor', c.bgColor)
  }

  content.innerHTML = html

  // Wire up inputs
  content.querySelectorAll('.prop-input, .prop-textarea, .prop-select, .color-input').forEach(el => {
    el.addEventListener('input', () => setPropFromField(block.id, el.dataset.field, el.value))
    el.addEventListener('change', () => setPropFromField(block.id, el.dataset.field, el.value))
  })

  content.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      setPropFromField(block.id, swatch.dataset.field, swatch.dataset.color)
      // Update active state
      content.querySelectorAll(`.color-swatch[data-field="${swatch.dataset.field}"]`).forEach(s => s.classList.remove('active'))
      swatch.classList.add('active')
      // Update colour input
      const ci = content.querySelector(`.color-input[data-field="${swatch.dataset.field}"]`)
      if (ci) ci.value = swatch.dataset.color
    })
  })
}

function setPropFromField(blockId, fieldPath, value) {
  const block = blocks.find(b => b.id === blockId)
  if (!block) return

  // Support nested paths like 'left.title'
  const parts = fieldPath.split('.')
  let obj = block.content
  for (let i = 0; i < parts.length - 1; i++) {
    obj = obj[parts[i]]
  }
  obj[parts[parts.length - 1]] = value

  // Re-render just this block on canvas
  const el = document.getElementById('el_' + blockId)
  if (el) {
    const inner = renderBlock(block)
    const controls = el.querySelector('.block-controls')
    const controlsHtml = controls ? controls.outerHTML : ''
    el.innerHTML = inner + controlsHtml
    el.classList.add('selected')
  }
}

// ── Drag from panel ────────────────────────────────────────────────────
function initPanelDrag() {
  document.querySelectorAll('.block-item[data-type]').forEach(item => {
    item.addEventListener('dragstart', e => {
      dragType = item.dataset.type
      e.dataTransfer.effectAllowed = 'copy'
    })
    item.addEventListener('dragend', () => { dragType = null })
  })

  document.getElementById('emailCanvas').addEventListener('dragover', e => e.preventDefault())
  document.getElementById('emailCanvas').addEventListener('drop', e => {
    e.preventDefault()
    if (dragType) { addBlock(dragType); dragType = null }
  })
}

// ── Templates ──────────────────────────────────────────────────────────
function initTemplateButtons() {
  document.querySelectorAll('.template-item[data-tpl]').forEach(item => {
    item.addEventListener('click', () => {
      const tpl = TEMPLATES.find(t => t.id === item.dataset.tpl)
      if (tpl) loadTemplate(tpl)
    })
  })
}

// ── Export / copy HTML ─────────────────────────────────────────────────
function openExportModal() {
  if (blocks.length === 0) { toast('Add some blocks first!'); return }
  const html = generateEmailHtml(blocks)
  document.getElementById('htmlOutput').textContent = html
  document.getElementById('htmlModal').classList.add('open')
}

function closeExportModal() {
  document.getElementById('htmlModal').classList.remove('open')
}

function copyExportedHtml() {
  const text = document.getElementById('htmlOutput').textContent
  copyToClipboard(text)
}

// ── Mailchimp preview link ─────────────────────────────────────────────
function openMailchimpInstructions() {
  document.getElementById('mcModal').classList.add('open')
}
function closeMcModal() {
  document.getElementById('mcModal').classList.remove('open')
}

// ── Clear canvas ───────────────────────────────────────────────────────
function clearCanvas() {
  if (blocks.length === 0) return
  if (confirm('Clear the canvas? This will remove all blocks.')) {
    blocks = []
    selectedId = null
    renderCanvas()
    renderProps(null)
  }
}

// ── Render left panel ──────────────────────────────────────────────────
function renderLeftPanel() {
  const BLOCK_DEFS = [
    { section: 'Structure' },
    { type: 'header', label: 'Header', icon: 'fa-rectangle-wide', sub: 'logo + nav' },
    { type: 'hero', label: 'Hero banner', icon: 'fa-image', sub: 'image + CTA' },
    { type: 'footer', label: 'Footer', icon: 'fa-rectangle-bottom', sub: 'contact + unsub' },
    { section: 'Content' },
    { type: 'text', label: 'Text block', icon: 'fa-text', sub: 'heading + body' },
    { type: 'cta', label: 'CTA button', icon: 'fa-hand-pointer', sub: 'bulletproof' },
    { type: 'service', label: 'Service card', icon: 'fa-wrench', sub: 'icon + copy' },
    { type: 'twoCol', label: 'Two column', icon: 'fa-columns', sub: 'service grid' },
    { section: 'Offers' },
    { type: 'offer', label: 'Offer block', icon: 'fa-tag', sub: 'promo highlight' },
    { type: 'testimonial', label: 'Testimonial', icon: 'fa-quote-right', sub: 'review card' },
    { type: 'divider', label: 'Divider', icon: 'fa-minus', sub: 'spacer line' },
  ]

  const panel = document.getElementById('blocksPanel')
  let html = ''

  BLOCK_DEFS.forEach(def => {
    if (def.section) {
      html += `<div class="panel-section-label">${def.section}</div>`
    } else {
      html += `<div class="block-item" draggable="true" data-type="${def.type}">
        <i class="fa-solid fa-${def.icon}" aria-hidden="true"></i>
        ${def.label}
        <span class="block-sub">${def.sub}</span>
      </div>`
    }
  })

  html += `<div class="panel-section-label">Templates</div>
  <div class="templates-section">`
  TEMPLATES.forEach(tpl => {
    html += `<div class="template-item" data-tpl="${tpl.id}">
      <i class="fa-solid fa-${tpl.icon}" aria-hidden="true"></i>
      ${tpl.name}
      <span class="block-sub">load</span>
    </div>`
  })
  html += `</div>`

  panel.innerHTML = html
}

// ── Render full app ────────────────────────────────────────────────────
function renderApp() {
  document.getElementById('app').innerHTML = `
    <div class="toolbar">
      <div class="toolbar-brand">
        <span class="brand-badge">BB</span>
        BB Garage Email Builder
      </div>
      <div class="toolbar-sep"></div>
      <button class="toolbar-btn secondary" id="btnMailchimp" title="How to use in Mailchimp">
        <i class="fa-brands fa-mailchimp" aria-hidden="true"></i> Mailchimp guide
      </button>
      <button class="toolbar-btn secondary" id="btnClear">
        <i class="fa-solid fa-trash" aria-hidden="true"></i> Clear
      </button>
      <button class="toolbar-btn primary" id="btnExport">
        <i class="fa-solid fa-code" aria-hidden="true"></i> Export HTML
      </button>
    </div>

    <div class="layout">
      <div class="blocks-panel" id="blocksPanel"></div>

      <div class="canvas-area" id="canvasArea">
        <div class="email-canvas" id="emailCanvas">
          <div class="canvas-empty">
            <i class="fa-light fa-envelope-open" aria-hidden="true"></i>
            <span>Drag a block or load a template to start building</span>
          </div>
        </div>
      </div>

      <div class="props-panel" id="propsPanel">
        <div class="props-empty" id="propsEmpty">
          <i class="fa-light fa-cursor-text" aria-hidden="true"></i>
          <span>Select a block to edit its properties</span>
        </div>
        <div id="propsContent" style="display:none;"></div>
      </div>
    </div>

    <!-- Export HTML modal -->
    <div class="modal-overlay" id="htmlModal">
      <div class="modal-box">
        <div class="modal-header">
          <h2>Email HTML — BB Garage</h2>
          <button class="modal-close-btn" id="btnCloseExport" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="modal-body">
          <pre class="html-code" id="htmlOutput"></pre>
        </div>
        <div class="modal-footer">
          <button class="modal-btn" id="btnCloseExport2">Close</button>
          <button class="modal-btn red" id="btnCopyHtml"><i class="fa-solid fa-copy"></i> Copy HTML</button>
        </div>
      </div>
    </div>

    <!-- Mailchimp instructions modal -->
    <div class="modal-overlay" id="mcModal">
      <div class="modal-box">
        <div class="modal-header">
          <h2>Using this in Mailchimp</h2>
          <button class="modal-close-btn" id="btnCloseMc" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="modal-body">
          <div class="mc-checklist">
            <h3>Paste your exported HTML into a Mailchimp campaign</h3>
            <ol>
              <li>In Mailchimp, create a new campaign and open the email editor.</li>
              <li>Click <strong>Edit Design</strong>, then choose <strong>Code your own</strong> from the content section.</li>
              <li>Select <strong>Paste in code</strong> and paste your exported HTML.</li>
              <li>Mailchimp will auto-inject <code>*|UNSUB|*</code> tokens — the footer is already set up for this.</li>
              <li>Click <strong>Save &amp; Close</strong>, then preview on desktop and mobile before sending.</li>
              <li>Send a <strong>test email</strong> to yourself via Mailchimp's test tool to check rendering across clients.</li>
            </ol>
          </div>
          <div class="mc-checklist" style="background:#f0f9ff;border-color:#b0d8f5;">
            <h3 style="color:#1a5f8a;">Merge tags already built in</h3>
            <ol>
              <li>The unsubscribe link uses <code>*|UNSUB|*</code> — Mailchimp replaces this automatically.</li>
              <li>To personalise the email, add <code>*|FNAME|*</code> anywhere in the body copy via the HTML.</li>
              <li>The email is 600px wide — Mailchimp's default canvas width. No adjustment needed.</li>
            </ol>
          </div>
        </div>
        <div class="modal-footer">
          <button class="modal-btn" id="btnCloseMc2">Got it</button>
        </div>
      </div>
    </div>

    <div class="toast" id="toast"></div>
  `
}

// ── Init ───────────────────────────────────────────────────────────────
renderApp()
renderLeftPanel()
renderCanvas()
renderProps(null)
initPanelDrag()
initTemplateButtons()

document.getElementById('btnExport').addEventListener('click', openExportModal)
document.getElementById('btnCloseExport').addEventListener('click', closeExportModal)
document.getElementById('btnCloseExport2').addEventListener('click', closeExportModal)
document.getElementById('btnCopyHtml').addEventListener('click', copyExportedHtml)
document.getElementById('btnClear').addEventListener('click', clearCanvas)
document.getElementById('btnMailchimp').addEventListener('click', openMailchimpInstructions)
document.getElementById('btnCloseMc').addEventListener('click', closeMcModal)
document.getElementById('btnCloseMc2').addEventListener('click', closeMcModal)

// Close modals on overlay click
document.getElementById('htmlModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeExportModal() })
document.getElementById('mcModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeMcModal() })
