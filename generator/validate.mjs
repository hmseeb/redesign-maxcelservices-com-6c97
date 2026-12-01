import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warns = [];
const fail = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'generator' || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const files = await walk(ROOT);
const routes = new Set();
for (const f of files) {
  const rel = '/' + path.relative(ROOT, f).split(path.sep).join('/');
  routes.add(rel);
  if (rel.endsWith('/index.html')) routes.add(rel.replace(/index\.html$/, ''));
}

/* Routes the brief requires to exist */
const REQUIRED = [
  '/', '/services/', '/services/hvac/', '/services/cooling/', '/services/heating/',
  '/services/hvac-installation/', '/services/maintenance/', '/services/plumbing/',
  '/services/emergency-plumbing/', '/services/drain-sewer/', '/services/water-heaters/',
  '/services/electrical/', '/services/electrical-panel-upgrades/',
  '/services/indoor-air-quality/', '/services/refrigerator/', '/services/government/',
  '/locations/', '/locations/washington-dc/', '/locations/maryland/', '/locations/virginia/',
  '/guides/hvac-cost/', '/guides/plumbing-cost/', '/guides/electrical-cost/',
  '/blog/', '/blog/heat-pump-winter-tips/', '/blog/ac-efficiency-dmv-summer/',
  '/blog/indoor-air-quality-guide/', '/blog/maintenance-contract-savings/',
  '/blog/plumbing-emergency-checklist/', '/blog/government-facility-hvac/',
  '/deals/', '/membership/', '/financing/', '/about/', '/contact/', '/book/',
  '/emergency/', '/faq/', '/resources/', '/tools/', '/careers/', '/standard/',
  '/licensing/', '/case-studies/',
];
for (const r of REQUIRED) {
  if (!routes.has(r)) fail('ROUTES', `missing required route ${r}`);
}

const FORM_ACTION = 'https://vision.leadrai.com/api/forms/0ca4859fa35c1ea94948756c2efcb461';
let formCount = 0;

for (const file of files) {
  const rel = '/' + path.relative(ROOT, file).split(path.sep).join('/');
  const html = await readFile(file, 'utf8');

  /* ---- exactly one h1 */
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail(rel, `expected 1 <h1>, found ${h1s.length}`);

  /* ---- old domain must never appear */
  if (/maxcelservices\.com/.test(html.replace(/info@maxcelservices\.com/g, ''))) {
    fail(rel, 'references the old domain maxcelservices.com');
  }

  /* ---- internal links resolve */
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const href = m[1];
    if (href.startsWith('/images/') || href === '/favicon.svg' || href === '/styles.css'
      || href === '/app.js' || href === '/robots.txt') {
      if (!existsSync(path.join(ROOT, href.replace(/^\//, '')))) fail(rel, `asset 404: ${href}`);
      continue;
    }
    if (!routes.has(href)) fail(rel, `broken internal link: ${href}`);
  }

  /* ---- images: exist, alt, width, height, lazy below fold */
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = (tag.match(/src="([^"]+)"/) || [])[1];
    if (!src) { fail(rel, 'img without src'); continue; }
    if (!src.startsWith('/images/')) fail(rel, `img with non-local src: ${src}`);
    else if (!existsSync(path.join(ROOT, src.replace(/^\//, '')))) fail(rel, `img 404: ${src}`);
    const alt = tag.match(/alt="([^"]*)"/);
    if (!alt) fail(rel, `img missing alt: ${src}`);
    else if (!alt[1].trim()) fail(rel, `img empty alt: ${src}`);
    if (!/width="\d+"/.test(tag)) fail(rel, `img missing width: ${src}`);
    if (!/height="\d+"/.test(tag)) fail(rel, `img missing height: ${src}`);
  }

  /* ---- forms */
  for (const m of html.matchAll(/<form\b[\s\S]*?<\/form>/g)) {
    const f = m[0];
    formCount++;
    if (!f.includes(`action="${FORM_ACTION}"`)) fail(rel, 'form action is not the LeadrVision endpoint');
    if (!/method="POST"/i.test(f)) fail(rel, 'form is not method=POST');
    if (!/name="_form"\s+value="[^"]+"/.test(f)) fail(rel, 'form missing named _form hidden field');
    if (!/name="_page"/.test(f)) fail(rel, 'form missing _page hidden field');
    if (!/name="_gotcha"[^>]*style="display:none"/.test(f)) fail(rel, 'form missing honeypot _gotcha');
    if (!/name="name"/.test(f)) fail(rel, 'form missing name="name"');
    if (!/name="email"/.test(f)) fail(rel, 'form missing name="email"');
    if (!/name="phone"/.test(f)) fail(rel, 'form missing name="phone"');
    if (/type="file"/.test(f)) fail(rel, 'form contains a file upload');
    if (/mailto:/.test((f.match(/action="[^"]*"/) || [''])[0])) fail(rel, 'mailto form action');

    /* every visible field has a label */
    for (const fm of f.matchAll(/<(input|select|textarea)\b[^>]*>/g)) {
      const tag = fm[0];
      if (/type="(hidden)"/.test(tag)) continue;
      if (/name="_gotcha"/.test(tag)) continue;
      const id = (tag.match(/id="([^"]+)"/) || [])[1];
      if (!id) { fail(rel, `form control without id: ${tag.slice(0, 60)}`); continue; }
      if (!f.includes(`for="${id}"`)) fail(rel, `no <label for="${id}">`);
    }
  }

  /* ---- third-party form services */
  if (/formspree|netlify|emailjs|docs\.google\.com\/forms|getform\.io/i.test(html)) {
    fail(rel, 'third-party form service referenced');
  }

  /* ---- blog cards must not link to /contact */
  for (const m of html.matchAll(/<(a|li)[^>]*class="(pcard__link|bfeat)"[^>]*href="([^"]+)"/g)) {
    if (m[3].includes('/contact')) fail(rel, 'blog card links to /contact');
  }

  /* ---- meta */
  if (!/<meta name="description" content="[^"]{40,}"/.test(html)) fail(rel, 'missing/short meta description');
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(rel, 'missing title');
  if (!/<main id="main">/.test(html)) fail(rel, 'missing <main id="main">');
  if (!/rel="icon"/.test(html)) fail(rel, 'missing favicon link');

  /* ---- a tel: link must be present and reachable */
  if (!html.includes('href="tel:+17038660650"')) fail(rel, 'no click-to-call tel: link');

  /* ---- no other phone numbers displayed */
  const phones = html.match(/\(\d{3}\)\s?\d{3}-\d{4}/g) || [];
  for (const p of new Set(phones)) {
    if (p.replace(/\s/g, '') !== '(703)866-0650') fail(rel, `unexpected phone number displayed: ${p}`);
  }

  /* ---- unbalanced section/div sanity */
  const open = (html.match(/<div\b/g) || []).length;
  const close = (html.match(/<\/div>/g) || []).length;
  if (open !== close) fail(rel, `unbalanced <div>: ${open} open vs ${close} close`);
  const so = (html.match(/<section\b/g) || []).length;
  const sc = (html.match(/<\/section>/g) || []).length;
  if (so !== sc) fail(rel, `unbalanced <section>: ${so} open vs ${sc} close`);
  const ul = (html.match(/<ul\b/g) || []).length;
  const ulc = (html.match(/<\/ul>/g) || []).length;
  if (ul !== ulc) fail(rel, `unbalanced <ul>: ${ul} vs ${ulc}`);
}

/* ---- every source image is used somewhere */
const imgDir = path.join(ROOT, 'images', 'source');
const allHtml = (await Promise.all(files.map((f) => readFile(f, 'utf8')))).join('\n');
for (const f of await readdir(imgDir)) {
  if (!allHtml.includes(`/images/source/${f}`)) warn('IMAGES', `unused source image: ${f}`);
}

console.log(`Checked ${files.length} pages, ${formCount} forms.`);
if (warns.length) { console.log('\nWARNINGS:'); warns.forEach((w) => console.log('  ! ' + w)); }
if (errors.length) {
  console.log(`\n${errors.length} ERRORS:`);
  errors.slice(0, 60).forEach((e) => console.log('  x ' + e));
  process.exit(1);
}
console.log('\nAll checks passed.');
