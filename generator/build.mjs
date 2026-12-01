import { mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SERVICES, LOCATIONS, GUIDES, POSTS, BIZ } from './data.mjs';
import { head, header, footer } from './layout.mjs';
import * as core from './pages-core.mjs';
import * as misc from './pages-misc.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ------------------------------------------------------------- registry */

const pages = [];
const add = (p, title, description, body) => pages.push({ p, title, description, body });

add('/', 'Maxcel Services | 24/7 HVAC, Plumbing & Electrical in DC, Maryland & Northern Virginia',
  'Licensed HVAC, plumbing and electrical repair, installation and maintenance across Washington D.C., Maryland and Northern Virginia. Open 24/7 with upfront flat-rate pricing. Call (703) 866-0650.',
  core.home());

add('/services/', 'Services',
  'HVAC, cooling, heating, plumbing, electrical, indoor air quality, refrigerator, maintenance and government services from licensed Maxcel technicians across the DMV.',
  core.servicesIndex());

for (const s of SERVICES) {
  add(`/services/${s.slug}/`, s.name,
    `${s.tagline} ${s.intro}`.slice(0, 180),
    core.servicePage(s));
}

add('/locations/', 'Service areas',
  'Maxcel Services covers core DMV neighborhoods across Washington D.C., Maryland and Northern Virginia, 24 hours a day. Confirm coverage for your address.',
  core.locationsIndex());

for (const l of LOCATIONS) {
  add(`/locations/${l.slug}/`, `${l.name} HVAC, plumbing & electrical`,
    `Licensed 24/7 HVAC, plumbing and electrical service across ${l.name}: ${l.areas.slice(0, 4).join(', ')} and more. Flat-rate pricing approved before work starts.`,
    core.locationPage(l));
}

for (const g of GUIDES) {
  add(`/guides/${g.slug}/`, g.title, g.summary, core.guidePage(g));
}

add('/blog/', 'Blog',
  'Seasonal HVAC, plumbing, electrical and air quality tips from Maxcel Services technicians across Washington D.C., Maryland and Northern Virginia.',
  core.blogIndex());

for (const p of POSTS) {
  add(`/blog/${p.slug}/`, p.title, p.summary, core.postPage(p));
}

add('/about/', 'Why Maxcel',
  'Maxcel Services is a full-service heating, air conditioning, ventilation, indoor air quality, plumbing and electrical company serving Washington DC, Maryland and Virginia.',
  misc.about());
add('/contact/', 'Contact',
  'Call Maxcel Services on (703) 866-0650 — a real person answers day or night — or send a request and a specialist follows up, usually within the hour.',
  misc.contact());
add('/book/', 'Request an estimate',
  'Request an estimate from Maxcel Services. A specialist confirms coverage, timing and next steps, with flat-rate pricing approved by you before work begins.',
  misc.book());
add('/emergency/', '24/7 Emergency Service',
  'No heat, no cooling, an active leak or a breaker that will not reset? A live Maxcel team member answers day or night across DC, Maryland and Virginia.',
  misc.emergency());
add('/deals/', 'Money-Saving Offers & Coupons',
  'Current Maxcel Services HVAC offers: $79 maintenance checkup, $30 off any HVAC repair, $350 off a complete system installed, and 15% off for government, military, seniors and students.',
  misc.deals());
add('/membership/', 'Membership Plan',
  'A Maxcel membership plan gives priority scheduling, seasonal tune-ups, discounted repairs and fewer surprises across every DMV season.',
  misc.membership());
add('/financing/', 'Financing',
  'Special financing available for up to 60 months on qualifying Carrier heating and cooling systems. Terms, lender and eligibility confirmed with a Maxcel specialist.',
  misc.financing());
add('/faq/', 'FAQ',
  'Answers on 24/7 emergency service, service areas, flat-rate pricing, same-day appointments, licensing and financing from Maxcel Services.',
  misc.faq());
add('/resources/', 'Resources',
  'Homeowner guides, cost guides and FAQs on HVAC, plumbing, electrical and indoor air quality from Maxcel Services across the DMV.',
  misc.resources());
add('/tools/', 'Home Systems Guide',
  'Answer two quick questions and we point you toward the Maxcel service path that fits what you are dealing with today. Educational routing only.',
  misc.tools());
add('/careers/', 'Careers',
  'Maxcel Services is growing across the DMV and looking for technicians, apprentices and support staff who take pride in careful work.',
  misc.careers());
add('/standard/', 'The Maxcel Standard',
  'The standard Maxcel holds itself to on every visit: before we arrive, when we arrive, before work, during work and after work.',
  misc.standard());
add('/licensing/', 'Licensing & Insurance',
  'How Maxcel Services stays accountable for HVAC, plumbing and electrical work across the DMV, and how to request credential details for your project.',
  misc.licensing());
add('/case-studies/', 'Case Studies',
  'Real Maxcel Services projects from customer feedback: the problem, what our team did, and how it turned out across the DMV.',
  misc.caseStudies());
add('/404.html', 'Page not found',
  'That page is not here. Browse Maxcel services or call (703) 866-0650 — we answer 24/7 across the DMV.',
  misc.notFound());

/* ------------------------------------------------------------- emitters */

function render({ p, title, description, body }) {
  return head({ title, description, path: p }) + header(p) + body + footer();
}

function outPath(p) {
  if (p === '/') return path.join(ROOT, 'index.html');
  if (p.endsWith('.html')) return path.join(ROOT, p.replace(/^\//, ''));
  return path.join(ROOT, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
}

/* ------------------------------------------------------------- run */

const seen = new Set();
for (const page of pages) {
  if (seen.has(page.p)) throw new Error(`Duplicate route: ${page.p}`);
  seen.add(page.p);
}

// clean previously generated directories so removed routes don't linger
for (const dir of ['services', 'locations', 'guides', 'blog', 'about', 'contact', 'book',
  'emergency', 'deals', 'membership', 'financing', 'faq', 'resources', 'tools', 'careers',
  'standard', 'licensing', 'case-studies']) {
  const d = path.join(ROOT, dir);
  if (existsSync(d)) await rm(d, { recursive: true, force: true });
}

let bytes = 0;
for (const page of pages) {
  const file = outPath(page.p);
  await mkdir(path.dirname(file), { recursive: true });
  const html = render(page);
  bytes += Buffer.byteLength(html);
  await writeFile(file, html, 'utf8');
}

/* robots.txt — no sitemap, the production domain is not attached yet */
await writeFile(path.join(ROOT, 'robots.txt'), 'User-agent: *\nAllow: /\n', 'utf8');

console.log(`Built ${pages.length} pages (${Math.round(bytes / 1024)} KB of HTML).`);
for (const p of pages) console.log('  ' + p.p);
