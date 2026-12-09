import { BIZ, CTA, NAV, SERVICES, LOCATIONS, TRUST_BADGES, MARQUEE } from './data.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ------------------------------------------------------------- primitives */

export const callBtn = (cls = 'btn btn--primary', label = CTA.primaryLabel) =>
  `<a class="${cls}" href="${BIZ.phoneHref}" data-call>${icon('phone')}<span>${esc(label)}</span></a>`;

export const estimateBtn = (cls = 'btn btn--ghost', label = CTA.secondaryLabel) =>
  `<a class="${cls}" href="${CTA.secondaryHref}">${esc(label)}</a>`;

export function icon(name) {
  const p = {
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/>',
    shield: '<path d="M12 3 5 6v6c0 4.4 3 8.2 7 9 4-.8 7-4.6 7-9V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    tag: '<path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3.5 7 8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="2"/>',
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  }[name];
  return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${p}</svg>`;
}

export const chip = (text, i = 'check') => `<li class="chip">${icon(i)}<span>${esc(text)}</span></li>`;

/* ------------------------------------------------------------------ head */

export function head({ title, description, path, ogImage = '/images/source/00-man.png' }) {
  const fullTitle = path === '/' ? `${title}` : `${title} | ${BIZ.name}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#14171a">
<link rel="canonical" href="${esc(path)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(BIZ.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/images/source/16-logo-alone.png">
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: BIZ.name,
    description: BIZ.tagline,
    telephone: '+1-703-866-0650',
    email: BIZ.email,
    url: path,
    openingHours: 'Mo-Su 00:00-24:00',
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Washington, D.C.' },
      { '@type': 'AdministrativeArea', name: 'Maryland' },
      { '@type': 'AdministrativeArea', name: 'Northern Virginia' },
    ],
  })}</script>
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>`;
}

/* ---------------------------------------------------------------- header */

function navPanel(item) {
  if (!item.panels) return '';
  const cols = item.panels.map((p) => {
    const svc = (p.items || []).map((s) =>
      `<li><a href="/services/${s.slug}/"><span class="mm__t">${esc(s.navName)}</span><span class="mm__d">${esc(s.tagline)}</span></a></li>`).join('');
    const lnk = (p.links || []).map(([h, t]) => `<li><a href="${h}"><span class="mm__t">${esc(t)}</span></a></li>`).join('');
    return `<div class="mm__col"><p class="mm__h">${esc(p.title)}</p><ul>${svc}${lnk}</ul></div>`;
  }).join('');
  return `<div class="mm" hidden><div class="mm__inner wrap">${cols}
    <div class="mm__col mm__col--cta">
      <p class="mm__h">Need someone now?</p>
      <p class="mm__cta-note">Open 24/7 across DC, Maryland &amp; Virginia. A live specialist answers.</p>
      ${callBtn('btn btn--primary btn--block')}
      ${estimateBtn('btn btn--ghost btn--block')}
    </div></div></div>`;
}

export function header(current = '') {
  const items = NAV.map((item) => {
    const active = current.startsWith(item.href) && item.href !== '/' ? ' is-active' : '';
    if (item.panels) {
      return `<li class="nav__item nav__item--has-menu${active}">
        <button class="nav__link nav__btn" type="button" aria-expanded="false">${esc(item.label)}<svg class="nav__caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
        ${navPanel(item)}</li>`;
    }
    return `<li class="nav__item${active}"><a class="nav__link" href="${item.href}">${esc(item.label)}</a></li>`;
  }).join('');

  const drawerSections = NAV.map((item, i) => {
    if (!item.panels) return `<li><a class="drawer__top" href="${item.href}">${esc(item.label)}</a></li>`;
    const links = item.panels.flatMap((p) => [
      `<li class="drawer__sub-h">${esc(p.title)}</li>`,
      ...(p.items || []).map((s) => `<li><a href="/services/${s.slug}/">${esc(s.navName)}</a></li>`),
      ...(p.links || []).map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`),
    ]).join('');
    return `<li class="drawer__group">
      <button class="drawer__top drawer__toggle" type="button" aria-expanded="false" aria-controls="dg${i}">${esc(item.label)}<span class="drawer__plus" aria-hidden="true"></span></button>
      <ul class="drawer__sub" id="dg${i}" hidden>${links}</ul></li>`;
  }).join('');

  return `
<div class="topbar">
  <div class="wrap topbar__in">
    <p class="topbar__msg"><span class="pulse" aria-hidden="true"></span>Emergency? We're open 24/7 across DC, MD &amp; VA.</p>
    <a class="topbar__call" href="${BIZ.phoneHref}" data-call>${icon('phone')}${esc(BIZ.phoneDisplay)}</a>
  </div>
</div>
<header class="site-head" id="site-head">
  <div class="wrap site-head__in">
    <a class="brand" href="/" aria-label="${esc(BIZ.name)} — home">
      <img src="/images/source/15-logo-word.png" alt="${esc(BIZ.name)}" width="372" height="103" decoding="async">
    </a>
    <nav class="nav" aria-label="Primary"><ul class="nav__list">${items}</ul></nav>
    <div class="site-head__act">
      <a class="headcall" href="${BIZ.phoneHref}" data-call>
        <span class="headcall__k">Call 24/7</span>
        <span class="headcall__v">${esc(BIZ.phoneDisplay)}</span>
      </a>
      ${estimateBtn('btn btn--primary btn--sm')}
      <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" hidden>
  <div class="drawer__in">
    <ul class="drawer__list">${drawerSections}</ul>
    <div class="drawer__foot">
      ${callBtn('btn btn--primary btn--block')}
      ${estimateBtn('btn btn--ghost btn--block')}
      <p class="drawer__note">${esc(BIZ.hours)} · ${esc(BIZ.area)}</p>
    </div>
  </div>
</div>`;
}

/* ---------------------------------------------------------------- footer */

export function footer() {
  const svcLinks = SERVICES.slice(0, 8).map((s) => `<li><a href="/services/${s.slug}/">${esc(s.navName)}</a></li>`).join('');
  const locLinks = LOCATIONS.map((l) => `<li><a href="/locations/${l.slug}/">${esc(l.name)}</a></li>`).join('');
  return `
<section class="cta-band">
  <div class="wrap cta-band__in">
    <p class="eyebrow eyebrow--on-dark">Open 24/7 across the DMV</p>
    <h2 class="cta-band__h">Your home.<br>Our expertise.</h2>
    <p class="cta-band__p">Day or night, Maxcel is ready for HVAC, plumbing, and electrical across Washington D.C., Maryland, and Northern Virginia.</p>
    <div class="btnrow">${callBtn('btn btn--primary btn--lg')}${estimateBtn('btn btn--outline-light btn--lg')}</div>
    <ul class="chips chips--dark">
      ${chip('24/7 emergency response', 'clock')}
      ${chip('Upfront flat-rate pricing', 'tag')}
      ${chip('Licensed · bonded · insured', 'shield')}
      ${chip('Background-checked staff', 'check')}
    </ul>
  </div>
</section>
<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div class="foot__brand">
        <img class="foot__logo" src="/images/source/15-logo-word.png" alt="${esc(BIZ.name)}" width="372" height="103" loading="lazy" decoding="async">
        <p class="foot__tag">${esc(BIZ.tagline)}</p>
        <ul class="foot__badges">
          ${TRUST_BADGES.map((b) => `<li><img src="${b.src}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy" decoding="async"></li>`).join('')}
        </ul>
      </div>
      <nav class="foot__col" aria-label="Services">
        <h2 class="foot__h">Services</h2>
        <ul>${svcLinks}<li><a href="/services/">View all services</a></li></ul>
      </nav>
      <nav class="foot__col" aria-label="Explore">
        <h2 class="foot__h">Explore</h2>
        <ul>
          <li><a href="/emergency/">24/7 Emergency</a></li>
          <li><a href="/locations/">Service areas</a></li>
          ${locLinks}
          <li><a href="/membership/">Membership</a></li>
          <li><a href="/deals/">Deals</a></li>
          <li><a href="/financing/">Financing</a></li>
        </ul>
      </nav>
      <nav class="foot__col" aria-label="Company">
        <h2 class="foot__h">Company</h2>
        <ul>
          <li><a href="/about/">About us</a></li>
          <li><a href="/standard/">The Maxcel standard</a></li>
          <li><a href="/licensing/">Licensing &amp; insurance</a></li>
          <li><a href="/case-studies/">Case studies</a></li>
          <li><a href="/careers/">Careers</a></li>
          <li><a href="/resources/">Resources</a></li>
          <li><a href="/faq/">FAQ</a></li>
          <li><a href="/tools/">Systems guide tool</a></li>
        </ul>
      </nav>
      <div class="foot__col foot__col--contact">
        <h2 class="foot__h">Contact</h2>
        <ul class="foot__contact">
          <li><a class="foot__phone" href="${BIZ.phoneHref}" data-call>${icon('phone')}${esc(BIZ.phoneDisplay)}</a></li>
          <li><a href="mailto:${BIZ.email}">${icon('mail')}${esc(BIZ.email)}</a></li>
          <li>${icon('pin')}<span>${esc(BIZ.area)}</span></li>
          <li>${icon('clock')}<span>${esc(BIZ.hours)}</span></li>
        </ul>
        <a class="btn btn--primary btn--block" href="/contact/">Contact Maxcel</a>
      </div>
    </div>
    <p class="foot__legal">Licensed, bonded &amp; insured for HVAC, plumbing, and electrical work across Washington, D.C., Maryland, and Virginia. Open 24/7. <a href="/licensing/">View licensing details</a></p>
    <div class="foot__base">
      <p>© 2026 ${esc(BIZ.name)}. All rights reserved.</p>
      <p><a href="/licensing/">Licensing</a> · <a href="/standard/">The Maxcel standard</a> · <a href="/contact/">Contact</a></p>
    </div>
  </div>
</footer>
<div class="callbar">
  <a class="callbar__call" href="${BIZ.phoneHref}" data-call>${icon('phone')}<span>${esc(CTA.primaryLabel)}</span></a>
  <a class="callbar__alt" href="${CTA.secondaryHref}">Estimate</a>
</div>
<script src="/app.js" defer></script>
<script src="https://widgets.leadconnectorhq.com/loader.js" data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js" data-widget-id="6b19e72165c5cebbb1b982a6"></script>
</body>
</html>`;
}

export const marquee = () =>
  `<div class="marquee" aria-hidden="true"><div class="marquee__track">${
    [0, 1].map(() => MARQUEE.map((m) => `<span class="marquee__i">${esc(m)}</span>`).join('')).join('')
  }</div></div>
  <ul class="visually-hidden">${MARQUEE.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`;

export const trustStrip = (title = 'Verified by') =>
  `<section class="trust"><div class="wrap trust__in">
    <p class="trust__lead">${esc(title)}</p>
    <ul class="trust__list">
      ${TRUST_BADGES.map((b) => `<li class="trust__i"><img src="${b.src}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy" decoding="async"><span>${esc(b.label)}</span></li>`).join('')}
    </ul>
  </div></section>`;

/* ------------------------------------------------------------------ misc */

export function breadcrumb(trail) {
  const items = trail.map(([href, label], i) =>
    i === trail.length - 1
      ? `<li aria-current="page">${esc(label)}</li>`
      : `<li><a href="${href}">${esc(label)}</a></li>`).join('');
  return `<nav class="crumbs" aria-label="Breadcrumb"><div class="wrap"><ol>${items}</ol></div></nav>`;
}

export function faqBlock(faqs, { heading = 'Frequently asked questions.', eyebrow = 'Good to know', lead = '' } = {}) {
  return `<section class="sec sec--sand" id="faq">
    <div class="wrap">
      <div class="sec__head">
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h2 class="sec__h">${esc(heading)}</h2>
        ${lead ? `<p class="sec__lead">${esc(lead)}</p>` : ''}
      </div>
      <div class="faqs">
        ${faqs.map(([q, a], i) => `<details class="faq"${i === 0 ? ' open' : ''}>
          <summary><span>${esc(q)}</span><span class="faq__sign" aria-hidden="true"></span></summary>
          <div class="faq__a"><p>${esc(a)}</p></div>
        </details>`).join('')}
      </div>
      <div class="faqs__foot">
        <p>Still stuck? A live Maxcel specialist answers 24/7.</p>
        <div class="btnrow">${callBtn()}${estimateBtn()}</div>
      </div>
    </div>
  </section>`;
}

/* -------------------------------------------------------------- the form */

export const SERVICE_OPTIONS = SERVICES.map((s) => s.name).concat(['Something else / not sure']);

export function form({ formName = 'Contact', id = 'estimate-form', compact = false, heading = 'Request an estimate', lead = '', service = '' } = {}) {
  const opts = SERVICE_OPTIONS.map((o) =>
    `<option value="${esc(o)}"${o === service ? ' selected' : ''}>${esc(o)}</option>`).join('');
  return `<div class="formcard${compact ? ' formcard--compact' : ''}" id="${id}">
  <div class="formcard__head">
    <h2 class="formcard__h">${esc(heading)}</h2>
    ${lead ? `<p class="formcard__lead">${esc(lead)}</p>` : ''}
  </div>
  <p class="formnote" data-form-success hidden role="status">
    <strong>Thanks, your message was sent.</strong>
    <span>A Maxcel specialist will follow up. If it cannot wait, call <a href="${BIZ.phoneHref}">${esc(BIZ.phoneDisplay)}</a> — we answer 24/7.</span>
  </p>
  <p class="formnote formnote--err" data-form-error hidden role="alert">
    <strong>That didn't send.</strong>
    <span>Please try again, or call <a href="${BIZ.phoneHref}">${esc(BIZ.phoneDisplay)}</a>.</span>
  </p>
  <form class="form" method="POST" action="${BIZ.formAction}" data-lv-form novalidate>
    <input type="hidden" name="_form" value="${esc(formName)}">
    <input type="hidden" name="_page" value="" data-page-field>
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="display:none">

    <div class="form__row">
      <p class="field">
        <label for="${id}-name">Your name</label>
        <input id="${id}-name" name="name" type="text" autocomplete="name" required>
      </p>
      <p class="field">
        <label for="${id}-phone">Phone</label>
        <input id="${id}-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required>
      </p>
    </div>
    <p class="field">
      <label for="${id}-email">Email</label>
      <input id="${id}-email" name="email" type="email" autocomplete="email" required>
    </p>
    <div class="form__row">
      <p class="field">
        <label for="${id}-service">Service needed</label>
        <select id="${id}-service" name="Service needed">${opts}</select>
      </p>
      <p class="field">
        <label for="${id}-when">How soon?</label>
        <select id="${id}-when" name="How soon">
          <option>Emergency (ASAP)</option>
          <option>Today</option>
          <option selected>This week</option>
          <option>Just planning</option>
        </select>
      </p>
    </div>
    <p class="field">
      <label for="${id}-address">Service address <span class="field__opt">(optional)</span></label>
      <input id="${id}-address" name="Service address" type="text" autocomplete="street-address">
      <span class="field__hint">Street and city help us confirm coverage for your neighborhood.</span>
    </p>
    <p class="field">
      <label for="${id}-msg">What's going on? <span class="field__opt">(optional)</span></label>
      <textarea id="${id}-msg" name="Details" rows="4"></textarea>
      <span class="field__hint">You don't need the technical name for the problem — just describe what you're noticing.</span>
    </p>
    <button class="btn btn--primary btn--lg btn--block" type="submit">Send request</button>
    <p class="form__fine">Prefer to talk? Call <a href="${BIZ.phoneHref}">${esc(BIZ.phoneDisplay)}</a> — a live specialist answers day or night.</p>
  </form>
</div>`;
}
