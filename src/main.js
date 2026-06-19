import './style.css'

// ── State ──────────────────────────────────────────────────────────────
let generatedHtml = ''
let activeTab = 'preview'

// ── Render App ─────────────────────────────────────────────────────────
function renderApp() {
  document.getElementById('app').innerHTML = `
<div class="shell">

  <div class="toolbar">
    <div class="toolbar-brand">
      <span class="brand-badge">BB</span>
      BB Garage — Email Builder
    </div>
    <div class="toolbar-sep"></div>
    <span class="toolbar-tag">Powered by Hedgehog AI</span>
  </div>

  <div class="main">

    <!-- Left: brief panel -->
    <div class="brief-panel">
      <div class="brief-header">
        <h1>Write a brief, get an email</h1>
        <p>Tell us what this email needs to do and who it's for. We'll write the copy and build the HTML — ready to paste into Mailchimp.</p>
      </div>

      <div class="brief-form" id="briefForm">

        <div class="field-group">
          <label class="field-label">Email type <span>*</span></label>
          <div class="type-grid" id="typeGrid">
            <label class="type-option selected">
              <input type="radio" name="emailType" value="service_reminder" checked>
              <span class="type-name">Service reminder</span>
              <span class="type-desc">Time to book a service</span>
            </label>
            <label class="type-option">
              <input type="radio" name="emailType" value="seasonal_offer">
              <span class="type-name">Seasonal offer</span>
              <span class="type-desc">Promo or special deal</span>
            </label>
            <label class="type-option">
              <input type="radio" name="emailType" value="welcome">
              <span class="type-name">New customer welcome</span>
              <span class="type-desc">First-time customer flow</span>
            </label>
            <label class="type-option">
              <input type="radio" name="emailType" value="review_request">
              <span class="type-name">Review request</span>
              <span class="type-desc">Post-service follow-up</span>
            </label>
            <label class="type-option">
              <input type="radio" name="emailType" value="announcement">
              <span class="type-name">Announcement</span>
              <span class="type-desc">News, hours, reopening</span>
            </label>
            <label class="type-option">
              <input type="radio" name="emailType" value="custom">
              <span class="type-name">Custom</span>
              <span class="type-desc">I'll describe it below</span>
            </label>
          </div>
        </div>

        <div class="field-group">
          <label class="field-label" for="briefText">What's this email about? <span>*</span></label>
          <textarea class="field-textarea" id="briefText" placeholder="e.g. Winter tyre check special — $39 before end of July. Want to drive urgency and get bookings through the website." style="min-height:100px;"></textarea>
          <span class="field-hint">The more context you give, the better the email. Include the offer, any deadline, and what action you want them to take.</span>
        </div>

        <div class="section-divider"></div>

        <div class="field-group">
          <label class="field-label" for="ctaUrl">Booking / CTA URL</label>
          <input class="field-input" id="ctaUrl" type="url" placeholder="https://bbgarage.com.au/book">
        </div>

        <div class="field-group">
          <label class="field-label" for="phone">Phone number</label>
          <input class="field-input" id="phone" type="text" placeholder="(02) 0000 0000" value="(02) 0000 0000">
        </div>

        <div class="field-group">
          <label class="field-label" for="address">Business address</label>
          <input class="field-input" id="address" type="text" placeholder="123 Auto Street, Suburb NSW 2000">
        </div>

        <div class="field-group">
          <label class="field-label" for="emailAddr">Reply-to email</label>
          <input class="field-input" id="emailAddr" type="email" placeholder="info@bbgarage.com.au">
        </div>

        <div class="mc-tip">
          <span>📬</span>
          <span><strong>Mailchimp tip:</strong> The exported HTML uses <code style="background:#dde8ff;padding:1px 4px;border-radius:3px;font-family:monospace;">*|UNSUB|*</code> for unsubscribe links — Mailchimp replaces this automatically when you paste via <em>Code your own &rsaquo; Paste in code</em>.</span>
        </div>

      </div>

      <div class="brief-footer">
        <button class="generate-btn" id="generateBtn">
          <div class="spinner"></div>
          <span class="btn-text">✦ Generate email</span>
        </button>
      </div>
    </div>

    <!-- Right: output panel -->
    <div class="output-panel">
      <div class="output-tabs">
        <button class="output-tab active" id="tabPreview">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          Preview
        </button>
        <button class="output-tab" id="tabCode">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          HTML
        </button>
        <div class="output-tab-sep"></div>
        <button class="copy-btn" id="copyBtn" disabled>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Copy HTML
        </button>
      </div>

      <div class="output-body">
        <div class="output-empty" id="outputEmpty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M4 4h16v16H4zM8 2v4M16 2v4M2 10h20"/>
          </svg>
          <p>Fill in the brief on the left<br>and hit <strong>Generate email</strong> to build your HTML.</p>
        </div>

        <div class="generating-overlay" id="generatingOverlay">
          <div class="big-spinner"></div>
          <p id="generatingMsg">Writing your email...</p>
        </div>

        <iframe class="preview-frame" id="previewFrame" style="display:none;" title="Email preview" sandbox="allow-same-origin"></iframe>
        <div class="code-pane" id="codePaneWrap">
          <pre class="code-block" id="codeBlock"></pre>
        </div>
      </div>
    </div>

  </div>
</div>

<div class="toast" id="toast"></div>
  `
}

// ── Helpers ────────────────────────────────────────────────────────────
function toast(msg, duration = 2200) {
  const el = document.getElementById('toast')
  el.textContent = msg
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), duration)
}

function setTab(tab) {
  activeTab = tab
  document.getElementById('tabPreview').classList.toggle('active', tab === 'preview')
  document.getElementById('tabCode').classList.toggle('active', tab === 'code')
  const frame = document.getElementById('previewFrame')
  const code = document.getElementById('codePaneWrap')

  if (tab === 'preview') {
    frame.style.display = generatedHtml ? 'block' : 'none'
    code.classList.remove('active')
  } else {
    frame.style.display = 'none'
    code.classList.add('active')
  }
}

function showPreview(html) {
  const frame = document.getElementById('previewFrame')
  const doc = frame.contentDocument || frame.contentWindow.document
  doc.open()
  doc.write(html)
  doc.close()
  frame.style.display = 'block'
}

function setGenerating(loading, msg = 'Writing your email...') {
  const btn = document.getElementById('generateBtn')
  const overlay = document.getElementById('generatingOverlay')
  const msgEl = document.getElementById('generatingMsg')

  btn.disabled = loading
  btn.classList.toggle('loading', loading)
  overlay.classList.toggle('active', loading)
  msgEl.textContent = msg
}

// ── Type option radio behaviour ────────────────────────────────────────
function initTypeGrid() {
  document.querySelectorAll('.type-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.type-option').forEach(o => o.classList.remove('selected'))
      opt.classList.add('selected')
    })
  })
}

// ── Generate ───────────────────────────────────────────────────────────
async function generate() {
  const emailType = document.querySelector('input[name="emailType"]:checked')?.value || 'custom'
  const briefText = document.getElementById('briefText').value.trim()
  const ctaUrl = document.getElementById('ctaUrl').value.trim() || 'https://bbgarage.com.au/book'
  const phone = document.getElementById('phone').value.trim() || '(02) 0000 0000'
  const address = document.getElementById('address').value.trim() || '123 Auto Street, Suburb NSW 2000'
  const emailAddr = document.getElementById('emailAddr').value.trim() || 'info@bbgarage.com.au'

  if (!briefText) {
    toast('Please describe what the email is about.')
    document.getElementById('briefText').focus()
    return
  }

  document.getElementById('outputEmpty').style.display = 'none'
  document.getElementById('previewFrame').style.display = 'none'
  document.getElementById('codePaneWrap').classList.remove('active')
  setGenerating(true, 'Writing your email...')

  const typeLabels = {
    service_reminder: 'Service Reminder',
    seasonal_offer: 'Seasonal Offer / Promotion',
    welcome: 'New Customer Welcome',
    review_request: 'Post-Service Review Request',
    announcement: 'Business Announcement',
    custom: 'Custom Email',
  }

  const prompt = `You are an expert email copywriter and HTML email developer for BB Garage, a professional automotive repair shop in NSW, Australia.

Build a complete, production-ready HTML email based on this brief:

EMAIL TYPE: ${typeLabels[emailType] || 'Custom Email'}
BRIEF: ${briefText}
CTA URL: ${ctaUrl}
PHONE: ${phone}
ADDRESS: ${address}
EMAIL: ${emailAddr}

BB GARAGE BRAND:
- Primary red: #D32E2A
- Dark red: #8B1E1B  
- Black: #1a1a1a
- Background: #F4F4F4
- White sections: #FFFFFF
- Heading font: Georgia, serif (email-safe)
- Body font: Arial, Helvetica, sans-serif
- Tone: Honest, direct, no-nonsense — a trusted local mechanic. No buzzwords. Australian English.

TECHNICAL REQUIREMENTS:
- Full email-safe HTML with DOCTYPE, head, body
- Table-based layout (not divs/flexbox)
- All CSS inline — no <style> blocks in body
- 600px wide outer table, background #d4d4d4
- MSO conditional comments for Outlook bulletproof buttons
- Mobile media query in <head> only for responsive stacking
- Every image has an alt tag and background-color fallback
- Footer MUST include unsubscribe link using Mailchimp merge tag: *|UNSUB|*
- Use real placeholder copy — write the actual email subject, headlines, body copy based on the brief
- Red accent border-left: 4px solid #D32E2A on service/feature cards
- CTA buttons: padded table cells, never image buttons

STRUCTURE to include (pick what's appropriate for this email type and brief):
- Header with BB Garage logo text in red Georgia font + phone number
- Hero section with headline + subline + CTA button
- Body content (1–3 sections appropriate to the brief)
- CTA button section
- Footer with address, phone, email, unsubscribe

CRITICAL: Return ONLY the raw HTML. No explanation, no markdown, no code fences. Start with <!DOCTYPE html> and end with </html>.`

  try {
    setGenerating(true, 'Crafting your copy...')

    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 4000,
        messages: [{ role: 'user', content: prompt }],
      }),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      throw new Error(err.error?.message || `API error ${response.status}`)
    }

    setGenerating(true, 'Building your email...')
    const data = await response.json()
    let html = data.content?.find(b => b.type === 'text')?.text || ''

    // Strip any accidental markdown fences
    html = html.replace(/^```html?\n?/i, '').replace(/\n?```$/i, '').trim()

    if (!html.toLowerCase().includes('<!doctype')) {
      throw new Error('The model returned unexpected content. Please try again.')
    }

    generatedHtml = html
    document.getElementById('codeBlock').textContent = html
    document.getElementById('copyBtn').disabled = false

    setGenerating(false)
    showPreview(html)
    setTab('preview')

    toast('Email generated!')
  } catch (err) {
    setGenerating(false)
    document.getElementById('outputEmpty').style.display = 'flex'
    console.error(err)
    toast(`Error: ${err.message}`)
  }
}

// ── Copy HTML ──────────────────────────────────────────────────────────
function copyHtml() {
  if (!generatedHtml) return
  navigator.clipboard.writeText(generatedHtml)
    .then(() => toast('HTML copied — paste into Mailchimp!'))
    .catch(() => {
      const ta = document.createElement('textarea')
      ta.value = generatedHtml
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      toast('HTML copied!')
    })
}

// ── Init ───────────────────────────────────────────────────────────────
renderApp()
initTypeGrid()

document.getElementById('generateBtn').addEventListener('click', generate)
document.getElementById('copyBtn').addEventListener('click', copyHtml)
document.getElementById('tabPreview').addEventListener('click', () => setTab('preview'))
document.getElementById('tabCode').addEventListener('click', () => setTab('code'))

// Allow Cmd/Ctrl+Enter to generate
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') generate()
})
