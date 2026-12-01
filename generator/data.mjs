/* Maxcel Services — content model.
   Every string here is derived from the scraped source site content.
   No prices, reviews, awards, licences or guarantees are invented. */

export const BIZ = {
  name: 'Maxcel Services',
  phoneDisplay: '(703) 866-0650',
  phoneHref: 'tel:+17038660650',
  email: 'info@maxcelservices.com',
  area: 'Washington, D.C. · Maryland · Northern Virginia',
  hours: 'Open 24/7, 365 days',
  tagline: 'Premium HVAC, plumbing & electrical built on trust, precision and genuine care for the DMV community.',
  formAction: 'https://vision.leadrai.com/api/forms/0ca4859fa35c1ea94948756c2efcb461',
};

/* Primary action, used verbatim site-wide */
export const CTA = {
  primaryLabel: `Call ${BIZ.phoneDisplay}`,
  secondaryLabel: 'Request an estimate',
  secondaryHref: '/book/',
};

export const TRUST_BADGES = [
  { src: '/images/source/01-google-guaranteed.jpg', alt: 'Google Guaranteed badge awarded to Maxcel Services', label: 'Google Guaranteed', w: 284, h: 140 },
  { src: '/images/source/02-toprated.png', alt: 'HomeAdvisor Top Rated badge for Maxcel Services', label: 'Top Rated', w: 130, h: 149 },
  { src: '/images/source/03-screened-approved.png', alt: 'HomeAdvisor Screened & Approved badge for Maxcel Services', label: 'Screened & Approved', w: 160, h: 146 },
  { src: '/images/source/04-satisfaction.jpg', alt: 'Maxcel Services 100% satisfaction guarantee seal', label: '100% Satisfaction', w: 700, h: 700 },
];

export const MARQUEE = [
  'Open 24/7',
  'Serving DC · MD · VA',
  '15% off repairs for seniors',
  '15% off for military, students & government',
  'All major credit cards',
  'Licensed · bonded · insured',
  'Background-checked staff',
];

/* ---------------------------------------------------------------- services */
/* `source: true` = page existed on the original site at this exact path. */

const JOURNEY = [
  ['You tell us', 'Describe what is going on. No jargon needed.'],
  ['We confirm', 'A specialist confirms timing and next steps.'],
  ['Technician arrives', 'A licensed tech arrives in the scheduled window.'],
  ['We explain', 'Findings are shared in plain language.'],
  ['You approve', 'Options and flat-rate pricing before work starts.'],
  ['We complete', 'Careful work with respect for your home.'],
  ['We follow up', 'Documentation and clear recommendations.'],
];
export { JOURNEY };

export const SERVICES = [
  {
    slug: 'hvac', source: true, group: 'Comfort systems',
    name: 'HVAC Services', navName: 'HVAC Services',
    eyebrow: 'HVAC · DMV',
    tagline: 'Full-system comfort for every season.',
    intro: 'At Maxcel, we care about your comfort and your health. Our HVAC team handles residential and light commercial service, installation, and maintenance across Washington D.C., Maryland, and Virginia, with options explained upfront and workmanship you can trust.',
    img: '/images/source/05-hvac.jpg',
    imgAlt: 'Outdoor heat pump unit installed beside a home served by Maxcel Services HVAC technicians',
    capabilities: ['System diagnostics & repair', 'New installation & replacement', 'Preventive maintenance plans', 'Energy-efficient upgrades'],
    symptoms: ['ac-not-cooling', 'heater-not-working', 'humid-air', 'strange-smell', 'unusual-noise', 'wont-turn-on'],
    related: ['cooling', 'heating', 'hvac-installation'],
  },
  {
    slug: 'cooling', source: true, group: 'Comfort systems',
    name: 'Cooling Services', navName: 'Cooling Services',
    eyebrow: 'Cooling · DMV',
    tagline: 'Stay cool when DMV summers hit hardest.',
    intro: 'Fast AC repair, precision installs, and tune-ups sized for your space. When your cooling fails, day or night, a real Maxcel technician answers and gets relief flowing fast.',
    img: '/images/source/06-cooling.jpg',
    imgAlt: 'Air conditioning condenser unit serviced by Maxcel Services across the DMV',
    capabilities: ['AC repair & same-day service', 'Central air installation', 'Heat pump cooling modes', 'Refrigerant & airflow checks'],
    symptoms: ['ac-not-cooling', 'humid-air', 'unusual-noise', 'wont-turn-on'],
    related: ['hvac', 'heating', 'maintenance'],
  },
  {
    slug: 'heating', source: true, group: 'Comfort systems',
    name: 'Heating Services', navName: 'Heating Services',
    eyebrow: 'Heating · DMV',
    tagline: 'Warmth you can count on all winter.',
    intro: 'Furnace and heat pump repair, installs, and tune-ups that keep every room comfortable through DMV winters. From emergency no-heat calls to high-efficiency upgrades, we treat your home like our own.',
    img: '/images/source/07-heating.jpg',
    imgAlt: 'Home heating system maintained by Maxcel Services heating technicians',
    capabilities: ['Furnace & boiler repair', 'Heat pump service', 'Carbon monoxide safety checks', 'High-efficiency replacements'],
    symptoms: ['heater-not-working', 'unusual-noise', 'wont-turn-on', 'strange-smell'],
    related: ['hvac', 'cooling', 'maintenance'],
  },
  {
    slug: 'hvac-installation', source: false, group: 'Comfort systems',
    name: 'HVAC Installation', navName: 'HVAC Installation',
    eyebrow: 'Installation · DMV',
    tagline: 'A replacement system sized for your home, not a catalogue.',
    intro: 'When repair stops making sense, Maxcel handles the full replacement: load calculations, equipment selection, installation, and the permits an install may require. You see flat-rate pricing and approve the scope before anything is removed.',
    img: '/images/source/14-heating-and-cooling.png',
    imgAlt: 'Maxcel Services heating and cooling equipment installed in a DMV home',
    capabilities: ['New installation & replacement', 'High-efficiency replacements', 'Central air installation', 'Energy-efficient upgrades'],
    symptoms: ['wont-turn-on', 'ac-not-cooling', 'heater-not-working'],
    related: ['hvac', 'heating', 'cooling'],
    extra: {
      heading: 'Difficult installs are still installs',
      body: 'Constrained attics, tight stair openings, and awkward equipment locations are part of the job. Our case studies cover a replacement several other companies had already turned down.',
      link: ['/case-studies/', 'Read the case study'],
    },
  },
  {
    slug: 'maintenance', source: true, group: 'Comfort systems',
    name: 'Maintenance Contract', navName: 'Maintenance Contract',
    eyebrow: 'Maintenance · DMV',
    tagline: 'Protect your investment year-round.',
    intro: 'Scheduled maintenance that catches small issues before they become expensive emergencies. See current deals for checkup and repair savings, and ask about our plans when you book.',
    img: '/images/source/10-maintenance.jpg',
    imgAlt: 'Maxcel Services technician performing a seasonal home system maintenance tune-up',
    capabilities: ['Seasonal tune-ups', 'Priority scheduling', 'Discounted repair rates', 'Extended equipment life'],
    symptoms: ['unusual-noise', 'wont-turn-on', 'ac-not-cooling', 'heater-not-working'],
    related: ['hvac', 'government'],
  },
  {
    slug: 'plumbing', source: true, group: 'Home systems',
    name: 'Plumbing Services', navName: 'Plumbing Services',
    eyebrow: 'Plumbing · DMV',
    tagline: 'Beyond basics: comprehensive plumbing care.',
    intro: 'At Maxcel, we offer comprehensive plumbing services that go beyond basic installations and repairs. Leaks, water heaters, drains, and fixtures. Clean, code-perfect work with zero mess left behind.',
    img: '/images/source/12-plumbing.jpg',
    imgAlt: 'Plumbing pipework repaired by licensed Maxcel Services plumbers',
    capabilities: ['Leak detection & repair', 'Water heater service', 'Drain cleaning & fixtures', 'Emergency plumbing 24/7'],
    symptoms: ['water-leaking', 'drain-clogged', 'water-heater-not-working'],
    related: ['emergency-plumbing', 'drain-sewer', 'water-heaters'],
  },
  {
    slug: 'emergency-plumbing', source: false, group: 'Home systems',
    name: 'Emergency Plumbing', navName: 'Emergency Plumbing',
    eyebrow: 'Emergency · DMV',
    tagline: 'Active leak at 2am? A live person answers.',
    intro: 'Maxcel runs emergency plumbing 24 hours a day across DC, Maryland, and Virginia. Active water leaks, severe drain backups, and water heater failures get a live specialist on the phone and a licensed plumber dispatched — with no overtime or after-hours surcharge.',
    img: '/images/source/12-plumbing.jpg',
    imgAlt: 'Emergency plumbing repair handled by a Maxcel Services plumber in the DMV',
    capabilities: ['Active water leak response', 'Severe drain backup', 'No hot water', 'Emergency plumbing 24/7'],
    symptoms: ['water-leaking', 'drain-clogged', 'water-heater-not-working'],
    related: ['plumbing', 'drain-sewer', 'water-heaters'],
    extra: {
      heading: 'Before we arrive',
      body: 'If water is near electrical equipment, do not touch switches or outlets. Shut off water if it is safely accessible and call for help. These notes are for immediate safety only — they are not DIY repair instructions.',
      link: ['/emergency/', 'All emergency guidance'],
    },
  },
  {
    slug: 'drain-sewer', source: false, group: 'Home systems',
    name: 'Drain & Sewer', navName: 'Drain & Sewer',
    eyebrow: 'Drains · DMV',
    tagline: 'Slow drains cleared before they become backups.',
    intro: 'Drain cleaning and fixture work for DMV homes and light commercial buildings. A clogged drain that keeps coming back is usually telling you something further down the line — we find out which, explain it plainly, and quote a flat rate before we start.',
    img: '/images/source/08-duct.jpg',
    imgAlt: 'Drain and waste line serviced by Maxcel Services plumbing technicians',
    capabilities: ['Drain cleaning & fixtures', 'Severe drain backup response', 'Leak detection & repair', 'Emergency plumbing 24/7'],
    symptoms: ['drain-clogged', 'water-leaking', 'strange-smell'],
    related: ['plumbing', 'emergency-plumbing', 'water-heaters'],
  },
  {
    slug: 'water-heaters', source: false, group: 'Home systems',
    name: 'Water Heaters', navName: 'Water Heaters',
    eyebrow: 'Hot water · DMV',
    tagline: 'No hot water is a same-day problem.',
    intro: 'Water heater diagnostics, repair, and replacement across the DMV. Whether the unit has stopped heating, is leaking, or has simply reached the end of its service life, Maxcel explains the repair-or-replace decision in plain language before you commit.',
    img: '/images/source/12-plumbing.jpg',
    imgAlt: 'Water heater connections inspected by a licensed Maxcel Services plumber',
    capabilities: ['Water heater service', 'No hot water diagnostics', 'Leak detection & repair', 'Emergency plumbing 24/7'],
    symptoms: ['water-heater-not-working', 'water-leaking', 'strange-smell'],
    related: ['plumbing', 'emergency-plumbing', 'drain-sewer'],
  },
  {
    slug: 'electrical', source: true, group: 'Home systems',
    name: 'Electrical Services', navName: 'Electrical Services',
    eyebrow: 'Electrical · DMV',
    tagline: 'Licensed power, safe and reliable.',
    intro: 'Professional electrical services for wiring, circuit installation, and panel upgrades. Trusted, licensed electricians providing reliable solutions for your home or business across the DMV.',
    img: '/images/source/11-electrical.jpg',
    imgAlt: 'Electrical panel wiring installed by licensed Maxcel Services electricians',
    capabilities: ['Panel upgrades & repairs', 'Wiring & circuit installation', 'Safety inspections', 'Commercial & residential service'],
    symptoms: ['breaker-tripping', 'lights-flickering'],
    related: ['electrical-panel-upgrades', 'indoor-air-quality', 'plumbing'],
  },
  {
    slug: 'electrical-panel-upgrades', source: false, group: 'Home systems',
    name: 'Electrical Panel Upgrades', navName: 'Panel Upgrades',
    eyebrow: 'Panels · DMV',
    tagline: 'When the breaker keeps tripping, the panel is talking.',
    intro: 'Panel upgrades, breaker replacement, and circuit work by licensed Maxcel electricians. Older DMV housing stock often runs modern loads through a panel that was never sized for them. We inspect, explain the finding, and price the upgrade upfront.',
    img: '/images/source/11-electrical.jpg',
    imgAlt: 'Residential electrical service panel upgraded by Maxcel Services electricians',
    capabilities: ['Panel upgrades & repairs', 'Wiring & circuit installation', 'Safety inspections', 'Commercial & residential service'],
    symptoms: ['breaker-tripping', 'lights-flickering'],
    related: ['electrical', 'hvac-installation', 'indoor-air-quality'],
    extra: {
      heading: 'Stop and call instead',
      body: 'A breaker that will not reset, a burning smell from the panel, or partial power loss is an emergency, not a DIY fix. Stay clear, shut off power only if you can do so safely at the main, and call Maxcel or emergency services.',
      link: ['/emergency/', 'Electrical emergency guidance'],
    },
  },
  {
    slug: 'indoor-air-quality', source: true, group: 'Home systems',
    name: 'Indoor Air Quality', navName: 'Indoor Air Quality',
    eyebrow: 'Air Quality · DMV',
    tagline: 'Fresh, healthy air in every room.',
    intro: 'Purifiers, humidity control, central air cleaners, and ventilation solutions tailored to your home. Breathe easier with honest recommendations and zero pressure. Just results you can feel within days.',
    img: '/images/source/09-air-quality.jpg',
    imgAlt: 'Indoor air quality and filtration equipment fitted by Maxcel Services',
    capabilities: ['Air purifiers & cleaners', 'Humidity & ventilation control', 'Allergy & asthma relief options', 'UV & filtration upgrades'],
    symptoms: ['humid-air', 'strange-smell', 'unusual-noise'],
    related: ['hvac', 'refrigerator', 'maintenance'],
  },
  {
    slug: 'refrigerator', source: true, group: 'Home systems',
    name: 'Refrigerator Services', navName: 'Refrigerator Services',
    eyebrow: 'Refrigerator · DMV',
    tagline: 'Keep food cold and systems running.',
    intro: 'Refrigerator and freezer repair across the DMV. From units that will not cool to ice makers and refrigeration line issues, Maxcel diagnoses the problem and gets your kitchen back on track with clear options upfront.',
    img: '/images/source/08-duct.jpg',
    imgAlt: 'Refrigeration lines and equipment repaired by Maxcel Services technicians',
    capabilities: ['Refrigerator & freezer repair', 'Not-cooling diagnostics', 'Ice maker & water line service', 'Refrigeration line checks'],
    symptoms: ['unusual-noise', 'wont-turn-on', 'strange-smell', 'water-leaking'],
    related: ['indoor-air-quality', 'electrical', 'plumbing'],
  },
  {
    slug: 'government', source: true, group: 'Commercial & government',
    name: 'Government Services', navName: 'Government Services',
    eyebrow: 'Government · DMV',
    tagline: 'Compliant care for public-sector facilities.',
    intro: 'Your heating and cooling systems protect your greatest assets. Maxcel partners with federal, state, and local agencies for HVAC, plumbing, and electrical work, delivered on schedule with full documentation and safety compliance.',
    img: '/images/source/13-government.jpg',
    imgAlt: 'Public-sector facility mechanical plant maintained by Maxcel Services',
    capabilities: ['Federal & local contracting', 'Facility HVAC maintenance', 'Code-compliant installations', 'Detailed reporting & documentation'],
    symptoms: [],
    related: ['maintenance', 'hvac', 'electrical'],
    extra: {
      heading: 'Light commercial too',
      body: 'Businesses and property teams across the DMV use the same Maxcel team for HVAC, electrical, plumbing, and maintenance, with clear scheduling and follow-through.',
      link: ['/contact/', 'Talk to our team'],
    },
  },
];

export const SERVICE_BY_SLUG = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

/* -------------------------------------------------------- symptom router */
/* "Common starting points" text is reproduced only where the source site
   published it. Everything else routes without claiming a cause. */

export const SYMPTOMS = [
  { id: 'ac-not-cooling', label: "AC isn't cooling", service: 'cooling', starts: ['Airflow restriction', 'Thermostat settings', 'Outdoor unit issue', 'Refrigerant concern'] },
  { id: 'heater-not-working', label: "Heater isn't working", service: 'heating', starts: ['Ignition or pilot issue', 'Air filter blockage', 'Thermostat', 'Mechanical wear'] },
  { id: 'water-leaking', label: 'Water is leaking', service: 'plumbing', starts: ['Supply line leak', 'Fixture seal', 'Water heater', 'Drain backup'] },
  { id: 'drain-clogged', label: 'Drain is clogged', service: 'drain-sewer', starts: [] },
  { id: 'breaker-tripping', label: 'Breaker keeps tripping', service: 'electrical', starts: ['Overloaded circuit', 'Faulty breaker', 'Short circuit', 'Aging wiring'] },
  { id: 'lights-flickering', label: 'Lights are flickering', service: 'electrical', starts: [] },
  { id: 'water-heater-not-working', label: "Water heater isn't working", service: 'water-heaters', starts: [] },
  { id: 'humid-air', label: 'Air feels humid', service: 'indoor-air-quality', starts: ['AC undersizing', 'Poor ventilation', 'Humidity control', 'Duct airflow'] },
  { id: 'strange-smell', label: 'Strange smell', service: 'hvac', starts: [] },
  { id: 'unusual-noise', label: 'Unusual noise', service: 'hvac', starts: ['Fan or motor', 'Loose parts', 'Airflow vibration', 'Mechanical wear'] },
  { id: 'wont-turn-on', label: "System won't turn on", service: 'hvac', starts: [] },
];
export const SYMPTOM_BY_ID = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s]));

/* ------------------------------------------------------------- locations */

export const LOCATIONS = [
  {
    slug: 'washington-dc', name: 'Washington, D.C.', short: 'D.C.', num: '01',
    blurb: 'Capitol Hill, Georgetown, Dupont Circle, Navy Yard, and more',
    areas: ['Capitol Hill', 'Georgetown', 'Dupont Circle', 'Navy Yard', 'Petworth', 'Surrounding D.C. neighborhoods'],
    note: 'Row houses, condos, and tight mechanical closets are the norm in the District. Our D.C. routes are built around that, and permits or inspections required by the local authority are discussed before work proceeds.',
  },
  {
    slug: 'maryland', name: 'Maryland', short: 'Maryland', num: '02',
    blurb: 'Bethesda, Silver Spring, Rockville, Chevy Chase, and more',
    areas: ['Bethesda', 'Silver Spring', 'Rockville', 'Chevy Chase', 'Takoma Park', 'Surrounding Maryland areas'],
    note: 'We focus on the Maryland communities closest to the District so response stays fast rather than stretching statewide. Coverage is confirmed by address when you call.',
  },
  {
    slug: 'virginia', name: 'Virginia', short: 'Virginia', num: '03',
    blurb: 'Arlington, Alexandria, Falls Church, McLean, and more',
    areas: ['Arlington', 'Alexandria', 'Falls Church', 'McLean', 'Fairfax', 'Surrounding Northern Virginia areas'],
    note: 'Northern Virginia coverage spans single-family homes, townhouses, and light commercial buildings. Some installs need permits or inspections from the local authority; we cover requirements and timelines upfront.',
  },
];

/* ---------------------------------------------------------- cost guides */
/* No dollar figures are invented. These explain what drives a quote and how
   Maxcel prices work, which is all the source site substantiates. */

export const GUIDES = [
  {
    slug: 'hvac-cost', title: 'What drives the cost of HVAC work in the DMV',
    eyebrow: 'Cost guide · HVAC',
    summary: 'The honest answer to "what will this cost?" is that it depends on a handful of specific things. Here is what a Maxcel technician is actually looking at when they build your flat-rate price.',
    service: 'hvac',
    factors: [
      ['Repair or replacement', 'A diagnostic visit and a parts repair sit in a very different range to a full system replacement. The first thing we establish is which conversation you are actually in.'],
      ['System type and size', 'A furnace, a heat pump, and a full central air system are different scopes of work. Size follows the home, not a catalogue default.'],
      ['Access and placement', 'Attic air handlers, tight stair openings, and awkward equipment locations add labour. We would rather find that on the estimate than halfway through the job.'],
      ['Efficiency level', 'Higher-efficiency equipment costs more upfront. Whether that trade makes sense for your home is a conversation, not an upsell.'],
      ['Permits and inspections', 'Some installs need permits or inspections from the local authority. When a job needs them, we discuss requirements, timelines, and related costs before work proceeds.'],
      ['Timing', 'Maxcel is open 24/7 with no overtime or after-hours surcharge, so a 2am no-heat call is priced the same way as a Tuesday morning one.'],
    ],
    howWePrice: 'We use flat-rate, upfront pricing. You approve the exact price before any work begins, so there are never surprises on your invoice. If the scope changes mid-job, we stop, explain, and get your approval before continuing.',
    offers: true,
  },
  {
    slug: 'plumbing-cost', title: 'What drives the cost of plumbing work in the DMV',
    eyebrow: 'Cost guide · Plumbing',
    summary: 'Plumbing quotes vary more than most homeowners expect, and almost always for findable reasons. Here is what changes the number before a Maxcel plumber writes it down.',
    service: 'plumbing',
    factors: [
      ['What is actually failing', 'A fixture seal, a supply line, a water heater, and a drain backup are four different jobs that can all present as "water is leaking".'],
      ['How far down the line it is', 'A clog at the fixture and a problem further into the drain or sewer line are not the same scope. Diagnosis comes before the number.'],
      ['Repair or replace', 'With water heaters especially, age and condition decide whether a repair is worth doing. We explain that trade-off in plain language.'],
      ['Access', 'Pipework behind finished walls, in crawl spaces, or in older DMV housing stock takes longer to reach and to put back properly.'],
      ['Emergency or scheduled', 'Emergency plumbing is available 24/7 with no after-hours surcharge, so urgency affects how fast we arrive, not how we price.'],
      ['Permits and inspections', 'Some work needs sign-off from the local authority. We raise that before the job starts, not after.'],
    ],
    howWePrice: 'Flat-rate, upfront pricing on plumbing too. You see the price and approve the scope before work starts, and we leave the area as clean as we found it.',
    offers: false,
  },
  {
    slug: 'electrical-cost', title: 'What drives the cost of electrical work in the DMV',
    eyebrow: 'Cost guide · Electrical',
    summary: 'Electrical pricing is driven by what the panel and the wiring can safely support. Here is what a licensed Maxcel electrician assesses before quoting.',
    service: 'electrical',
    factors: [
      ['Panel condition and capacity', 'Older DMV housing stock often runs modern loads through a panel that was never sized for them. An upgrade is a bigger scope than a breaker swap.'],
      ['Circuit work required', 'Adding circuits, replacing breakers, and rewiring runs are separate pieces of work that can appear on the same job.'],
      ['Wiring age and type', 'Aging wiring changes both the labour and what can be safely connected to it.'],
      ['Access behind finished surfaces', 'Running cable through finished walls and ceilings takes longer than an open-stud situation, and the make-good matters.'],
      ['Inspections', 'Panel and circuit work frequently needs inspection from the local authority. Requirements and timelines are confirmed before work proceeds.'],
      ['Residential or light commercial', 'Commercial and public-sector work often carries documentation and scheduling requirements that form part of the scope.'],
    ],
    howWePrice: 'Licensed electricians, flat-rate pricing, and your approval before tools come out. Safety inspections are a service in their own right if you want the picture before committing to work.',
    offers: false,
  },
];

/* ------------------------------------------------------------------ blog */

export const POSTS = [
  {
    slug: 'heat-pump-winter-tips', date: '2026-03-12', dateLabel: 'Mar 12, 2026',
    category: 'Heating', service: 'heating',
    title: '5 signs your heat pump needs service before winter',
    summary: 'Catch small issues early and avoid a no-heat emergency when temperatures drop across the DMV.',
    img: '/images/source/07-heating.jpg',
    imgAlt: 'Heat pump system serviced by Maxcel Services before winter in the DMV',
    lead: 'A heat pump rarely fails without warning. It usually spends a few weeks telling you something is wrong in ways that are easy to write off until the first properly cold night.',
    sections: [
      ['1. It runs constantly and still does not keep up', 'A system that never reaches the setpoint is working harder than it should for the heat it is producing. That can be airflow, mechanical wear, or a control issue — a technician confirms which on site.'],
      ['2. The auxiliary or emergency heat light is on more often', 'Backup heat exists for genuinely cold weather. If it is engaging in mild conditions, the heat pump is not carrying its share of the load.'],
      ['3. New noises', 'Fan or motor noise, loose parts, and airflow vibration are common starting points for an unusual sound. None of them improve on their own.'],
      ['4. Short cycling', 'Turning on and off in quick bursts puts wear on the equipment and rarely means the home is actually comfortable.'],
      ['5. A smell you have not noticed before', 'A strange smell when heat starts up is worth a call rather than a wait. If you smell gas, leave the area immediately and contact your gas utility or emergency services — do not use switches, phones, or flames inside the building.'],
    ],
    close: 'Scheduled care that lands before each season is the point of a maintenance plan: the cooling check happens before humid DMV summers, the heating check before the first cold week.',
  },
  {
    slug: 'ac-efficiency-dmv-summer', date: '2026-02-28', dateLabel: 'Feb 28, 2026',
    category: 'Cooling', service: 'cooling',
    title: 'How to keep your AC efficient during DC summers',
    summary: 'Simple maintenance habits that lower bills and extend the life of your cooling system.',
    img: '/images/source/06-cooling.jpg',
    imgAlt: 'Air conditioning condenser kept efficient through a Washington DC summer by Maxcel Services',
    lead: 'DMV summers combine heat with humidity, which is a harder job than heat alone. Most of what keeps a system efficient through it is unglamorous and cheap.',
    sections: [
      ['Keep airflow unrestricted', 'Airflow restriction is one of the most common starting points when an AC is not cooling well. Filters, vents, and the space around the outdoor unit all matter.'],
      ['Check the thermostat before you check the system', 'Thermostat settings explain a surprising share of "the AC is broken" calls. It costs nothing to rule out first.'],
      ['Pay attention to humidity, not just temperature', 'Air that feels humid at the right temperature points at ventilation, humidity control, or duct airflow rather than a cooling fault.'],
      ['Book the tune-up before the heat arrives', 'A planned spring visit gets the system ready before humid DMV summers, which is also when scheduling is easiest.'],
      ['Do not ignore the outdoor unit', 'An outdoor unit issue is a standard thing we check when cooling drops off. Give it clearance and keep it clear of debris.'],
    ],
    close: 'If cooling has already failed, you do not have to wait for business hours. A live Maxcel specialist answers day or night across DC, Maryland, and Virginia.',
  },
  {
    slug: 'indoor-air-quality-guide', date: '2026-02-14', dateLabel: 'Feb 14, 2026',
    category: 'Air Quality', service: 'indoor-air-quality',
    title: 'Indoor air quality upgrades that actually make a difference',
    summary: 'From purifiers to humidity control, and what works for allergy sufferers and busy households.',
    img: '/images/source/09-air-quality.jpg',
    imgAlt: 'Indoor air quality filtration upgrade installed by Maxcel Services',
    lead: 'Indoor air quality is one of the easiest areas to overspend in, because almost everything on the shelf claims to fix everything. It is worth being specific about the problem first.',
    sections: [
      ['Start with humidity', 'In sealed DMV homes, air that feels wrong is often a humidity problem rather than a filtration one. Humidity and ventilation control addresses a different failure than a purifier does.'],
      ['Filtration, properly matched', 'Central air cleaners and filtration upgrades work when they suit the system they are fitted to. A filter the blower cannot pull through is a restriction, not an upgrade.'],
      ['Purifiers and UV', 'Air purifiers, cleaners, and UV options are worth discussing for allergy and asthma households. We give an honest recommendation about what will and will not help your situation.'],
      ['Ventilation', 'Poor ventilation shows up as humid air and lingering smells. Solving it is sometimes cheaper than any piece of equipment.'],
    ],
    close: 'Maxcel tailors indoor air quality recommendations to your home with zero pressure. If an upgrade will not do much for you, we will say so.',
  },
  {
    slug: 'maintenance-contract-savings', date: '2026-01-30', dateLabel: 'Jan 30, 2026',
    category: 'Maintenance', service: 'maintenance',
    title: 'Why a maintenance contract pays for itself',
    summary: 'Scheduled tune-ups catch problems early and keep your warranty intact year after year.',
    img: '/images/source/10-maintenance.jpg',
    imgAlt: 'Maxcel Services technician completing a scheduled maintenance tune-up',
    lead: 'The argument for a maintenance plan is not really about the tune-up. It is about what a planned visit prevents, and about where you sit in the queue on the week everyone in the region calls at once.',
    sections: [
      ['Priority scheduling when it is busiest', 'Members get preferential access when demand is high across the DMV — which is precisely the week you least want to be waiting.'],
      ['Seasonal tune-ups that land ahead of the season', 'Cooling is checked before humid summers; heating is checked before the first cold week. Visits land ahead of each season instead of after something fails.'],
      ['Discounted repair rates', 'When something does need more than routine care, covered repair work is discounted.'],
      ['Fewer emergency calls', 'Regular checks help reduce emergency calls and unexpected downtime, which is the part that actually costs money.'],
      ['Longer system life', 'Steady maintenance protects the equipment investment over time rather than running it to failure.'],
    ],
    close: 'Exact plan terms are confirmed when you enrol — a specialist walks through the options and confirms pricing before anything starts.',
  },
  {
    slug: 'plumbing-emergency-checklist', date: '2026-01-18', dateLabel: 'Jan 18, 2026',
    category: 'Plumbing', service: 'emergency-plumbing',
    title: 'What to do before the plumber arrives',
    summary: 'A short safety-first checklist for active leaks, drain backups, and water heater failures while help is on the way.',
    img: '/images/source/12-plumbing.jpg',
    imgAlt: 'Emergency plumbing situation being handled before a Maxcel Services plumber arrives',
    lead: 'These notes are for immediate safety only. They are not DIY repair instructions, and none of them replace a licensed plumber confirming the problem on site.',
    sections: [
      ['Shut off water if you can reach it safely', 'If the shut-off is accessible and you can get to it without hazard, use it. If you cannot, leave it and tell the dispatcher.'],
      ['Keep away from water near electrical equipment', 'Do not touch switches or outlets if water is near electrical equipment. Shut off water if accessible and call for help.'],
      ['Contain what you can, without heroics', 'Towels and buckets are fine. Moving heavy items through standing water is not.'],
      ['Note what changed and when', 'When it started, what you heard, whether hot water is affected, and which fixtures are involved all speed up the diagnosis.'],
      ['Clear a path to the problem', 'If the access point is behind stored items, moving them before the technician arrives saves time on the call.'],
      ['Call rather than guess', 'You do not need the technical name for what is happening. Describe what you are seeing and we route it from there.'],
    ],
    close: 'A live Maxcel team member answers day or night, 365 days a year, with no overtime or after-hours surcharge.',
  },
  {
    slug: 'government-facility-hvac', date: '2026-01-05', dateLabel: 'Jan 5, 2026',
    category: 'Government', service: 'government',
    title: 'HVAC compliance for public-sector facilities',
    summary: 'What federal, state, and local facility teams in the DMV should expect from an HVAC partner on documentation, scheduling, and code compliance.',
    img: '/images/source/13-government.jpg',
    imgAlt: 'Public-sector facility HVAC plant maintained under a Maxcel Services contract',
    lead: 'Public-sector facility work is judged on more than whether the equipment runs. The paperwork, the schedule, and the code position are part of the deliverable.',
    sections: [
      ['Documentation is the deliverable', 'Detailed reporting and documentation should come as standard, not as a request. Facility teams need a record they can hand on.'],
      ['Code-compliant installations', 'Installations need to be right against code for the jurisdiction, and permits or inspections from the local authority have to be planned into the timeline rather than discovered.'],
      ['Scheduling around occupancy', 'Facility HVAC maintenance has to fit around how the building is actually used. Delivered on schedule is part of the specification.'],
      ['One contractor across trades', 'HVAC, plumbing, and electrical under one licensed team reduces the coordination load on the facility side.'],
      ['Coverage across the DMV', 'Maxcel partners with federal, state, and local agencies across Washington D.C., Maryland, and Virginia.'],
    ],
    close: 'Public-sector facility teams can reach Maxcel on the same 24/7 line as everyone else, and a 15% discount applies on qualifying government repair work.',
  },
];

/* ----------------------------------------------------------------- deals */

export const DEALS = [
  { amount: '$79', title: 'HVAC Maintenance Checkup', body: 'Seasonal HVAC maintenance checkup for your system.', terms: 'Restrictions may apply. Not valid with any other offers. Call for details.' },
  { amount: '$30 Off', title: 'On Any HVAC Repair', body: 'Save on any qualifying HVAC repair service.', terms: 'Restrictions may apply. Not valid with any other offers. Call for details.' },
  { amount: '$350 Off', title: 'Complete A/C Heating System Installed', body: 'When provided with a replacement quote.', terms: 'When provided with a replacement quote. Restrictions may apply. Not valid with any other offers.' },
  { amount: '15% Off', title: 'Government, Military, Senior, Student', body: 'Applies only on repair (cannot be used with complete system replacement).', terms: 'Applies only on repair. Cannot be used with complete system replacement. Restrictions may apply. Not valid with any other offers.' },
];

/* ------------------------------------------------------------------- faq */

export const FAQS = [
  ['Do you really offer 24/7 emergency service?', 'Yes. A live team member answers day or night, 365 days a year, and dispatches a technician to your door, with no overtime or after-hours surcharge.'],
  ['Which areas do you serve?', "We focus on core DMV neighborhoods closest to DC so we can respond fast: Washington D.C. neighborhoods we cover, nearby Maryland (Bethesda, Silver Spring, Rockville, Chevy Chase, Takoma Park), and Northern Virginia (Arlington, Alexandria, Falls Church, McLean, Fairfax). Priority services can vary by area. Call and we'll confirm coverage for your address."],
  ['How much will my repair cost?', 'We use flat-rate, upfront pricing. You approve the exact price before any work begins, so there are never surprises on your invoice.'],
  ['Can I get same-day service?', "Absolutely. Same-day and next-day appointments are available every day of the week. Call or book online and we'll find the soonest slot."],
  ['Are your technicians licensed and insured?', 'Every Maxcel technician is background-checked, factory-trained, licensed, bonded and fully insured. Your home and family are always protected.'],
  ['Do you offer financing on new systems?', 'Yes. Flexible financing options are available on qualifying installations, with fast approvals and plans to fit most budgets.'],
];

/* ---------------------------------------------------------- testimonials */
/* Reproduced verbatim from the source site, with the source's attributions. */

export const TESTIMONIALS = [
  { quote: "At least 5 other companies said that they could not handle the job because our air handler was in the attic and the opening for our stairs was too small to take out the old handler and put in the new one. Maxcel Services' expert, Ken, laughed out loud about that. He said that it would be no problem. He did calculations and we solved the problem with a high-efficiency unit. Ken was the estimator and led the installation team. Everyone on the team was hardworking and respectful. They installed the system, cleaned it up well, and were a pleasure to have in our home. The system is working great and has been very energy efficient. I would recommend this company without hesitation!", who: 'Patrice K., Client', ctx: 'HVAC installation' },
  { quote: 'Best service in Washington D.C. They are extremely professional with a reasonable price. I am happy with the newly installed unit and appreciate the high-quality work done. I highly recommend this company to everyone.', who: 'Client, AC Installation', ctx: 'Cooling installation' },
  { quote: 'The young man arrived on time! He was very courteous and knowledgeable!', who: 'Client, Heat Pump Repair', ctx: 'Heat pump repair' },
  { quote: 'Great service! My AC failed last night, they came out this morning and repaired it. The technician was knowledgeable and professional, was able to fix it same day. Happy with the service and highly recommend them.', who: 'Client, AC Emergency', ctx: 'Emergency cooling' },
  { quote: 'Great service! We had this company come out to repair our air conditioning system in the office and they were very quick to respond. The technician was very professional and knowledgeable, he answered all our questions and was truly helpful. I would definitely recommend!', who: 'Client, Commercial AC', ctx: 'Commercial cooling' },
];

/* ----------------------------------------------------------- case studies */

export const CASE_STUDIES = [
  {
    num: '01', cat: 'HVAC', title: 'Attic air handler replacement where others said no',
    challenge: 'Multiple companies declined the job because the air handler was in the attic and the stair opening was too small for a standard swap.',
    did: 'Maxcel estimator Ken calculated a workable path, led the install team, and fitted a high-efficiency unit that could be installed in the constrained space.',
    result: 'The system was installed, cleaned up carefully, and has been energy efficient in the home. The customer recommended Maxcel without hesitation.',
    who: 'Patrice K., Client', service: 'hvac',
  },
  {
    num: '02', cat: 'Cooling', title: 'Same-day AC repair after an overnight failure',
    challenge: 'A homeowner lost air conditioning overnight and needed help the next morning.',
    did: 'Maxcel dispatched a technician who diagnosed and repaired the system the same day.',
    result: 'Cooling was restored quickly. The customer highlighted professionalism and recommended the team.',
    who: 'Client, AC Emergency', service: 'cooling',
  },
  {
    num: '03', cat: 'Cooling', title: 'New AC installation in Washington, D.C.',
    challenge: 'A D.C. homeowner needed a new cooling unit installed with clear pricing and quality workmanship.',
    did: 'Maxcel handled the installation with upfront professionalism and attention to work quality.',
    result: 'The customer was happy with the newly installed unit and recommended Maxcel across Washington, D.C.',
    who: 'Client, AC Installation', service: 'cooling',
  },
  {
    num: '04', cat: 'Commercial', title: 'Office air conditioning repair with fast response',
    challenge: 'A business needed air conditioning repaired so the office could stay productive.',
    did: 'Maxcel responded quickly, answered questions clearly, and completed the repair with a knowledgeable technician.',
    result: 'The office system was restored. The customer said they would definitely recommend Maxcel.',
    who: 'Client, Commercial AC', service: 'government',
  },
];

/* ------------------------------------------------------- the maxcel standard */

export const STANDARD = [
  ['01', 'Before we arrive', [
    ['Appointment confirmation', 'You receive clear confirmation of timing and what to expect next.'],
    ['Communication', 'A Maxcel specialist stays available if details change before the visit.'],
    ['Technician readiness', 'Your technician arrives prepared to diagnose and explain the issue.'],
  ]],
  ['02', 'When we arrive', [
    ['Professional identification', 'You know who is at your door and why they are there.'],
    ['Respect for the home', 'We treat your space carefully from the moment we step inside.'],
    ['Clear introduction', 'We confirm the concern you reported and outline how the visit will proceed.'],
  ]],
  ['03', 'Before work', [
    ['Explain findings', 'You get a plain-language explanation of what we found.'],
    ['Explain options', 'Repair, replacement, or next-step choices are presented clearly when relevant.'],
    ['Explain pricing', 'Flat-rate, upfront pricing comes before work begins. You approve first.'],
  ]],
  ['04', 'During work', [
    ['Clean workspace', 'We work carefully and keep the job area as orderly as the task allows.'],
    ['Professional conduct', 'Licensed technicians focused on doing the job right the first time.'],
    ['Ongoing communication', 'If scope changes, we pause and explain before continuing.'],
  ]],
  ['05', 'After work', [
    ['Completed work explained', 'You leave knowing what was done and why it mattered.'],
    ['Documentation', 'Key details and next steps are shared so nothing feels unclear.'],
    ['Maintenance recommendations', 'When helpful, we suggest proactive care to reduce future surprises.'],
  ]],
];

export const KNOW_BEFORE = [
  ['How service works', 'You tell us what is wrong, we confirm, a technician arrives, options are explained, and you approve before work starts.'],
  ['How pricing works', 'We use flat-rate, upfront pricing. You approve the price before work begins.'],
  ['What diagnostics mean', 'A technician evaluates the issue on site. Online tools on this website are for routing and education only, not a diagnosis.'],
  ['If the scope changes', 'We stop, explain, and get your approval before moving into additional work.'],
];

export const WHY_MAXCEL = [
  ['One Trusted Team', 'HVAC, plumbing, and electrical expertise under one roof.'],
  ['Local DMV Service', 'Built around the needs of homeowners in DC, Maryland, and Virginia.'],
  ['Professional Technicians', 'Friendly, trained professionals who respect your home.'],
  ['Straightforward Service', 'Clear communication and professional recommendations. No surprises.'],
  ['Easy Scheduling', 'Call or book online whenever it is convenient for you. Open 24/7.'],
  ['Senior & Military Care', '15% off repairs for seniors, military, students, and government (not for full system replacement).'],
];

export const BRANDS = ['Carrier', 'Trane', 'Lennox', 'Rheem', 'Goodman', 'Bryant', 'American Standard'];

/* ------------------------------------------------------- resource guides */

export const RESOURCE_GUIDES = [
  ['Start here', 'Homeowner systems guide', 'How air, water, and power work together in a DMV home.', '/tools/'],
  ['Air systems', 'HVAC guide', 'Heating, cooling, and airflow basics for year-round comfort.', '/services/hvac/'],
  ['Summer readiness', 'Cooling guide', 'What to watch when AC struggles in DMV heat and humidity.', '/blog/ac-efficiency-dmv-summer/'],
  ['Winter readiness', 'Heating guide', 'Furnace and heat pump basics when cold weather hits.', '/blog/heat-pump-winter-tips/'],
  ['Water systems', 'Plumbing guide', 'Leaks, drains, and water heaters without dangerous DIY.', '/guides/plumbing-cost/'],
  ['Power systems', 'Electrical guide', 'When to stop DIY and call a licensed electrician.', '/guides/electrical-cost/'],
  ['Air you breathe', 'Indoor air quality guide', 'Humidity, filtration, and cleaner air in sealed DMV homes.', '/blog/indoor-air-quality-guide/'],
  ['Stay ahead', 'Maintenance guide', 'Why planned care beats waiting for a breakdown.', '/blog/maintenance-contract-savings/'],
];

/* ------------------------------------------------------------ navigation */

export const NAV = [
  {
    label: 'Services', href: '/services/',
    panels: [
      { title: 'Comfort systems', items: SERVICES.filter((s) => s.group === 'Comfort systems') },
      { title: 'Home systems', items: SERVICES.filter((s) => s.group === 'Home systems') },
      {
        title: 'Also available',
        items: SERVICES.filter((s) => s.group === 'Commercial & government'),
        links: [['/emergency/', '24/7 Emergency'], ['/membership/', 'Membership plan'], ['/services/', 'All services']],
      },
    ],
  },
  {
    label: 'Service areas', href: '/locations/',
    panels: [
      { title: 'Regions', links: LOCATIONS.map((l) => [`/locations/${l.slug}/`, l.name]).concat([['/locations/', 'All service areas']]) },
      { title: 'Coverage', links: [['/licensing/', 'Licensing & insurance'], ['/standard/', 'The Maxcel standard'], ['/contact/', 'Confirm my address']] },
    ],
  },
  {
    label: 'Resources', href: '/resources/',
    panels: [
      { title: 'Learn', links: [['/blog/', 'Blog'], ['/faq/', 'FAQ'], ['/resources/', 'Homeowner guides'], ['/tools/', 'Systems guide tool']] },
      { title: 'Cost guides', links: GUIDES.map((g) => [`/guides/${g.slug}/`, g.eyebrow.replace('Cost guide · ', '') + ' costs']) },
      { title: 'Proof', links: [['/case-studies/', 'Case studies'], ['/about/', 'Why Maxcel'], ['/careers/', 'Careers']] },
    ],
  },
  { label: 'Deals', href: '/deals/' },
  { label: 'Membership', href: '/membership/' },
  { label: 'Financing', href: '/financing/' },
  { label: 'Contact', href: '/contact/' },
];
