# Maxcel Services

Static website for Maxcel Services — HVAC, plumbing and electrical across
Washington, D.C., Maryland and Northern Virginia.

## Stack

Vanilla HTML, CSS and JavaScript. No framework and no build step is required
to serve the site: every page is a committed static `.html` file, with
`index.html` as the entry point. `styles.css` and `app.js` are the only
shared assets.

## Editing content

The HTML is generated from a small Node script so the 45 pages stay
consistent. Content lives in one place:

```
generator/data.mjs        services, locations, guides, posts, FAQs, deals, copy
generator/layout.mjs      <head>, header, footer, form component
generator/blocks.mjs      reusable page sections
generator/pages-core.mjs  home, services, locations, guides, blog
generator/pages-misc.mjs  about, contact, book, emergency, company pages
```

Regenerate and verify:

```sh
node generator/build.mjs      # writes the static pages
node generator/validate.mjs   # links, images, forms, headings, a11y checks
```

`validate.mjs` fails on broken internal links, missing image files, missing
`alt`/`width`/`height`, pages without exactly one `<h1>`, unlabelled form
fields, and any form not pointing at the LeadrVision handler.

## Forms

Every form POSTs to the LeadrVision handler and works without JavaScript.
With JS enabled the submission is upgraded to `fetch()` against the same URL
and the confirmation renders inline; without it the visitor returns to the
page with `?submitted=1` and sees the same confirmation.

## Images

`images/source/` holds the photography carried over from the previous site,
re-encoded for the web (13.8 MB → 1.5 MB). Paths are referenced exactly as
committed.
