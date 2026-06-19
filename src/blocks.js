// BB Garage colour palette
export const BB = {
  red: '#D32E2A',
  darkRed: '#8B1E1B',
  black: '#1a1a1a',
  white: '#FFFFFF',
  offWhite: '#F4F4F4',
  mid: '#EBEBEB',
  grey: '#555555',
  lightGrey: '#999999',
}

// Default content for each block type
export const DEFAULTS = {
  header: {
    logoText: 'BB Garage',
    tagline: 'Professional Auto Services',
    phone: '(02) 0000 0000',
    bgColor: BB.black,
  },
  hero: {
    headline: 'Your car deserves the best',
    subline: 'Book a service today and drive away with confidence.',
    ctaText: 'Book Now',
    ctaUrl: 'https://bbgarage.com.au/book',
    bgColor: BB.red,
  },
  text: {
    heading: 'Expert mechanics, honest service',
    body: 'At BB Garage, we pride ourselves on transparent pricing and quality workmanship. Whether it\'s a routine service or a complex repair, our team is here to help.',
    bgColor: BB.white,
  },
  cta: {
    text: 'Book Your Service Today',
    url: 'https://bbgarage.com.au/book',
    bgColor: BB.red,
    textColor: BB.white,
  },
  service: {
    icon: '🔧',
    title: 'Log Book Service',
    description: 'Maintain your manufacturer warranty with our comprehensive log book servicing — completed to factory specifications.',
    bgColor: BB.white,
  },
  twoCol: {
    left: { icon: '🔧', title: 'Log Book Service', body: 'Maintain your warranty with our manufacturer-compliant log book servicing.' },
    right: { icon: '🛞', title: 'Tyre & Wheel', body: 'Rotations, balancing, and replacements for all makes and models.' },
    bgColor: BB.white,
  },
  offer: {
    badge: 'SPECIAL OFFER',
    headline: '$39 Winter Tyre Check',
    detail: 'Book before 30 July. Includes pressure, tread depth, and visual inspection on all four tyres.',
    ctaText: 'Claim Offer',
    ctaUrl: 'https://bbgarage.com.au/book',
    bgColor: BB.darkRed,
  },
  testimonial: {
    quote: 'BB Garage always looks after my car properly. Honest, reliable, and reasonably priced — I wouldn\'t go anywhere else.',
    author: 'Sarah M.',
    stars: 5,
    bgColor: BB.offWhite,
  },
  divider: {
    style: 'line',
    spacer: '20',
    color: '#DDDDDD',
    bgColor: BB.offWhite,
  },
  footer: {
    address: '123 Auto Street, Suburb NSW 2000',
    phone: '(02) 0000 0000',
    email: 'info@bbgarage.com.au',
    unsubUrl: '*|UNSUB|*',
    bgColor: BB.black,
  },
}

// Render email-safe HTML for a block
export function renderBlock(block) {
  const { type, content: c } = block
  switch (type) {
    case 'header':    return renderHeader(c)
    case 'hero':      return renderHero(c)
    case 'text':      return renderText(c)
    case 'cta':       return renderCta(c)
    case 'service':   return renderService(c)
    case 'twoCol':    return renderTwoCol(c)
    case 'offer':     return renderOffer(c)
    case 'testimonial': return renderTestimonial(c)
    case 'divider':   return renderDivider(c)
    case 'footer':    return renderFooter(c)
    default: return `<table width="100%"><tr><td style="padding:16px;color:#999;font-size:12px;">Unknown block: ${type}</td></tr></table>`
  }
}

function renderHeader(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td style="padding:18px 24px;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align:middle;">
            <span style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:700;color:#D32E2A;letter-spacing:-0.5px;line-height:1;">${c.logoText}</span><br>
            <span style="font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#aaaaaa;letter-spacing:2px;text-transform:uppercase;">${c.tagline}</span>
          </td>
          <td align="right" style="vertical-align:middle;">
            <span style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#cccccc;">${c.phone}</span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`
}

function renderHero(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td style="padding:48px 36px;text-align:center;">
      <h1 style="font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:700;color:#ffffff;margin:0 0 12px;line-height:1.2;">${c.headline}</h1>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:rgba(255,255,255,0.88);margin:0 0 28px;line-height:1.6;">${c.subline}</p>
      <!--[if mso]>
      <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word"
        href="${c.ctaUrl}" style="height:46px;v-text-anchor:middle;width:200px;" arcsize="9%" stroke="f" fillcolor="#ffffff">
        <w:anchorlock/>
        <center style="color:${c.bgColor};font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;">${c.ctaText}</center>
      </v:roundrect>
      <![endif]-->
      <!--[if !mso]><!-->
      <table cellpadding="0" cellspacing="0" border="0" align="center">
        <tr>
          <td style="background:#ffffff;border-radius:5px;padding:0;" align="center">
            <a href="${c.ctaUrl}" target="_blank" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:${c.bgColor};text-decoration:none;padding:13px 32px;border-radius:5px;">${c.ctaText}</a>
          </td>
        </tr>
      </table>
      <!--<![endif]-->
    </td>
  </tr>
</table>`
}

function renderText(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td style="padding:32px 32px 28px;">
      <h2 style="font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:700;color:#1a1a1a;margin:0 0 12px;line-height:1.3;">${c.heading}</h2>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#555555;margin:0;line-height:1.8;">${c.body}</p>
    </td>
  </tr>
</table>`
}

function renderCta(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BB.offWhite};">
  <tr>
    <td style="padding:28px 32px;" align="center">
      <!--[if mso]>
      <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word"
        href="${c.url}" style="height:48px;v-text-anchor:middle;width:260px;" arcsize="8%" stroke="f" fillcolor="${c.bgColor}">
        <w:anchorlock/>
        <center style="color:${c.textColor};font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;">${c.text}</center>
      </v:roundrect>
      <![endif]-->
      <!--[if !mso]><!-->
      <table cellpadding="0" cellspacing="0" border="0" align="center">
        <tr>
          <td style="background:${c.bgColor};border-radius:5px;padding:0;" align="center">
            <a href="${c.url}" target="_blank" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;color:${c.textColor};text-decoration:none;padding:14px 36px;border-radius:5px;">${c.text}</a>
          </td>
        </tr>
      </table>
      <!--<![endif]-->
    </td>
  </tr>
</table>`
}

function renderService(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td style="padding:24px 32px;border-left:4px solid #D32E2A;">
      <p style="font-size:28px;margin:0 0 10px;line-height:1;">${c.icon}</p>
      <h3 style="font-family:Georgia,'Times New Roman',serif;font-size:17px;font-weight:700;color:#1a1a1a;margin:0 0 8px;">${c.title}</h3>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#555555;line-height:1.7;margin:0;">${c.description}</p>
    </td>
  </tr>
</table>`
}

function renderTwoCol(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td width="50%" style="padding:24px 20px 24px 28px;border-left:4px solid #D32E2A;vertical-align:top;">
      <p style="font-size:24px;margin:0 0 8px;line-height:1;">${c.left.icon}</p>
      <h3 style="font-family:Georgia,'Times New Roman',serif;font-size:15px;font-weight:700;color:#1a1a1a;margin:0 0 6px;">${c.left.title}</h3>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#555555;line-height:1.7;margin:0;">${c.left.body}</p>
    </td>
    <td width="10" style="background:#E8E8E8;"></td>
    <td width="50%" style="padding:24px 28px 24px 20px;border-left:4px solid #D32E2A;vertical-align:top;">
      <p style="font-size:24px;margin:0 0 8px;line-height:1;">${c.right.icon}</p>
      <h3 style="font-family:Georgia,'Times New Roman',serif;font-size:15px;font-weight:700;color:#1a1a1a;margin:0 0 6px;">${c.right.title}</h3>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#555555;line-height:1.7;margin:0;">${c.right.body}</p>
    </td>
  </tr>
</table>`
}

function renderOffer(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td style="padding:40px 36px;text-align:center;">
      <table cellpadding="0" cellspacing="0" border="0" align="center" style="margin-bottom:14px;">
        <tr>
          <td style="background:#D32E2A;border-radius:3px;padding:4px 14px;">
            <span style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;color:#ffffff;letter-spacing:2px;text-transform:uppercase;">${c.badge}</span>
          </td>
        </tr>
      </table>
      <h2 style="font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:700;color:#ffffff;margin:0 0 12px;line-height:1.2;">${c.headline}</h2>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:rgba(255,255,255,0.82);margin:0 0 26px;line-height:1.6;">${c.detail}</p>
      <!--[if !mso]><!-->
      <table cellpadding="0" cellspacing="0" border="0" align="center">
        <tr>
          <td style="background:#ffffff;border-radius:5px;" align="center">
            <a href="${c.ctaUrl}" target="_blank" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:${c.bgColor};text-decoration:none;padding:12px 28px;border-radius:5px;">${c.ctaText}</a>
          </td>
        </tr>
      </table>
      <!--<![endif]-->
    </td>
  </tr>
</table>`
}

function renderTestimonial(c) {
  const stars = '★'.repeat(Math.min(5, Math.max(1, parseInt(c.stars) || 5)))
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td style="padding:28px 32px;">
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:20px;color:#D32E2A;margin:0 0 10px;line-height:1;">${stars}</p>
      <p style="font-family:Georgia,'Times New Roman',serif;font-size:15px;font-style:italic;color:#1a1a1a;line-height:1.7;margin:0 0 12px;">"${c.quote}"</p>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#888888;margin:0;font-weight:600;">— ${c.author}</p>
    </td>
  </tr>
</table>`
}

function renderDivider(c) {
  const spacer = parseInt(c.spacer) || 20
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor || BB.offWhite};">
  <tr>
    <td style="padding:${spacer}px 32px;">
      <div style="border-top:1px solid ${c.color};font-size:0;line-height:0;">&nbsp;</div>
    </td>
  </tr>
</table>`
}

function renderFooter(c) {
  return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.bgColor};">
  <tr>
    <td style="padding:30px 32px;text-align:center;">
      <p style="font-family:Georgia,'Times New Roman',serif;font-size:18px;font-weight:700;color:#D32E2A;margin:0 0 14px;">BB Garage</p>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#aaaaaa;margin:0 0 5px;line-height:1.6;">${c.address}</p>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#aaaaaa;margin:0 0 18px;line-height:1.6;">${c.phone} | <a href="mailto:${c.email}" style="color:#aaaaaa;text-decoration:none;">${c.email}</a></p>
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#666666;margin:0;line-height:1.6;">
        <a href="${c.unsubUrl}" style="color:#888888;text-decoration:underline;">Unsubscribe</a> &nbsp;|&nbsp; You're receiving this because you're a valued BB Garage customer.
      </p>
    </td>
  </tr>
</table>`
}

// Generate complete email-safe HTML document
export function generateEmailHtml(blocks) {
  const inner = blocks.map(b => renderBlock(b)).join('\n')
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<title>BB Garage</title>
<!--[if mso]>
<noscript>
  <xml>
    <o:OfficeDocumentSettings>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
  </xml>
</noscript>
<![endif]-->
<style>
  body, table, td, p, a, li, blockquote {
    -webkit-text-size-adjust: 100%;
    -ms-text-size-adjust: 100%;
  }
  table, td {
    mso-table-lspace: 0pt;
    mso-table-rspace: 0pt;
  }
  img {
    border: 0;
    height: auto;
    line-height: 100%;
    outline: none;
    text-decoration: none;
    -ms-interpolation-mode: bicubic;
  }
  body {
    margin: 0 !important;
    padding: 0 !important;
    background-color: #d4d4d4;
    width: 100% !important;
    font-family: Arial, Helvetica, sans-serif;
  }
  a { color: inherit; }
  @media only screen and (max-width: 620px) {
    .email-container { width: 100% !important; }
    .two-col td { display: block !important; width: 100% !important; padding-left: 24px !important; padding-right: 24px !important; }
  }
</style>
</head>
<body>
<center>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#d4d4d4;padding:20px 0;">
  <tr>
    <td align="center">
      <table class="email-container" role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#F4F4F4;">
        <tr>
          <td>
${inner}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</center>
</body>
</html>`
}
