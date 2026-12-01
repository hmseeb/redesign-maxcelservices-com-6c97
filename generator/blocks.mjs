import {
  BIZ, CTA, SERVICES, LOCATIONS, DEALS, JOURNEY, SYMPTOMS, SYMPTOM_BY_ID,
  TESTIMONIALS, WHY_MAXCEL, BRANDS, POSTS, GUIDES,
} from './data.mjs';
import { esc, icon, chip, callBtn, estimateBtn } from './layout.mjs';

/* Reusable page-level blocks shared by several pages. */

export function secHead({ eyebrow, h, lead, link, level = 2 }) {
  return `<div class="sec__head">
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h${level} class="sec__h">${esc(h)}</h${level}>
    ${lead ? `<p class="sec__lead">${esc(lead)}</p>` : ''}
    ${link ? `<a class="link-arrow" href="${link[0]}">${esc(link[1])}${icon('arrow')}</a>` : ''}
  </div>`;
}

export const ctaRow = (note) => `<section class="ctarow"><div class="wrap ctarow__in">
  <p class="ctarow__note">${esc(note)}</p>
  <div class="btnrow">${callBtn()}${estimateBtn()}</div>
</div></section>`;

/* -------------------------------------------------------- service blocks */

export function serviceCard(slug, { lazy = true } = {}) {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return '';
  return `<a class="scard" href="/services/${s.slug}/">
    <span class="scard__media"><img src="${s.img}" alt="${esc(s.imgAlt)}" width="900" height="900" ${lazy ? 'loading="lazy" ' : ''}decoding="async"></span>
    <span class="scard__body">
      <span class="scard__kicker">${esc(s.group)}</span>
      <span class="scard__t">${esc(s.name)}</span>
      <span class="scard__d">${esc(s.tagline)}</span>
      <span class="scard__go">Learn more${icon('arrow')}</span>
    </span>
  </a>`;
}

export function servicesShowcase() {
  const feature = SERVICES.find((s) => s.slug === 'hvac');
  const minor = ['cooling', 'heating', 'plumbing', 'electrical'];
  const rows = ['hvac-installation', 'emergency-plumbing', 'drain-sewer', 'water-heaters',
    'electrical-panel-upgrades', 'indoor-air-quality', 'refrigerator', 'maintenance', 'government'];
  return `<section class="sec" id="services">
    <div class="wrap">
      ${secHead({
        eyebrow: 'What we fix',
        h: 'One licensed team for air, water and power.',
        lead: 'Heating, cooling, plumbing and electrical under one roof — so you only need one number when something in the house stops behaving.',
        link: ['/services/', 'All services'],
      })}
      <div class="showcase">
        <a class="feat" href="/services/${feature.slug}/">
          <img class="feat__img" src="${feature.img}" alt="${esc(feature.imgAlt)}" width="900" height="900" loading="lazy" decoding="async">
          <div class="feat__body">
            <p class="feat__kicker">Most requested</p>
            <h3 class="feat__t">${esc(feature.name)}</h3>
            <p class="feat__d">${esc(feature.tagline)} Residential and light commercial service, installation and maintenance across the DMV.</p>
            <span class="feat__go">Explore HVAC${icon('arrow')}</span>
          </div>
        </a>
        <div class="showcase__minor">${minor.map((m) => serviceCard(m)).join('')}</div>
      </div>
      <ul class="srows">
        ${rows.map((slug, i) => {
          const s = SERVICES.find((x) => x.slug === slug);
          return `<li class="srow"><a href="/services/${s.slug}/">
            <span class="srow__n">${String(i + 1).padStart(2, '0')}</span>
            <span class="srow__t">${esc(s.name)}</span>
            <span class="srow__d">${esc(s.tagline)}</span>
            <span class="srow__go" aria-hidden="true">${icon('arrow')}</span>
          </a></li>`;
        }).join('')}
      </ul>
    </div>
  </section>`;
}

/* ------------------------------------------------------- symptom router */

export function symptomRouter() {
  const btns = SYMPTOMS.map((s) =>
    `<button class="symp" type="button" data-symptom="${s.id}">${esc(s.label)}</button>`).join('');
  const panels = SYMPTOMS.map((s) => {
    const svc = SERVICES.find((x) => x.slug === s.service);
    return `<div class="router__panel" data-panel="${s.id}" hidden>
      <p class="router__kicker">Likely category</p>
      <h3 class="router__t">${esc(svc.name)}</h3>
      <p class="router__d">${esc(svc.tagline)}</p>
      ${s.starts.length
        ? `<p class="router__sub">Common starting points for &ldquo;${esc(s.label)}&rdquo;:</p>
           <ul class="router__starts">${s.starts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
        : `<p class="router__sub">A Maxcel technician confirms the cause on site before anything is quoted.</p>`}
      <div class="btnrow btnrow--tight">
        ${callBtn('btn btn--primary')}
        <a class="btn btn--ghost" href="/services/${svc.slug}/">${esc(svc.name)}</a>
      </div>
    </div>`;
  }).join('');

  return `<section class="sec sec--ink" id="whats-wrong">
    <div class="wrap">
      <div class="router">
        <div class="router__left">
          <p class="eyebrow eyebrow--on-dark">Start here</p>
          <h2 class="sec__h sec__h--light">Tell us what's wrong.</h2>
          <p class="sec__lead sec__lead--light">You don't need to know what the problem is called. Pick what you're noticing; we'll guide you from there.</p>
          <div class="symps">${btns}</div>
          <p class="router__fine">This is a routing and education tool, not a professional diagnosis. A Maxcel technician confirms the issue on site and explains options before any work begins.</p>
        </div>
        <div class="router__right">
          <div class="router__panel router__panel--empty" data-panel="empty">
            <p class="router__kicker">Guidance</p>
            <h3 class="router__t">Select what you're noticing</h3>
            <p class="router__d">We'll suggest a likely service category and what Maxcel typically checks first, then you can call or request an estimate.</p>
            <div class="btnrow btnrow--tight">${callBtn('btn btn--primary')}${estimateBtn('btn btn--ghost')}</div>
          </div>
          ${panels}
        </div>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------- why / how */

export function whyMaxcel() {
  return `<section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Why Maxcel', h: 'Why homeowners choose Maxcel', lead: 'Six reasons that show up on the invoice and at the front door.' })}
      <ol class="whys">
        ${WHY_MAXCEL.map(([t, d], i) => `<li class="why">
          <span class="why__n">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="why__t">${esc(t)}</h3>
          <p class="why__d">${esc(d)}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>`;
}

export function journey({ sand = false } = {}) {
  return `<section class="sec${sand ? ' sec--sand' : ''}" id="what-happens-next">
    <div class="wrap">
      ${secHead({
        eyebrow: 'Transparency',
        h: 'What happens next.',
        lead: 'The same journey on every call, whether it is a tune-up or a 3am no-heat emergency. You approve the price before work begins.',
        link: ['/standard/', 'Read the Maxcel standard'],
      })}
      <ol class="steps">
        ${JOURNEY.map(([t, d], i) => `<li class="step">
          <span class="step__n">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="step__t">${esc(t)}</h3>
          <p class="step__d">${esc(d)}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>`;
}

/* ----------------------------------------------------------------- deals */

export function dealsBlock({ full = false } = {}) {
  return `<section class="sec sec--ink" id="deals">
    <div class="wrap">
      <div class="sec__head">
        <p class="eyebrow eyebrow--on-dark">Money-saving offers</p>
        <h2 class="sec__h sec__h--light">Maxcel deals</h2>
        <p class="sec__lead sec__lead--light">Current HVAC savings. Claim online or mention the offer when you call.</p>
        ${full ? '' : `<a class="link-arrow link-arrow--light" href="/deals/">All deals${icon('arrow')}</a>`}
      </div>
      <ul class="tickets">
        ${DEALS.map((d) => `<li class="ticket">
          <p class="ticket__amt">${esc(d.amount)}</p>
          <h3 class="ticket__t">${esc(d.title)}</h3>
          <p class="ticket__d">${esc(d.body)}</p>
          <div class="ticket__act">${callBtn('btn btn--primary btn--sm', 'Claim by phone')}<a class="btn btn--outline-light btn--sm" href="/book/">Claim online</a></div>
          ${full ? `<p class="ticket__terms">${esc(d.terms)}</p>` : ''}
        </li>`).join('')}
      </ul>
      ${full ? '' : `<p class="tickets__fine">Restrictions may apply. Not valid with any other offers. Call for details.</p>`}
    </div>
  </section>`;
}

/* ------------------------------------------------------------- locations */

export function locationsBlock() {
  return `<section class="sec" id="areas">
    <div class="wrap">
      ${secHead({
        eyebrow: 'Proudly local',
        h: 'Serving core DMV neighborhoods.',
        lead: "We don't stretch across every zip code. Priority zones closest to D.C. mean we can respond fast when comfort needs attention.",
        link: ['/locations/', 'Explore all service areas'],
      })}
      <div class="locs">
        ${LOCATIONS.map((l) => `<a class="loc" href="/locations/${l.slug}/">
          <span class="loc__n">${esc(l.num)}</span>
          <span class="loc__t">${esc(l.name)}</span>
          <span class="loc__d">${esc(l.blurb)}</span>
          <span class="loc__go">View ${esc(l.short)}${icon('arrow')}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}

/* ---------------------------------------------------------- testimonials */

export function testimonials({ limit = 4 } = {}) {
  const t = TESTIMONIALS.slice(0, limit);
  return `<section class="sec sec--sand" id="reviews">
    <div class="wrap">
      ${secHead({
        eyebrow: 'Reviews',
        h: 'What homeowners are saying',
        lead: 'Straightforward work, clear options, and a team that shows up when you need them — including nights and weekends.',
        link: ['/case-studies/', 'See our work'],
      })}
      <ul class="quotes">
        ${t.map((q, i) => `<li class="quote${i === 0 ? ' quote--lead' : ''}">
          <blockquote><p>${esc(q.quote)}</p></blockquote>
          <footer class="quote__by"><span class="quote__who">${esc(q.who)}</span><span class="quote__ctx">${esc(q.ctx)}</span></footer>
        </li>`).join('')}
      </ul>
    </div>
  </section>`;
}

/* ------------------------------------------------------------ blog cards */

export function postCard(p, { lazy = true } = {}) {
  return `<li class="pcard">
    <a class="pcard__link" href="/blog/${p.slug}/">
      <span class="pcard__media"><img src="${p.img}" alt="${esc(p.imgAlt)}" width="900" height="900" ${lazy ? 'loading="lazy" ' : ''}decoding="async"></span>
      <span class="pcard__body">
        <span class="pcard__meta"><span class="pcard__cat">${esc(p.category)}</span><time datetime="${p.date}">${esc(p.dateLabel)}</time></span>
        <span class="pcard__t">${esc(p.title)}</span>
        <span class="pcard__d">${esc(p.summary)}</span>
        <span class="pcard__go">Read article${icon('arrow')}</span>
      </span>
    </a>
  </li>`;
}

export function learnTeaser() {
  return `<section class="sec">
    <div class="wrap">
      ${secHead({
        eyebrow: 'Learn',
        h: 'Understand your home systems.',
        lead: 'Plain-language guides and straight answers from Maxcel technicians across the DMV.',
        link: ['/resources/', 'All resources'],
      })}
      <div class="trio">
        <a class="trio__i" href="/resources/"><span class="trio__k">Guides</span><span class="trio__t">Homeowner guides</span><span class="trio__d">Practical reads on air, water, and power systems.</span><span class="trio__go">Open${icon('arrow')}</span></a>
        <a class="trio__i" href="/faq/"><span class="trio__k">FAQ</span><span class="trio__t">Pricing &amp; coverage</span><span class="trio__d">Straight answers on service, booking, and what we charge.</span><span class="trio__go">Open${icon('arrow')}</span></a>
        <a class="trio__i" href="/tools/"><span class="trio__k">Tool</span><span class="trio__t">Systems guide</span><span class="trio__d">Two questions that point you to the right next step.</span><span class="trio__go">Open${icon('arrow')}</span></a>
      </div>
      <div class="guidestrip">
        <p class="guidestrip__h">Working out what something will cost?</p>
        <ul class="guidestrip__list">
          ${GUIDES.map((g) => `<li><a class="link-arrow" href="/guides/${g.slug}/">${esc(g.eyebrow.replace('Cost guide · ', ''))} costs${icon('arrow')}</a></li>`).join('')}
        </ul>
      </div>
    </div>
  </section>`;
}

/* ---------------------------------------------------------------- brands */

export function brandsBlock() {
  return `<section class="brands"><div class="wrap">
    <p class="brands__lead">Trusted equipment partners &amp; brands we service</p>
    <ul class="brands__list">${BRANDS.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    <p class="brands__fine">Brand names shown for service compatibility.</p>
  </div></section>`;
}

/* ------------------------------------------------------- service page UI */

export const capList = (caps) => `<ul class="caps">
  ${caps.map((c, i) => `<li class="cap"><span class="cap__n">${String(i + 1).padStart(2, '0')}</span><span class="cap__t">${esc(c)}</span></li>`).join('')}
</ul>`;

export function symptomStrip(ids, serviceName) {
  if (!ids.length) return '';
  const items = ids.map((id) => {
    const s = SYMPTOM_BY_ID[id];
    if (!s) return '';
    const target = SERVICES.find((x) => x.slug === s.service);
    return `<li class="sstrip__i">
      <h3 class="sstrip__t">${esc(s.label)}</h3>
      ${s.starts.length
        ? `<p class="sstrip__d">Common starting points: ${esc(s.starts.join(', '))}.</p>`
        : `<p class="sstrip__d">Confirmed on site by a technician before anything is quoted.</p>`}
      <a class="link-arrow" href="/services/${target.slug}/">${esc(target.name)}${icon('arrow')}</a>
    </li>`;
  }).join('');
  return `<section class="sec sec--sand">
    <div class="wrap">
      ${secHead({
        eyebrow: 'Common issues',
        h: `What's going on with your ${serviceName.toLowerCase()}?`,
        lead: "Pick the closest match. This routes your request; it is not a diagnosis.",
        link: ['/#whats-wrong', 'All home issues'],
      })}
      <ul class="sstrip">${items}</ul>
    </div>
  </section>`;
}

export function valueTrio() {
  return `<section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Value', h: 'Make the work easier to plan', lead: 'Offers, financing and membership when they fit your project. We confirm details before you commit.' })}
      <div class="trio">
        <a class="trio__i" href="/deals/"><span class="trio__k">Deals</span><span class="trio__t">Current savings</span><span class="trio__d">Seasonal offers when available. Ask to confirm what applies.</span><span class="trio__go">Learn more${icon('arrow')}</span></a>
        <a class="trio__i" href="/financing/"><span class="trio__k">Financing</span><span class="trio__t">Qualifying projects</span><span class="trio__d">Clear options on larger installs, with terms explained before you decide.</span><span class="trio__go">Learn more${icon('arrow')}</span></a>
        <a class="trio__i" href="/membership/"><span class="trio__k">Membership</span><span class="trio__t">Stay ahead of breakdowns</span><span class="trio__d">Priority scheduling and seasonal care for your systems.</span><span class="trio__go">Learn more${icon('arrow')}</span></a>
      </div>
    </div>
  </section>`;
}

export function proofPair() {
  return `<section class="sec sec--sand">
    <div class="wrap">
      <div class="pair">
        <div class="pair__card">
          <h3 class="pair__t">Licensed &amp; insured</h3>
          <p class="pair__d">Background-checked technicians with factory training and coverage appropriate for the work we perform across the DMV.</p>
          <a class="link-arrow" href="/licensing/">Licensing details${icon('arrow')}</a>
        </div>
        <div class="pair__card">
          <h3 class="pair__t">Flat-rate pricing</h3>
          <p class="pair__d">You approve the exact price before work starts. No overtime or after-hours surcharge, even at 3am.</p>
          <a class="link-arrow" href="/standard/">How pricing works${icon('arrow')}</a>
        </div>
      </div>
    </div>
  </section>`;
}

export const chipsRow = () => `<ul class="chips">
  ${chip('Open 24/7, 365 days', 'clock')}
  ${chip('Licensed · bonded · insured', 'shield')}
  ${chip('Upfront flat-rate pricing', 'tag')}
  ${chip('DC · Maryland · Northern Virginia', 'pin')}
</ul>`;
