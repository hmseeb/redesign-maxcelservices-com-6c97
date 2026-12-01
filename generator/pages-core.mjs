import {
  BIZ, CTA, SERVICES, SERVICE_BY_SLUG, LOCATIONS, GUIDES, POSTS, FAQS, JOURNEY,
} from './data.mjs';
import {
  esc, icon, chip, callBtn, estimateBtn, marquee, trustStrip, breadcrumb, faqBlock, form,
} from './layout.mjs';
import {
  secHead, ctaRow, servicesShowcase, symptomRouter, whyMaxcel, journey, dealsBlock,
  locationsBlock, testimonials, learnTeaser, brandsBlock, serviceCard, postCard,
  capList, symptomStrip, valueTrio, proofPair, chipsRow,
} from './blocks.mjs';

/* =============================================================== HOME === */

export function home() {
  return `
<main id="main">
  <section class="hero">
    <div class="wrap hero__in">
      <div class="hero__copy">
        <p class="eyebrow eyebrow--on-dark">HVAC · Plumbing · Electrical · Washington D.C., Maryland &amp; Northern Virginia</p>
        <h1 class="hero__h">HVAC, plumbing and electrical repair for homes and facilities across the DMV.</h1>
        <p class="hero__p">AC out, no heat, a leak, or a breaker that won't reset? Maxcel dispatches licensed technicians 24 hours a day across Washington D.C., Maryland and Northern Virginia — with flat-rate pricing you approve before work starts.</p>
        <div class="btnrow btnrow--hero">
          ${callBtn('btn btn--primary btn--lg')}
          ${estimateBtn('btn btn--outline-light btn--lg')}
        </div>
        <ul class="chips chips--dark">
          ${chip('Open 24/7 · no after-hours surcharge', 'clock')}
          ${chip('Licensed, bonded & insured', 'shield')}
          ${chip('Upfront flat-rate pricing', 'tag')}
          ${chip('DC · MD · Northern Virginia', 'pin')}
        </ul>
      </div>
      <div class="hero__aside">
        <figure class="hero__fig">
          <img src="/images/source/00-man.png" alt="Maxcel Services technician in branded uniform ready for an HVAC, plumbing or electrical call" width="408" height="611" fetchpriority="high" decoding="async">
        </figure>
        <div class="hero__card">
          <p class="hero__card-k"><span class="pulse" aria-hidden="true"></span>Live now · Open 24/7</p>
          <p class="hero__card-t">Same-night dispatch when it cannot wait.</p>
          <ul class="hero__card-list">
            <li>${icon('check')}Technicians on call across the DMV</li>
            <li>${icon('check')}Upfront flat-rate pricing before work starts</li>
            <li>${icon('check')}Licensed, bonded, insured &amp; background-checked</li>
          </ul>
          ${callBtn('btn btn--primary btn--block')}
        </div>
      </div>
    </div>
  </section>

  ${marquee()}
  ${trustStrip('Verified by')}
  ${servicesShowcase()}
  ${ctaRow('Know what you need? Skip the form — a live specialist answers 24/7.')}
  ${symptomRouter()}

  <section class="sec">
    <div class="wrap">
      <div class="split">
        <div class="split__media">
          <img src="/images/source/17-team-at-work.png" alt="Maxcel Services technicians servicing an HVAC system in a DMV home" width="827" height="483" loading="lazy" decoding="async">
        </div>
        <div class="split__body">
          <p class="eyebrow">Welcome to Maxcel</p>
          <h2 class="sec__h">We take care of your home as if it were our own.</h2>
          <p class="sec__lead">Founded on the principle of providing the highest quality customer service, you can be sure to be treated right with Maxcel. We will take care of your home &amp; business as if it were our own.</p>
          <p>Heating, cooling, electrical, and plumbing from one licensed team. Clear options upfront, flat-rate pricing before we start, and a live specialist ready around the clock across Washington D.C., Maryland and Virginia.</p>
          ${chipsRow()}
          <div class="btnrow">${callBtn()}<a class="btn btn--ghost" href="/about/">Why Maxcel</a></div>
        </div>
      </div>
    </div>
  </section>

  ${whyMaxcel()}
  ${journey()}
  ${dealsBlock()}

  <section class="sec">
    <div class="wrap">
      <div class="split split--rev">
        <div class="split__media">
          <img src="/images/source/10-maintenance.jpg" alt="Maxcel Services technician performing scheduled home system maintenance" width="900" height="900" loading="lazy" decoding="async">
        </div>
        <div class="split__body">
          <p class="eyebrow">Maintenance</p>
          <h2 class="sec__h">Protect your home. Prevent surprises.</h2>
          <p class="sec__lead">Maxcel maintenance plans keep home systems ready through every DMV season. Visits land ahead of each season instead of after something fails.</p>
          <ul class="ticks">
            <li><strong>Priority scheduling.</strong> Get ahead of peak-season wait times when something needs attention.</li>
            <li><strong>Seasonal tune-ups.</strong> Scheduled care that helps catch small issues before they become emergencies.</li>
            <li><strong>Repair savings.</strong> Discounted repair rates on covered services when work is needed.</li>
            <li><strong>Longer system life.</strong> Steady maintenance that protects your equipment investment over time.</li>
          </ul>
          <div class="btnrow"><a class="btn btn--primary" href="/membership/">Explore membership</a><a class="btn btn--ghost" href="/services/maintenance/">Maintenance services</a></div>
        </div>
      </div>
    </div>
  </section>

  ${locationsBlock()}
  ${testimonials({ limit: 4 })}

  <section class="sec sec--ink">
    <div class="wrap">
      <div class="orgs">
        <div class="orgs__head">
          <p class="eyebrow eyebrow--on-dark">Organizations</p>
          <h2 class="sec__h sec__h--light">Built for homes and facilities.</h2>
          <p class="sec__lead sec__lead--light">Separate paths for businesses, property teams, and public-sector facilities across the DMV.</p>
        </div>
        <div class="orgs__grid">
          <div class="orgs__i">
            <h3 class="orgs__t">Light commercial</h3>
            <p class="orgs__d">HVAC, electrical, plumbing, and maintenance for businesses with clear scheduling and follow-through.</p>
            <a class="link-arrow link-arrow--light" href="/contact/">Talk to our team${icon('arrow')}</a>
          </div>
          <div class="orgs__i">
            <h3 class="orgs__t">Property teams</h3>
            <p class="orgs__d">Tenant calls, turnovers, and common areas handled by one licensed team across the DMV.</p>
            <a class="link-arrow link-arrow--light" href="/contact/">Start a conversation${icon('arrow')}</a>
          </div>
          <div class="orgs__i">
            <h3 class="orgs__t">Public-sector facilities</h3>
            <p class="orgs__d">Federal, state and local partners served with documentation and safety compliance in mind.</p>
            <a class="link-arrow link-arrow--light" href="/services/government/">Government services${icon('arrow')}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  ${learnTeaser()}
  ${brandsBlock()}
  ${faqBlock(FAQS, { lead: 'Six questions DMV homeowners ask us most. Still stuck? Call anytime.' })}

  <section class="sec" id="estimate">
    <div class="wrap">
      <div class="formsplit">
        <div class="formsplit__copy">
          <p class="eyebrow">Request an estimate</p>
          <h2 class="sec__h">Not an emergency? Send the details.</h2>
          <p class="sec__lead">Tell us what's going on and a Maxcel specialist will follow up to confirm coverage, timing and next steps. For anything urgent, calling is faster — we answer 24/7.</p>
          ${chipsRow()}
          <div class="formsplit__call">
            <p class="formsplit__call-k">Faster option</p>
            ${callBtn('btn btn--primary btn--lg btn--block')}
          </div>
        </div>
        ${form({ formName: 'Estimate request', id: 'home-estimate', heading: 'Tell us what you need', lead: 'We usually reply within the hour.' })}
      </div>
    </div>
  </section>
</main>`;
}

/* ==================================================== SERVICES INDEX === */

export function servicesIndex() {
  const groups = ['Comfort systems', 'Home systems', 'Commercial & government'];
  return `
${breadcrumb([['/', 'Home'], ['/services/', 'Services']])}
<main id="main">
  <section class="phero">
    <div class="wrap phero__in">
      <div>
        <p class="eyebrow eyebrow--on-dark">Our services · DMV</p>
        <h1 class="phero__h">Everything your home will need.</h1>
        <p class="phero__p">HVAC, electrical, plumbing, and specialty work from licensed Maxcel technicians. Flat-rate pricing, same-day options, and a live specialist ready 24/7 across Washington D.C., Maryland, and Virginia.</p>
        <div class="btnrow">${callBtn('btn btn--primary btn--lg')}${estimateBtn('btn btn--outline-light btn--lg')}</div>
      </div>
      <ul class="phero__stats">
        <li><span class="phero__stat-v">24/7</span><span class="phero__stat-k">Live dispatch, no surcharge</span></li>
        <li><span class="phero__stat-v">DC · MD · VA</span><span class="phero__stat-k">Core DMV coverage</span></li>
        <li><span class="phero__stat-v">Flat-rate</span><span class="phero__stat-k">Approved before work starts</span></li>
      </ul>
    </div>
  </section>
  ${trustStrip('Verified by')}
  ${groups.map((g, gi) => `<section class="sec${gi % 2 ? ' sec--sand' : ''}">
    <div class="wrap">
      ${secHead({ eyebrow: `0${gi + 1}`, h: g, lead: g === 'Comfort systems' ? 'Heating, cooling and full-system work for every DMV season.' : g === 'Home systems' ? 'Water, power and air quality — the systems behind a working house.' : 'Public-sector and light commercial facilities across the DMV.' })}
      <div class="sgrid">${SERVICES.filter((s) => s.group === g).map((s) => serviceCard(s.slug)).join('')}</div>
    </div>
  </section>`).join('')}
  ${ctaRow('Not sure which service you need? Tell us what you’re noticing and we’ll route it.')}
  ${journey({ sand: true })}
  ${faqBlock(FAQS.slice(0, 4), { heading: 'Before you book', lead: '' })}
</main>`;
}

/* ==================================================== SERVICE DETAIL === */

export function servicePage(s) {
  const related = s.related.map((r) => SERVICE_BY_SLUG[r]).filter(Boolean);
  const guide = GUIDES.find((g) => g.service === s.slug)
    || (s.group === 'Home systems' && s.slug.includes('electric') ? GUIDES.find((g) => g.slug === 'electrical-cost') : null)
    || (['plumbing', 'emergency-plumbing', 'drain-sewer', 'water-heaters'].includes(s.slug) ? GUIDES.find((g) => g.slug === 'plumbing-cost') : null)
    || (['hvac', 'cooling', 'heating', 'hvac-installation', 'maintenance', 'government'].includes(s.slug) ? GUIDES.find((g) => g.slug === 'hvac-cost') : null);

  return `
${breadcrumb([['/', 'Home'], ['/services/', 'Services'], [`/services/${s.slug}/`, s.name]])}
<main id="main">
  <section class="shero">
    <div class="wrap shero__in">
      <div class="shero__copy">
        <p class="eyebrow eyebrow--on-dark">${esc(s.eyebrow)}</p>
        <h1 class="shero__h">${esc(s.name)}</h1>
        <p class="shero__tag">${esc(s.tagline)}</p>
        <p class="shero__p">${esc(s.intro)}</p>
        <div class="btnrow">
          ${callBtn('btn btn--primary btn--lg')}
          ${estimateBtn('btn btn--outline-light btn--lg')}
          <a class="btn btn--quiet-light" href="/emergency/">24/7 emergency</a>
        </div>
      </div>
      <figure class="shero__fig">
        <img src="${s.img}" alt="${esc(s.imgAlt)}" width="900" height="900" fetchpriority="high" decoding="async">
      </figure>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="caps__wrap">
        <div class="caps__intro">
          ${secHead({ eyebrow: 'Key capabilities', h: `What's included when you book ${s.name.toLowerCase()}`, lead: 'Scope is confirmed on site. You see flat-rate pricing and approve it before any work begins.' })}
          ${s.extra ? `<div class="note">
            <h3 class="note__t">${esc(s.extra.heading)}</h3>
            <p class="note__d">${esc(s.extra.body)}</p>
            <a class="link-arrow" href="${s.extra.link[0]}">${esc(s.extra.link[1])}${icon('arrow')}</a>
          </div>` : ''}
        </div>
        ${capList(s.capabilities)}
      </div>
    </div>
  </section>

  ${symptomStrip(s.symptoms, s.name.replace(/ Services| Contract/, ''))}
  ${ctaRow(`Need ${s.name.toLowerCase()} today? A live specialist answers 24/7 across the DMV.`)}
  ${journey()}
  ${proofPair()}
  ${valueTrio()}

  ${guide ? `<section class="sec sec--ink"><div class="wrap">
    <div class="guidecta">
      <div>
        <p class="eyebrow eyebrow--on-dark">Before you commit</p>
        <h2 class="sec__h sec__h--light">${esc(guide.title)}</h2>
        <p class="sec__lead sec__lead--light">${esc(guide.summary)}</p>
      </div>
      <a class="btn btn--primary btn--lg" href="/guides/${guide.slug}/">Read the cost guide</a>
    </div>
  </div></section>` : ''}

  ${related.length ? `<section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Related services', h: 'Often booked together', link: ['/services/', 'View all services'] })}
      <div class="sgrid">${related.map((r) => serviceCard(r.slug)).join('')}</div>
    </div>
  </section>` : ''}

  ${faqBlock(FAQS.slice(0, 4), { heading: 'Built by experts who show up ready.', eyebrow: 'Good to know', lead: 'Straight answers on pricing, timing, and what to expect before we touch a tool.' })}

  <section class="sec" id="estimate">
    <div class="wrap">
      <div class="formsplit">
        <div class="formsplit__copy">
          <p class="eyebrow">Request an estimate</p>
          <h2 class="sec__h">Ready for ${esc(s.name.toLowerCase())} done right?</h2>
          <p class="sec__lead">Send the details and a Maxcel specialist follows up to confirm coverage and timing. If it can't wait, calling is faster.</p>
          <div class="formsplit__call">
            <p class="formsplit__call-k">Faster option</p>
            ${callBtn('btn btn--primary btn--lg btn--block')}
          </div>
        </div>
        ${form({ formName: 'Service request', id: `svc-${s.slug}`, heading: `Book ${s.name.toLowerCase()}`, lead: 'We usually reply within the hour.', service: s.name })}
      </div>
    </div>
  </section>
</main>`;
}

/* ======================================================== LOCATIONS === */

export function locationsIndex() {
  return `
${breadcrumb([['/', 'Home'], ['/locations/', 'Service areas']])}
<main id="main">
  <section class="phero">
    <div class="wrap phero__in">
      <div>
        <p class="eyebrow eyebrow--on-dark">Service areas · DMV</p>
        <h1 class="phero__h">Built for the DMV.</h1>
        <p class="phero__p">We focus on neighborhoods closest to Washington, D.C. so response stays fast. Pick your area for local coverage and the services we run there every day.</p>
        <div class="btnrow">${callBtn('btn btn--primary btn--lg')}${estimateBtn('btn btn--outline-light btn--lg')}</div>
      </div>
      <ul class="phero__stats">
        <li><span class="phero__stat-v">3</span><span class="phero__stat-k">Regions: DC · MD · VA</span></li>
        <li><span class="phero__stat-v">24/7</span><span class="phero__stat-k">Live dispatch, every day</span></li>
        <li><span class="phero__stat-v">Local</span><span class="phero__stat-k">Core DMV routes, not statewide sprawl</span></li>
      </ul>
    </div>
  </section>

  ${locationsBlock()}

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Proudly local', h: 'Closer coverage means faster help.', lead: "We don't stretch across every zip code. We own the neighborhoods we serve." })}
      <ol class="whys whys--three">
        <li class="why"><span class="why__n">01</span><h3 class="why__t">Fast local response</h3><p class="why__d">Routes built around core DMV neighborhoods, not statewide sprawl.</p></li>
        <li class="why"><span class="why__n">02</span><h3 class="why__t">Same-day options</h3><p class="why__d">When slots are open, we get a tech out today. Live support answers 24/7.</p></li>
        <li class="why"><span class="why__n">03</span><h3 class="why__t">Coverage by address</h3><p class="why__d">Call and we confirm your neighborhood before we book.</p></li>
      </ol>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Neighborhoods', h: 'Where we show up first.', lead: "Don't see yours? Call anyway. We confirm coverage by address." })}
      <div class="areagrid">
        ${LOCATIONS.map((l) => `<div class="area">
          <p class="area__n">${esc(l.num)}</p>
          <h3 class="area__t">${esc(l.name)}</h3>
          <ul class="area__list">${l.areas.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
          <a class="link-arrow" href="/locations/${l.slug}/">Area details${icon('arrow')}</a>
        </div>`).join('')}
      </div>
    </div>
  </section>

  ${ctaRow('Unsure about your ZIP? Call and we’ll confirm coverage for your address.')}
  ${faqBlock(FAQS.slice(0, 4), { heading: 'Coverage questions' })}
</main>`;
}

export function locationPage(l) {
  const key = ['hvac', 'cooling', 'heating', 'plumbing', 'electrical', 'indoor-air-quality'];
  return `
${breadcrumb([['/', 'Home'], ['/locations/', 'Service areas'], [`/locations/${l.slug}/`, l.name]])}
<main id="main">
  <section class="shero">
    <div class="wrap shero__in shero__in--text">
      <div class="shero__copy">
        <p class="eyebrow eyebrow--on-dark">Service area ${esc(l.num)} · DMV</p>
        <h1 class="shero__h">HVAC, plumbing &amp; electrical in ${esc(l.name)}</h1>
        <p class="shero__p">${esc(l.blurb)}. Maxcel runs licensed HVAC, plumbing and electrical service across ${esc(l.name)} 24 hours a day, with flat-rate pricing you approve before work begins.</p>
        <div class="btnrow">
          ${callBtn('btn btn--primary btn--lg')}
          ${estimateBtn('btn btn--outline-light btn--lg')}
        </div>
        <ul class="chips chips--dark">
          ${chip('Open 24/7, 365 days', 'clock')}
          ${chip('Licensed · bonded · insured', 'shield')}
          ${chip('Coverage confirmed by address', 'pin')}
        </ul>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="split split--rev">
        <div class="split__media">
          <img src="/images/source/19-brand-story-communication.png" alt="Maxcel Services technician explaining findings to a homeowner in the DMV" width="612" height="408" loading="lazy" decoding="async">
        </div>
        <div class="split__body">
          <p class="eyebrow">Neighborhoods</p>
          <h2 class="sec__h">Where we show up first in ${esc(l.name)}</h2>
          <p class="sec__lead">${esc(l.note)}</p>
          <ul class="pills">${l.areas.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
          <p class="muted">Priority services can vary by area. Don't see yours? Call anyway — we confirm coverage by address before we book.</p>
          <div class="btnrow">${callBtn()}${estimateBtn()}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Services here', h: `What we run in ${l.name}`, lead: 'The full Maxcel service list is available across the region. These are the calls we take most often.', link: ['/services/', 'All services'] })}
      <div class="sgrid">${key.map((k) => serviceCard(k)).join('')}</div>
    </div>
  </section>

  ${ctaRow(`Need a technician in ${esc(l.name)} today? A live specialist answers 24/7.`)}

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Permits & inspections', h: 'Local requirements, raised early.', lead: 'Some installs need permits or inspections from the local authority. When a job needs them, we discuss requirements, timelines, and related costs before work proceeds.', link: ['/licensing/', 'Licensing & insurance'] })}
      <div class="areagrid">
        ${LOCATIONS.map((o) => `<div class="area${o.slug === l.slug ? ' area--current' : ''}">
          <p class="area__n">${esc(o.num)}</p>
          <h3 class="area__t">${esc(o.name)}</h3>
          <ul class="area__list">${o.areas.slice(0, 5).map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
          ${o.slug === l.slug ? '<p class="area__here">You are here</p>' : `<a class="link-arrow" href="/locations/${o.slug}/">Area details${icon('arrow')}</a>`}
        </div>`).join('')}
      </div>
    </div>
  </section>

  ${faqBlock(FAQS.slice(0, 4), { heading: `Questions from ${l.name} homeowners` })}

  <section class="sec" id="estimate">
    <div class="wrap">
      <div class="formsplit">
        <div class="formsplit__copy">
          <p class="eyebrow">Request an estimate</p>
          <h2 class="sec__h">Book service in ${esc(l.name)}</h2>
          <p class="sec__lead">Send your address and what you're noticing. We'll confirm coverage and the soonest slot.</p>
          <div class="formsplit__call">
            <p class="formsplit__call-k">Faster option</p>
            ${callBtn('btn btn--primary btn--lg btn--block')}
          </div>
        </div>
        ${form({ formName: `Estimate request — ${l.name}`, id: `loc-${l.slug}`, heading: `Request service in ${l.name}`, lead: 'We usually reply within the hour.' })}
      </div>
    </div>
  </section>
</main>`;
}

/* =========================================================== GUIDES === */

export function guidesIndexFragmentForResources() {
  return GUIDES;
}

export function guidePage(g) {
  const svc = SERVICE_BY_SLUG[g.service];
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  return `
${breadcrumb([['/', 'Home'], ['/resources/', 'Resources'], [`/guides/${g.slug}/`, g.eyebrow.replace('Cost guide · ', '') + ' costs']])}
<main id="main">
  <article>
    <section class="ahero">
      <div class="wrap ahero__in">
        <p class="eyebrow eyebrow--on-dark">${esc(g.eyebrow)}</p>
        <h1 class="ahero__h">${esc(g.title)}</h1>
        <p class="ahero__p">${esc(g.summary)}</p>
        <div class="btnrow">${callBtn('btn btn--primary btn--lg')}${estimateBtn('btn btn--outline-light btn--lg')}</div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap wrap--narrow prose">
        <div class="callout callout--accent">
          <p><strong>Maxcel does not publish job prices on this site.</strong> Every quote is flat-rate and built on site for your specific home, and you approve the exact price before any work begins. What follows is what actually moves that number — so you can sanity-check any estimate you receive, from us or anyone else.</p>
        </div>
      </div>
    </section>

    <section class="sec sec--sand">
      <div class="wrap">
        ${secHead({ eyebrow: 'What changes the number', h: 'Six things a technician is assessing' })}
        <ol class="factors">
          ${g.factors.map(([t, d], i) => `<li class="factor">
            <span class="factor__n">${String(i + 1).padStart(2, '0')}</span>
            <div><h3 class="factor__t">${esc(t)}</h3><p class="factor__d">${esc(d)}</p></div>
          </li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="sec">
      <div class="wrap wrap--narrow prose">
        <h2>How Maxcel prices the work</h2>
        <p>${esc(g.howWePrice)}</p>
        <h2>What you should get in writing</h2>
        <ul>
          <li>A plain-language explanation of what was found.</li>
          <li>The options — repair, replacement, or next steps — presented clearly when relevant.</li>
          <li>The flat-rate price, before work begins.</li>
          <li>Confirmation of any permit or inspection requirement from the local authority.</li>
        </ul>
        <p>If an estimate you are holding is missing any of those four, that is worth a question before you sign it.</p>
      </div>
    </section>

    ${g.offers ? `<section class="sec sec--ink"><div class="wrap">
      <div class="sec__head">
        <p class="eyebrow eyebrow--on-dark">Current offers</p>
        <h2 class="sec__h sec__h--light">Savings that may apply</h2>
        <p class="sec__lead sec__lead--light">Claim online or mention the offer when you call. Restrictions may apply; not valid with any other offers.</p>
      </div>
      <div class="btnrow"><a class="btn btn--primary btn--lg" href="/deals/">See current deals</a><a class="btn btn--outline-light btn--lg" href="/financing/">How financing works</a></div>
    </div></section>` : ''}

    <section class="sec${g.offers ? '' : ' sec--sand'}">
      <div class="wrap">
        ${secHead({ eyebrow: 'Keep reading', h: 'Other cost guides' })}
        <div class="trio">
          ${others.map((o) => `<a class="trio__i" href="/guides/${o.slug}/"><span class="trio__k">${esc(o.eyebrow.replace('Cost guide · ', ''))}</span><span class="trio__t">${esc(o.title)}</span><span class="trio__go">Read guide${icon('arrow')}</span></a>`).join('')}
          ${svc ? `<a class="trio__i" href="/services/${svc.slug}/"><span class="trio__k">Service</span><span class="trio__t">${esc(svc.name)}</span><span class="trio__go">See the service${icon('arrow')}</span></a>` : ''}
        </div>
      </div>
    </section>

    ${ctaRow('Want a real number for your home? A flat-rate estimate starts with a call.')}
  </article>
</main>`;
}

/* ============================================================= BLOG === */

export function blogIndex() {
  const [lead, ...rest] = POSTS;
  return `
${breadcrumb([['/', 'Home'], ['/blog/', 'Blog']])}
<main id="main">
  <section class="phero phero--blog">
    <div class="wrap">
      <p class="eyebrow eyebrow--on-dark">Maxcel blog</p>
      <h1 class="phero__h">Seasonal tips from Maxcel technicians.</h1>
      <p class="phero__p">Practical reads on air, water and power systems for homeowners and facility teams across Washington D.C., Maryland and Northern Virginia.</p>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <a class="bfeat" href="/blog/${lead.slug}/">
        <span class="bfeat__media"><img src="${lead.img}" alt="${esc(lead.imgAlt)}" width="900" height="900" decoding="async"></span>
        <span class="bfeat__body">
          <span class="pcard__meta"><span class="pcard__cat">${esc(lead.category)}</span><time datetime="${lead.date}">${esc(lead.dateLabel)}</time></span>
          <span class="bfeat__t">${esc(lead.title)}</span>
          <span class="bfeat__d">${esc(lead.summary)}</span>
          <span class="pcard__go">Read article${icon('arrow')}</span>
        </span>
      </a>
      <ul class="pcards pcards--mt">${rest.map((p) => postCard(p)).join('')}</ul>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Cost guides', h: 'Working out what something will cost?', lead: 'No invented price lists — just what actually drives a quote in the DMV.' })}
      <div class="trio">
        ${GUIDES.map((g) => `<a class="trio__i" href="/guides/${g.slug}/"><span class="trio__k">${esc(g.eyebrow.replace('Cost guide · ', ''))}</span><span class="trio__t">${esc(g.title)}</span><span class="trio__go">Read guide${icon('arrow')}</span></a>`).join('')}
      </div>
    </div>
  </section>

  ${ctaRow('Reading because something is already wrong? Call — we answer 24/7.')}
</main>`;
}

export function postPage(p) {
  const svc = SERVICE_BY_SLUG[p.service];
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  return `
${breadcrumb([['/', 'Home'], ['/blog/', 'Blog'], [`/blog/${p.slug}/`, p.title]])}
<main id="main">
  <article>
    <section class="ahero">
      <div class="wrap ahero__in">
        <p class="ahero__meta"><span class="pcard__cat">${esc(p.category)}</span><time datetime="${p.date}">${esc(p.dateLabel)}</time></p>
        <h1 class="ahero__h">${esc(p.title)}</h1>
        <p class="ahero__p">${esc(p.summary)}</p>
      </div>
    </section>

    <figure class="afig wrap wrap--narrow">
      <img src="${p.img}" alt="${esc(p.imgAlt)}" width="900" height="900" decoding="async">
    </figure>

    <section class="sec sec--tight">
      <div class="wrap wrap--narrow prose">
        <p class="prose__lead">${esc(p.lead)}</p>
        ${p.sections.map(([t, d]) => `<h2>${esc(t)}</h2><p>${esc(d)}</p>`).join('')}
        <p>${esc(p.close)}</p>
        <div class="callout">
          <p><strong>A note on diagnosis.</strong> Articles on this site are for routing and education only. A Maxcel technician confirms the issue on site and explains options before any work begins.</p>
        </div>
      </div>
    </section>

    <section class="sec sec--sand">
      <div class="wrap">
        <div class="postcta">
          <div>
            <p class="eyebrow">Related service</p>
            <h2 class="sec__h">${esc(svc.name)}</h2>
            <p class="sec__lead">${esc(svc.tagline)}</p>
          </div>
          <div class="btnrow">
            ${callBtn('btn btn--primary btn--lg')}
            <a class="btn btn--ghost btn--lg" href="/services/${svc.slug}/">See the service</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="wrap">
        ${secHead({ eyebrow: 'Keep reading', h: 'More from the Maxcel blog', link: ['/blog/', 'All articles'] })}
        <ul class="pcards">${more.map((m) => postCard(m)).join('')}</ul>
      </div>
    </section>
  </article>
</main>`;
}
