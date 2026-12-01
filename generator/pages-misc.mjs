import {
  BIZ, SERVICES, LOCATIONS, FAQS, GUIDES, POSTS, DEALS, CASE_STUDIES,
  STANDARD, KNOW_BEFORE, RESOURCE_GUIDES, WHY_MAXCEL,
} from './data.mjs';
import {
  esc, icon, chip, callBtn, estimateBtn, trustStrip, breadcrumb, faqBlock, form,
} from './layout.mjs';
import {
  secHead, ctaRow, dealsBlock, journey, testimonials, serviceCard, postCard,
  valueTrio, proofPair, chipsRow, whyMaxcel,
} from './blocks.mjs';

const pageHero = ({ eyebrow, h, p, stats, actions = true }) => `
<section class="phero">
  <div class="wrap phero__in${stats ? '' : ' phero__in--single'}">
    <div>
      <p class="eyebrow eyebrow--on-dark">${esc(eyebrow)}</p>
      <h1 class="phero__h">${esc(h)}</h1>
      <p class="phero__p">${esc(p)}</p>
      ${actions ? `<div class="btnrow">${callBtn('btn btn--primary btn--lg')}${estimateBtn('btn btn--outline-light btn--lg')}</div>` : ''}
    </div>
    ${stats ? `<ul class="phero__stats">${stats.map(([v, k]) => `<li><span class="phero__stat-v">${esc(v)}</span><span class="phero__stat-k">${esc(k)}</span></li>`).join('')}</ul>` : ''}
  </div>
</section>`;

/* ============================================================ ABOUT === */

export function about() {
  return `
${breadcrumb([['/', 'Home'], ['/about/', 'Why Maxcel']])}
<main id="main">
  ${pageHero({
    eyebrow: 'About Maxcel · Family-run · DMV',
    h: 'Comfort you can count on.',
    p: 'We are a full-service heating, air conditioning, ventilation, indoor air quality, plumbing, and electrical company providing residential and light commercial service, installation, and maintenance in areas around Washington DC, Maryland, and Virginia.',
    stats: [['24/7', 'Live specialist, every day'], ['DC · MD · VA', 'Core DMV coverage'], ['One team', 'HVAC, plumbing & electrical']],
  })}
  ${trustStrip('Verified by')}

  <section class="sec">
    <div class="wrap">
      <div class="split">
        <div class="split__media">
          <img src="/images/source/17-team-at-work.png" alt="The Maxcel Services team servicing an HVAC system" width="827" height="483" loading="lazy" decoding="async">
        </div>
        <div class="split__body">
          <p class="eyebrow">Our story</p>
          <h2 class="sec__h">We take care of your home as if it were our own.</h2>
          <p class="sec__lead">Founded on the principle of providing the highest quality customer service, you can be sure to be treated right with Maxcel. We will take care of your home &amp; business as if it were our own.</p>
          <p>With our goal being 100% customer satisfaction, we are consistently keeping your experience in mind. From being ready to service your home or business every day to providing you with all your options upfront, your experience will be amazing.</p>
          <p>Heating, cooling, electrical, and plumbing from one licensed team. Clear options upfront, flat-rate pricing before we start, and a live specialist ready around the clock.</p>
          <div class="btnrow"><a class="btn btn--primary" href="/services/">See what we handle</a><a class="btn btn--ghost" href="/standard/">The Maxcel standard</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'What we stand for', h: 'Quality. Commitment. Certification.', lead: 'The standards behind every Maxcel visit.' })}
      <ol class="whys whys--three">
        <li class="why"><span class="why__n">01</span><h3 class="why__t">Top Quality</h3><p class="why__d">Exceptional service and craftsmanship that exceed industry standards.</p></li>
        <li class="why"><span class="why__n">02</span><h3 class="why__t">Our Commitment</h3><p class="why__d">We deliver top-quality service and ensure your satisfaction. If you're not happy, we'll make it right.</p></li>
        <li class="why"><span class="why__n">03</span><h3 class="why__t">Certified</h3><p class="why__d">Professionally trained and fully licensed experts across every trade we serve.</p></li>
      </ol>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'The people behind the work', h: 'Licensed technicians who show up ready.', lead: 'Factory-trained, respectful in your home, and clear about options before a tool comes out. That is the Maxcel standard on every job.' })}
      <div class="storygrid">
        <figure class="story">
          <img src="/images/source/18-faq-worker.png" alt="Maxcel Services technician ready for a service call" width="408" height="612" loading="lazy" decoding="async">
          <figcaption><strong>Reliable workmanship.</strong> Trained professionals who treat your home with care.</figcaption>
        </figure>
        <figure class="story">
          <img src="/images/source/19-brand-story-communication.png" alt="Maxcel Services technician with a clipboard explaining options to a homeowner" width="612" height="408" loading="lazy" decoding="async">
          <figcaption><strong>Clear communication.</strong> Upfront options. Plain-language recommendations.</figcaption>
        </figure>
        <figure class="story">
          <img src="/images/source/20-brand-story-team.png" alt="Maxcel Services team of HVAC, plumbing and electrical technicians" width="900" height="600" loading="lazy" decoding="async">
          <figcaption><strong>One trusted team.</strong> HVAC, plumbing, and electrical under one roof.</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="sec sec--ink">
    <div class="wrap">
      <div class="orgs">
        <div class="orgs__head">
          <p class="eyebrow eyebrow--on-dark">Maxcel on the road</p>
          <h2 class="sec__h sec__h--light">Local routes across the DMV, every day.</h2>
        </div>
        <div class="orgs__grid">
          <div class="orgs__i"><h3 class="orgs__t">Licensed &amp; insured</h3><p class="orgs__d">Background-checked techs on every call.</p></div>
          <div class="orgs__i"><h3 class="orgs__t">Ready 24/7</h3><p class="orgs__d">Same-day and emergency response across the DMV.</p></div>
          <div class="orgs__i"><h3 class="orgs__t">Local to DC · MD · VA</h3><p class="orgs__d">Neighborhoods we know, routes we run daily.</p></div>
        </div>
      </div>
    </div>
  </section>

  ${whyMaxcel()}
  ${testimonials({ limit: 3 })}
  ${ctaRow('Ready when you are. A live specialist answers 24/7 across the DMV.')}
</main>`;
}

/* ========================================================== CONTACT === */

export function contact() {
  return `
${breadcrumb([['/', 'Home'], ['/contact/', 'Contact']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Contact Maxcel',
    h: "Let's get your home comfortable again.",
    p: 'Call and a real person answers, day or night. Or send a request below and a Maxcel specialist will follow up — usually within the hour.',
    stats: [['24/7', 'Live dispatch'], ['DC · MD · VA', 'Core DMV coverage'], ['Flat-rate', 'Approved before work starts']],
  })}

  <section class="sec">
    <div class="wrap">
      <div class="formsplit">
        <div class="formsplit__copy">
          <p class="eyebrow">Reach us</p>
          <h2 class="sec__h">Call now. We pick up.</h2>
          <p class="sec__lead">One line, answered around the clock across Washington D.C., Maryland and Northern Virginia. Email for non-urgent requests.</p>
          <ul class="contactlist">
            <li><a href="${BIZ.phoneHref}" data-call>${icon('phone')}<span><strong>${esc(BIZ.phoneDisplay)}</strong><em>Call or text 24/7</em></span></a></li>
            <li><a href="mailto:${BIZ.email}">${icon('mail')}<span><strong>${esc(BIZ.email)}</strong><em>Non-urgent requests</em></span></a></li>
            <li>${icon('pin')}<span><strong>${esc(BIZ.area)}</strong><em>Coverage confirmed by address</em></span></li>
            <li>${icon('clock')}<span><strong>${esc(BIZ.hours)}</strong><em>No overtime or after-hours surcharge</em></span></li>
          </ul>
          <div class="emergbox">
            <h3 class="emergbox__t">${icon('bolt')}Is this an emergency?</h3>
            <p>Active leak, no heat, no cooling, or a breaker that will not reset — call instead of filling in a form. We dispatch 24/7.</p>
            ${callBtn('btn btn--primary btn--block')}
            <a class="link-arrow" href="/emergency/">Emergency guidance${icon('arrow')}</a>
          </div>
        </div>
        ${form({ formName: 'Contact', id: 'contact-form', heading: 'Send a request', lead: 'We usually reply within the hour.' })}
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Service areas', h: 'Confirm coverage for your address', link: ['/locations/', 'All service areas'] })}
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

  ${faqBlock(FAQS.slice(0, 4), { heading: 'Before you get in touch' })}
</main>`;
}

/* ============================================================= BOOK === */

export function book() {
  return `
${breadcrumb([['/', 'Home'], ['/book/', 'Request an estimate']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Request an estimate',
    h: 'Tell us what you need. We confirm.',
    p: 'Fill in the form and a Maxcel specialist follows up to confirm coverage, timing and next steps. Flat-rate pricing is always approved by you before work begins.',
    stats: [['24/7', 'Live specialist, every day'], ['Same-day', 'Slots available when open'], ['No surcharge', 'Nights and weekends priced the same']],
    actions: false,
  })}

  <section class="sec">
    <div class="wrap">
      <div class="formsplit">
        <div class="formsplit__copy">
          <p class="eyebrow">Faster option</p>
          <h2 class="sec__h">If it can't wait, call.</h2>
          <p class="sec__lead">A live Maxcel team member answers day or night, 365 days a year, and dispatches a technician to your door — with no overtime or after-hours surcharge.</p>
          ${callBtn('btn btn--primary btn--lg btn--block')}
          ${chipsRow()}
          <div class="ministeps">
            <h3 class="ministeps__h">What happens after you send this</h3>
            <ol>
              <li><strong>We confirm.</strong> A specialist confirms coverage, timing and next steps.</li>
              <li><strong>A technician arrives.</strong> Licensed, background-checked, in the scheduled window.</li>
              <li><strong>You approve.</strong> Findings explained in plain language, flat-rate price before work starts.</li>
            </ol>
            <a class="link-arrow" href="/standard/">The full Maxcel standard${icon('arrow')}</a>
          </div>
        </div>
        ${form({ formName: 'Quote request', id: 'book-form', heading: 'Request an estimate', lead: 'All fields marked optional can be left blank.' })}
      </div>
    </div>
  </section>

  ${dealsBlock()}
  ${faqBlock(FAQS, { heading: 'Questions before you send' })}
</main>`;
}

/* ======================================================== EMERGENCY === */

export function emergency() {
  const cats = [
    ['HVAC emergency', 'No heat, no cooling, or a system that stopped working when you need it most.', ['No cooling in extreme heat', 'No heat in winter', 'System will not turn on'], 'hvac'],
    ['Plumbing emergency', 'Active leaks, clogged drains causing backups, or water heater failures.', ['Active water leak', 'Severe drain backup', 'No hot water'], 'emergency-plumbing'],
    ['Electrical emergency', 'Power issues that need a licensed electrician, not a DIY fix.', ['Breaker will not reset', 'Burning smell from panel', 'Partial power loss'], 'electrical'],
  ];
  const safety = [
    ['If you smell gas', 'Leave the area immediately and contact your gas utility or emergency services. Do not use switches, phones, or flames inside the building.'],
    ['If you see sparks or smoke from electrical', 'Stay clear, shut off power only if you can do so safely at the main, and call Maxcel or emergency services.'],
    ['If water is near electrical equipment', 'Do not touch switches or outlets. Shut off water if accessible and call for help.'],
  ];
  return `
${breadcrumb([['/', 'Home'], ['/emergency/', '24/7 Emergency']])}
<main id="main">
  <section class="phero phero--alert">
    <div class="wrap phero__in phero__in--single">
      <div>
        <p class="eyebrow eyebrow--on-dark"><span class="pulse" aria-hidden="true"></span>24/7 emergency · DC · MD · VA</p>
        <h1 class="phero__h">When it can't wait.</h1>
        <p class="phero__p">A live Maxcel team member answers day or night across Washington D.C., Maryland, and Virginia. Tell us what is happening and we will dispatch help — with no overtime or after-hours surcharge.</p>
        <div class="btnrow">${callBtn('btn btn--primary btn--xl')}${estimateBtn('btn btn--outline-light btn--lg', 'Non-urgent request')}</div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Emergency categories', h: 'Pick the closest match.', lead: 'If you are unsure, call. You do not need the technical name for what is happening.' })}
      <div class="ecats">
        ${cats.map(([t, d, list, slug]) => `<div class="ecat">
          <h3 class="ecat__t">${esc(t)}</h3>
          <p class="ecat__d">${esc(d)}</p>
          <ul class="ecat__list">${list.map((x) => `<li>${icon('check')}${esc(x)}</li>`).join('')}</ul>
          <div class="btnrow btnrow--tight">${callBtn('btn btn--primary btn--sm', 'Call now')}<a class="btn btn--ghost btn--sm" href="/services/${slug}/">Service page</a></div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec sec--ink">
    <div class="wrap">
      <div class="sec__head">
        <p class="eyebrow eyebrow--on-dark">Safety first</p>
        <h2 class="sec__h sec__h--light">Before we arrive.</h2>
        <p class="sec__lead sec__lead--light">These notes are for immediate safety only. They are not DIY repair instructions.</p>
      </div>
      <ol class="safety">
        ${safety.map(([t, d], i) => `<li class="safety__i"><span class="safety__n">${String(i + 1).padStart(2, '0')}</span><h3 class="safety__t">${esc(t)}</h3><p class="safety__d">${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  ${ctaRow('Upfront pricing before work begins. Licensed technicians across the DMV.')}
  ${faqBlock(FAQS.slice(0, 4), { heading: 'Emergency service questions' })}
</main>`;
}

/* ============================================================ DEALS === */

export function deals() {
  return `
${breadcrumb([['/', 'Home'], ['/deals/', 'Deals']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Coupons',
    h: 'Maxcel money-saving offers',
    p: 'Current HVAC savings. Claim online or mention the offer when you call. We confirm eligibility before work begins.',
    stats: [['4', 'Current offers'], ['15%', 'Off repairs: seniors, military, students, government'], ['60 mo', 'Financing on qualifying Carrier systems']],
  })}
  ${dealsBlock({ full: true })}

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Good to know', h: 'How claiming works', lead: 'No codes to hunt for. Mention the offer when you call, or note it in your estimate request.' })}
      <ol class="steps steps--three">
        <li class="step"><span class="step__n">01</span><h3 class="step__t">Pick your offer</h3><p class="step__d">Choose the coupon that matches the work you need.</p></li>
        <li class="step"><span class="step__n">02</span><h3 class="step__t">Call or request an estimate</h3><p class="step__d">Mention the coupon so we can confirm it applies to your job.</p></li>
        <li class="step"><span class="step__n">03</span><h3 class="step__t">We confirm eligibility</h3><p class="step__d">Confirmed before work begins, as part of your flat-rate price.</p></li>
      </ol>
      <p class="muted">Restrictions may apply. Not valid with any other offers. Call for details.</p>
    </div>
  </section>

  ${valueTrio()}
  ${ctaRow('Ready to claim an offer? Call and mention the coupon.')}
</main>`;
}

/* ======================================================= MEMBERSHIP === */

export function membership() {
  const benefits = [
    ['Priority scheduling', 'Members get preferential access when demand is high across the DMV.'],
    ['Seasonal tune-ups', 'Planned visits that keep systems ready for humid summers and cold winters.'],
    ['Discounted repairs', 'Save on covered repair work when something needs more than routine care.'],
    ['Fewer surprises', 'Regular checks help reduce emergency calls and unexpected downtime.'],
  ];
  const year = [
    ['Spring', 'Cooling checked early', 'A planned visit gets the system ready before humid DMV summers arrive.'],
    ['Summer', 'Priority when it is busiest', 'Preferential access on the days everyone in the region is calling at once.'],
    ['Fall', 'Heating checked early', 'The same planned attention moves to heat before the first cold week.'],
    ['Winter', 'Fewer emergency calls', 'Regular checks help reduce unexpected downtime in the coldest months.'],
  ];
  return `
${breadcrumb([['/', 'Home'], ['/membership/', 'Membership']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Membership',
    h: 'Maintenance on autopilot.',
    p: 'A Maxcel membership plan is built for homeowners who want fewer surprises and systems that stay ready year-round. Exact plan terms are confirmed when you enroll.',
    stats: [['Year-round', 'Coverage across seasons'], ['Priority', 'Scheduling when demand peaks'], ['Discounted', 'Covered repair rates']],
  })}

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Plan benefits', h: 'What membership gets you', lead: 'Based on Maxcel maintenance offerings. Exact plan terms are confirmed when you enroll.' })}
      <ol class="whys whys--four">
        ${benefits.map(([t, d], i) => `<li class="why"><span class="why__n">0${i + 1}</span><h3 class="why__t">${esc(t)}</h3><p class="why__d">${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="sec sec--ink">
    <div class="wrap">
      <div class="sec__head">
        <p class="eyebrow eyebrow--on-dark">The rhythm</p>
        <h2 class="sec__h sec__h--light">What a year looks like</h2>
        <p class="sec__lead sec__lead--light">The point of a plan is that you stop tracking it. Visits land ahead of each season instead of after something fails.</p>
      </div>
      <ol class="season">
        ${year.map(([s, t, d]) => `<li class="season__i"><p class="season__s">${esc(s)}</p><h3 class="season__t">${esc(t)}</h3><p class="season__d">${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="split split--rev">
        <div class="split__media">
          <img src="/images/source/10-maintenance.jpg" alt="Maxcel Services maintenance visit on a home comfort system" width="900" height="900" loading="lazy" decoding="async">
        </div>
        <div class="split__body">
          <p class="eyebrow">Get started</p>
          <h2 class="sec__h">Ask about membership when you book service</h2>
          <p class="sec__lead">We will explain current plan options, what is covered, and how scheduling works for your home.</p>
          <ul class="ticks">
            <li><strong>What membership is for.</strong> Homeowners who want proactive maintenance instead of waiting for a breakdown.</li>
            <li><strong>What we confirm with you.</strong> Plan details, covered services, scheduling preferences, and any current savings.</li>
            <li><strong>What happens next.</strong> A specialist walks through your plan options and confirms pricing before you enroll.</li>
          </ul>
          <div class="btnrow">${callBtn()}<a class="btn btn--ghost" href="/services/maintenance/">Maintenance services</a></div>
        </div>
      </div>
    </div>
  </section>

  ${ctaRow('Ask about membership when you call — we confirm pricing before you enroll.')}
</main>`;
}

/* ======================================================== FINANCING === */

export function financing() {
  const steps = [
    ['Talk through the project', 'We confirm what your home needs and whether financing may apply to the work.'],
    ['Review available options', 'A specialist explains qualifying plans in plain language, including important terms.'],
    ['Apply if you choose', 'Applications are handled through approved financing partners. Approval is not guaranteed.'],
    ['Decide with clarity', 'You approve the work and payment path before anything moves forward.'],
  ];
  return `
${breadcrumb([['/', 'Home'], ['/financing/', 'Financing']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Financing',
    h: 'Get comfortable now. Pay over time.',
    p: 'Flexible financing options may make your next home comfort project easier to manage, with clear terms explained before you decide.',
    stats: [['60 months', 'Special financing on qualifying Carrier systems'], ['No pressure', 'Clear next steps from a specialist'], ['Qualifying', 'Installations and larger projects']],
  })}

  <section class="sec">
    <div class="wrap wrap--narrow">
      <div class="callout callout--accent">
        <p><strong>Carrier financing.</strong> Special financing available for up to 60 months on qualifying Carrier heating and cooling systems. Terms, lender, and eligibility are confirmed with a specialist when you book.</p>
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Process', h: 'How financing works', lead: 'Simple steps. Plain language. No pressure to apply until the project is clear.' })}
      <ol class="steps steps--four">
        ${steps.map(([t, d], i) => `<li class="step"><span class="step__n">0${i + 1}</span><h3 class="step__t">${esc(t)}</h3><p class="step__d">${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Good to know', h: 'Important disclosures' })}
      <ol class="disclose">
        <li><span>01</span><p>Financing is available on qualifying installations and projects.</p></li>
        <li><span>02</span><p>Rates, terms, and eligibility depend on the lender and your application.</p></li>
        <li><span>03</span><p>A Maxcel specialist can walk you through current options when you are ready.</p></li>
      </ol>
    </div>
  </section>

  ${ctaRow('Ask about financing when you call. We explain what may qualify.')}
</main>`;
}

/* ============================================================== FAQ === */

export function faq() {
  return `
${breadcrumb([['/', 'Home'], ['/faq/', 'FAQ']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Maxcel FAQ',
    h: 'Answers before you book.',
    p: 'Emergency service, pricing, coverage areas, and what to expect when Maxcel shows up at your door across DC, Maryland, and Virginia.',
    stats: [['24/7', 'A real specialist, not a menu'], ['Flat-rate', 'No surprise invoices'], ['DC · MD · VA', 'Same-day slots available']],
  })}
  ${faqBlock(FAQS, { heading: 'Straight answers. No runaround.', eyebrow: 'Good to know', lead: '6 common questions from DMV homeowners. Still stuck? Call anytime.' })}

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Keep exploring', h: 'More ways to decide with confidence', link: ['/resources/', 'All resources'] })}
      <div class="trio">
        <a class="trio__i" href="/resources/"><span class="trio__k">Guides</span><span class="trio__t">Homeowner guides</span><span class="trio__d">Practical reads on air, water, and power systems.</span><span class="trio__go">Open${icon('arrow')}</span></a>
        <a class="trio__i" href="/blog/"><span class="trio__k">Blog</span><span class="trio__t">Seasonal tips</span><span class="trio__d">Advice from Maxcel technicians across the DMV.</span><span class="trio__go">Open${icon('arrow')}</span></a>
        <a class="trio__i" href="/tools/"><span class="trio__k">Tool</span><span class="trio__t">Systems guide</span><span class="trio__d">Two questions that point you to the right next step.</span><span class="trio__go">Open${icon('arrow')}</span></a>
      </div>
    </div>
  </section>
</main>`;
}

/* ======================================================== RESOURCES === */

export function resources() {
  return `
${breadcrumb([['/', 'Home'], ['/resources/', 'Resources']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Resources',
    h: 'Knowledge for better decisions.',
    p: 'Short guides and answers to help you understand your home systems before you book — and to sanity-check any estimate you are holding.',
    stats: [['Guides', 'Air, water & power'], ['Cost guides', 'What drives a quote'], ['FAQ', 'Pricing, coverage & booking']],
    actions: false,
  })}

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Homeowner guides', h: 'Start with the system you are worried about', lead: 'Practical explainers with a short answer, when to call, and the related Maxcel service.' })}
      <div class="rgrid">
        ${RESOURCE_GUIDES.map(([k, t, d, href]) => `<a class="rcard" href="${href}">
          <span class="rcard__k">${esc(k)}</span>
          <span class="rcard__t">${esc(t)}</span>
          <span class="rcard__d">${esc(d)}</span>
          <span class="rcard__go">Read guide${icon('arrow')}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Cost guides', h: 'What drives the number on your estimate', lead: 'We do not publish job prices — every quote is flat-rate and built on site. These guides explain what actually changes it.' })}
      <div class="trio">
        ${GUIDES.map((g) => `<a class="trio__i" href="/guides/${g.slug}/"><span class="trio__k">${esc(g.eyebrow.replace('Cost guide · ', ''))}</span><span class="trio__t">${esc(g.title)}</span><span class="trio__d">${esc(g.summary)}</span><span class="trio__go">Read guide${icon('arrow')}</span></a>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'From the blog', h: 'Recent articles', link: ['/blog/', 'All articles'] })}
      <ul class="pcards">${POSTS.slice(0, 3).map((p) => postCard(p)).join('')}</ul>
    </div>
  </section>

  ${faqBlock(FAQS.slice(0, 4), { heading: 'Popular questions' })}
</main>`;
}

/* ============================================================ TOOLS === */

export function tools() {
  return `
${breadcrumb([['/', 'Home'], ['/tools/', 'Systems guide tool']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Tools',
    h: 'Find the right next step.',
    p: 'Answer two quick questions. We point you toward the Maxcel service path that fits what you are dealing with today.',
    actions: false,
  })}

  <section class="sec">
    <div class="wrap wrap--narrow">
      <div class="callout">
        <p><strong>Educational routing only.</strong> Results are starting points, not a load calculation, repair quote, or guarantee of parts or timing.</p>
      </div>
    </div>
  </section>

  <section class="sec sec--tight">
    <div class="wrap">
      <div class="quiz" data-quiz>
        <div class="quiz__qs">
          <p class="quiz__progress"><span data-quiz-count>0</span> of 2</p>
          <fieldset class="quiz__q">
            <legend>1. How big is your home?</legend>
            <div class="quiz__opts">
              <button type="button" class="qopt" data-q="size" data-v="small"><strong>Under 1,500 sq ft</strong><span>Apartments and smaller homes</span></button>
              <button type="button" class="qopt" data-q="size" data-v="mid"><strong>1,500 to 2,500 sq ft</strong><span>Typical DMV single-family</span></button>
              <button type="button" class="qopt" data-q="size" data-v="large"><strong>Over 2,500 sq ft</strong><span>Larger homes and multi-zone setups</span></button>
            </div>
          </fieldset>
          <fieldset class="quiz__q">
            <legend>2. What matters most today?</legend>
            <div class="quiz__opts">
              <button type="button" class="qopt" data-q="need" data-v="hvac"><strong>Heating or cooling</strong></button>
              <button type="button" class="qopt" data-q="need" data-v="plumbing"><strong>Plumbing or water heater</strong></button>
              <button type="button" class="qopt" data-q="need" data-v="electrical"><strong>Electrical or panel</strong></button>
              <button type="button" class="qopt" data-q="need" data-v="unsure"><strong>Not sure yet</strong></button>
            </div>
          </fieldset>
        </div>
        <div class="quiz__out" data-quiz-out role="status">
          <h2 class="quiz__out-h">Answer two quick questions</h2>
          <p class="quiz__out-d">We point you to the right Maxcel path. This does not size equipment, quote prices, or replace an on-site diagnosis.</p>
          <ul class="quiz__sum"><li>Home size: <span data-sum="size">—</span></li><li>Priority today: <span data-sum="need">—</span></li></ul>
          <div class="btnrow btnrow--tight" data-quiz-actions hidden>
            ${callBtn('btn btn--primary')}
            <a class="btn btn--ghost" href="/services/" data-quiz-link>See the service</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Limits', h: 'What this tool will not do' })}
      <ul class="limits">
        <li>${icon('check')}Not an equipment sizing calculator</li>
        <li>${icon('check')}Not a price quote or financing estimate</li>
        <li>${icon('check')}Not a medical, safety, or code diagnosis</li>
        <li>${icon('check')}A Maxcel visit confirms what your home actually needs</li>
      </ul>
      <div class="btnrow"><a class="btn btn--primary" href="/#whats-wrong">Symptom router</a><a class="btn btn--ghost" href="/resources/">Guides</a></div>
    </div>
  </section>

  ${ctaRow('Rather just ask a person? A live specialist answers 24/7.')}
</main>`;
}

/* ========================================================== CAREERS === */

export function careers() {
  const why = [
    ['Real craftsmanship', 'Do work that protects homes and businesses across DC, Maryland, and Virginia.'],
    ['Customer-first culture', 'We treat every home like our own. Clear communication and respect are part of the job.'],
    ['Room to grow', 'From field roles to support teams, Maxcel is building a professional service organization.'],
    ['Local impact', 'Serve neighborhoods you know, with a company focused on the core DMV.'],
  ];
  const paths = [
    ['Technician careers', 'HVAC, electrical, plumbing, and related field roles for licensed and developing talent.'],
    ['Apprenticeships', 'Learn alongside experienced technicians if you are starting or switching into the trades.'],
    ['Office and support', 'Dispatch, customer experience, operations, and roles that keep service running smoothly.'],
    ['What we look for', 'Reliability, professionalism, clear communication, and pride in clean, careful work.'],
    ['How to apply', 'Send your interest and experience to our team. We will follow up about current openings.'],
    ['How roles are posted', 'Openings are confirmed by our team before they are shared, so you always hear about real positions.'],
  ];
  return `
${breadcrumb([['/', 'Home'], ['/careers/', 'Careers']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Careers',
    h: 'Build your craft with Maxcel.',
    p: 'We are looking for people who take pride in service, show up ready, and help homeowners trust the systems in their homes.',
    actions: false,
  })}

  <section class="sec">
    <div class="wrap">
      <div class="split">
        <div class="split__media">
          <img src="/images/source/20-brand-story-team.png" alt="Maxcel Services team of technicians across the DMV" width="900" height="600" loading="lazy" decoding="async">
        </div>
        <div class="split__body">
          <p class="eyebrow">Why Maxcel</p>
          <h2 class="sec__h">Honest work, done properly.</h2>
          <ul class="ticks">
            ${why.map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join('')}
          </ul>
          <div class="btnrow">
            <a class="btn btn--primary" href="mailto:${BIZ.email}?subject=Careers%20enquiry">Apply by email</a>
            <a class="btn btn--ghost" href="/contact/">Contact the team</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Career paths', h: 'Where you could fit' })}
      <div class="rgrid">
        ${paths.map(([t, d]) => `<div class="rcard rcard--static"><span class="rcard__t">${esc(t)}</span><span class="rcard__d">${esc(d)}</span></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap wrap--narrow">
      ${secHead({ eyebrow: 'Get in touch', h: 'Tell us how you want to grow with Maxcel', lead: 'Share your experience, preferred role, and the markets you can serve. Our team will follow up about current opportunities.' })}
      <div class="btnrow">
        <a class="btn btn--primary btn--lg" href="mailto:${BIZ.email}?subject=Careers%20enquiry">${esc(BIZ.email)}</a>
        ${callBtn('btn btn--ghost btn--lg')}
        <a class="btn btn--quiet" href="/about/">About Maxcel</a>
      </div>
    </div>
  </section>
</main>`;
}

/* ========================================================= STANDARD === */

export function standard() {
  return `
${breadcrumb([['/', 'Home'], ['/standard/', 'The Maxcel standard']])}
<main id="main">
  ${pageHero({
    eyebrow: 'The Maxcel standard',
    h: 'Know what to expect.',
    p: 'Maxcel differentiates on service experience, not just services. Here is the standard we hold ourselves to on every visit across the DMV.',
    stats: [['5 stages', 'Before, during and after'], ['Flat-rate', 'Approved before work starts'], ['24/7', 'Live specialist, every day']],
  })}

  <section class="sec">
    <div class="wrap">
      <div class="phases">
        ${STANDARD.map(([n, title, items]) => `<section class="phase">
          <div class="phase__head"><span class="phase__n">${esc(n)}</span><h2 class="phase__t">${esc(title)}</h2></div>
          <ul class="phase__list">
            ${items.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
          </ul>
        </section>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Know before we work', h: 'Transparency is part of the product.', lead: 'The goal is to remove anxiety before you approve anything.' })}
      <ol class="whys whys--four">
        ${KNOW_BEFORE.map(([t, d], i) => `<li class="why"><span class="why__n">0${i + 1}</span><h3 class="why__t">${esc(t)}</h3><p class="why__d">${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  ${journey()}
  ${ctaRow('Experience the Maxcel standard on your next visit.')}
</main>`;
}

/* ======================================================== LICENSING === */

export function licensing() {
  const items = [
    ['Trade licensing', 'Work is performed by technicians who hold the licenses required for the applicable trade and service area.'],
    ['Insurance coverage', 'Maxcel maintains insurance appropriate for residential and light commercial service work.'],
    ['Screened team', 'Background-checked technicians on every job, consistent with our hiring and dispatch standards.'],
    ['Approved before work', 'Upfront pricing and your approval come before tools come out.'],
  ];
  return `
${breadcrumb([['/', 'Home'], ['/licensing/', 'Licensing & insurance']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Trust',
    h: 'Licensing & insurance.',
    p: 'How Maxcel stays accountable for HVAC, plumbing, and electrical work across the DMV, and how to request credential details when you need them.',
    actions: false,
  })}
  ${trustStrip('Verified by')}

  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'What we mean by licensed & insured', h: 'Credentials vary by trade and jurisdiction.', lead: 'If you need verification for a specific project, contact us and we will provide the applicable license and insurance information.' })}
      <ol class="whys whys--four">
        ${items.map(([t, d], i) => `<li class="why"><span class="why__n">0${i + 1}</span><h3 class="why__t">${esc(t)}</h3><p class="why__d">${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="sec sec--sand">
    <div class="wrap">
      ${secHead({ eyebrow: 'Service areas & permits', h: 'Permits and inspections, raised before work starts.', lead: 'Coverage focuses on core DMV zones. Some installs need permits or inspections from the local authority. When a job needs them, we discuss requirements, timelines, and related costs before work proceeds.' })}
      <div class="areagrid">
        ${LOCATIONS.map((l) => `<div class="area">
          <p class="area__n">${esc(l.num)}</p>
          <h3 class="area__t">${esc(l.name)}</h3>
          <ul class="area__list">${l.areas.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
          <a class="link-arrow" href="/locations/${l.slug}/">Area details${icon('arrow')}</a>
        </div>`).join('')}
      </div>
      <p class="muted">Unsure about your ZIP? Call, or send a request through our <a href="/contact/">contact page</a>.</p>
    </div>
  </section>

  <section class="sec">
    <div class="wrap wrap--narrow">
      ${secHead({ eyebrow: 'Credential requests', h: 'Need licensing or insurance verification?', lead: 'Tell us what you need and we will provide the applicable details for your project.' })}
      <ul class="ticks">
        <li>Your service address</li>
        <li>The trade involved (HVAC, plumbing, or electrical)</li>
        <li>Whether you need details for a permit, HOA, or property manager</li>
      </ul>
      <div class="btnrow">
        ${callBtn('btn btn--primary btn--lg')}
        <a class="btn btn--ghost btn--lg" href="mailto:${BIZ.email}?subject=Licensing%20verification%20request">${esc(BIZ.email)}</a>
        <a class="btn btn--quiet" href="/standard/">The Maxcel standard</a>
      </div>
    </div>
  </section>
</main>`;
}

/* ===================================================== CASE STUDIES === */

export function caseStudies() {
  return `
${breadcrumb([['/', 'Home'], ['/case-studies/', 'Case studies']])}
<main id="main">
  ${pageHero({
    eyebrow: 'Case studies',
    h: 'Real projects, real proof.',
    p: 'Every story below comes straight from Maxcel customer feedback: the problem, what our team did, and how it turned out.',
    actions: false,
  })}

  <section class="sec">
    <div class="wrap">
      <ol class="cases">
        ${CASE_STUDIES.map((c) => `<li class="case">
          <div class="case__meta"><span class="case__n">${esc(c.num)}</span><span class="case__cat">${esc(c.cat)}</span></div>
          <div class="case__body">
            <h2 class="case__t">${esc(c.title)}</h2>
            <div class="case__cols">
              <div><h3>Challenge</h3><p>${esc(c.challenge)}</p></div>
              <div><h3>What Maxcel did</h3><p>${esc(c.did)}</p></div>
              <div><h3>Result</h3><p>${esc(c.result)}</p></div>
            </div>
            <p class="case__who">${esc(c.who)}</p>
            <a class="link-arrow" href="/services/${c.service}/">Related service${icon('arrow')}</a>
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  ${testimonials({ limit: 5 })}

  <section class="sec">
    <div class="wrap wrap--narrow">
      ${secHead({ eyebrow: 'Share a project', h: 'Have a job you want published?', lead: 'If Maxcel worked on your home or building and you are happy to share it, send the details and we will add it here.' })}
      <div class="btnrow">${callBtn('btn btn--primary btn--lg')}<a class="btn btn--ghost btn--lg" href="/contact/">Contact Maxcel</a></div>
    </div>
  </section>
</main>`;
}

/* ============================================================== 404 === */

export function notFound() {
  return `
<main id="main">
  ${pageHero({
    eyebrow: 'Page not found',
    h: "That page isn't here.",
    p: "The link may be out of date. Try the services list, or call — a live Maxcel specialist answers 24/7 across the DMV.",
  })}
  <section class="sec">
    <div class="wrap">
      ${secHead({ eyebrow: 'Popular', h: 'Where you were probably heading' })}
      <div class="sgrid">${['hvac', 'plumbing', 'electrical', 'maintenance'].map((s) => serviceCard(s)).join('')}</div>
    </div>
  </section>
  ${ctaRow('Still stuck? Call and we’ll point you in the right direction.')}
</main>`;
}
