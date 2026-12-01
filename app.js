/* Maxcel Services — progressive enhancement only.
   Everything on this site works with JavaScript disabled. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ------------------------------------------------------ sticky header */

  var head = $('#site-head');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------- desktop menus */

  var menuItems = $$('.nav__item--has-menu');

  function closeMenus(except) {
    menuItems.forEach(function (li) {
      if (li === except) return;
      var btn = $('.nav__btn', li);
      var panel = $('.mm', li);
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (panel) panel.hidden = true;
    });
  }

  menuItems.forEach(function (li) {
    var btn = $('.nav__btn', li);
    var panel = $('.mm', li);
    if (!btn || !panel) return;

    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      closeMenus(li);
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });

    li.addEventListener('mouseenter', function () {
      if (window.matchMedia('(min-width: 1000px)').matches) {
        closeMenus(li);
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
    li.addEventListener('mouseleave', function () {
      if (window.matchMedia('(min-width: 1000px)').matches) {
        btn.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item--has-menu')) closeMenus(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMenus(null);
      if (drawer && !drawer.hidden) toggleDrawer(false);
    }
  });

  /* -------------------------------------------------------- mobile drawer */

  var burger = $('.burger');
  var drawer = $('#drawer');

  function toggleDrawer(open) {
    if (!drawer || !burger) return;
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('is-locked', open);
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () {
      toggleDrawer(drawer.hidden);
    });
    $$('.drawer__toggle', drawer).forEach(function (btn) {
      var sub = document.getElementById(btn.getAttribute('aria-controls'));
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        if (sub) sub.hidden = open;
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1000 && !drawer.hidden) toggleDrawer(false);
    });
  }

  /* ------------------------------------------------------- symptom router */

  var symps = $$('[data-symptom]');
  if (symps.length) {
    var panels = $$('.router__panel');
    symps.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-symptom');
        symps.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-panel') !== id;
        });
      });
    });
  }

  /* ------------------------------------------------------------ tools quiz */

  var quiz = $('[data-quiz]');
  if (quiz) {
    var answers = {};
    var labels = {
      size: { small: 'Under 1,500 sq ft', mid: '1,500 to 2,500 sq ft', large: 'Over 2,500 sq ft' },
      need: { hvac: 'Heating or cooling', plumbing: 'Plumbing or water heater', electrical: 'Electrical or panel', unsure: 'Not sure yet' }
    };
    var routes = {
      hvac: ['/services/hvac/', 'HVAC Services', 'Heating, cooling and airflow handled by one licensed team. A technician confirms what your home needs on site.'],
      plumbing: ['/services/plumbing/', 'Plumbing Services', 'Leaks, drains, water heaters and fixtures. Emergency plumbing is available 24/7 with no after-hours surcharge.'],
      electrical: ['/services/electrical/', 'Electrical Services', 'Panel upgrades, wiring, circuits and safety inspections by licensed electricians.'],
      unsure: ['/contact/', 'Talk to a specialist', "You do not need the technical name for the problem. Describe what you are noticing and we will route it from there."]
    };

    var out = $('[data-quiz-out]');
    var actions = $('[data-quiz-actions]');
    var link = $('[data-quiz-link]');
    var count = $('[data-quiz-count]');

    $$('.qopt', quiz).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = btn.getAttribute('data-q');
        var v = btn.getAttribute('data-v');
        answers[q] = v;
        $$('.qopt[data-q="' + q + '"]', quiz).forEach(function (b) {
          b.classList.toggle('is-on', b === btn);
        });
        var sum = $('[data-sum="' + q + '"]', quiz);
        if (sum) sum.textContent = labels[q][v];
        if (count) count.textContent = String(Object.keys(answers).length);

        if (answers.size && answers.need) {
          var r = routes[answers.need];
          $('.quiz__out-h', out).textContent = r[1];
          $('.quiz__out-d', out).textContent = r[2];
          if (link) { link.setAttribute('href', r[0]); link.textContent = 'Go to ' + r[1]; }
          if (actions) actions.hidden = false;
        }
      });
    });
  }

  /* ------------------------------------------------------------------ forms */

  var submitted = new URLSearchParams(window.location.search).has('submitted');

  $$('[data-page-field]').forEach(function (input) {
    input.value = window.location.href;
  });

  function showSuccess(card) {
    var ok = $('[data-form-success]', card);
    var err = $('[data-form-error]', card);
    if (err) err.hidden = true;
    if (ok) {
      ok.hidden = false;
      ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      ok.setAttribute('tabindex', '-1');
      ok.focus({ preventScroll: true });
    }
  }

  $$('.formcard').forEach(function (card) {
    var formEl = $('form[data-lv-form]', card);
    if (!formEl) return;

    /* Plain (no-JS) submissions come back with ?submitted=1 */
    if (submitted) {
      showSuccess(card);
      formEl.reset();
      $$('[data-page-field]', formEl).forEach(function (i) { i.value = window.location.href; });
    }

    var fields = $$('input[required], select[required], textarea[required]', formEl);

    function validate(field) {
      var wrap = field.closest('.field');
      if (!wrap) return true;
      var existing = $('.field__err', wrap);
      var valid = field.checkValidity();
      field.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (valid) {
        if (existing) existing.remove();
        field.removeAttribute('aria-describedby');
      } else if (!existing) {
        var msg = document.createElement('span');
        msg.className = 'field__err';
        msg.id = field.id + '-err';
        msg.textContent = field.validity.valueMissing
          ? 'Please fill this in so we can reply.'
          : 'Please check this looks right.';
        wrap.appendChild(msg);
        field.setAttribute('aria-describedby', msg.id);
      }
      return valid;
    }

    fields.forEach(function (f) {
      f.addEventListener('blur', function () { validate(f); });
      f.addEventListener('input', function () {
        if (f.getAttribute('aria-invalid') === 'true') validate(f);
      });
    });

    formEl.addEventListener('submit', function (e) {
      var allValid = fields.map(validate).every(Boolean);
      if (!allValid) {
        e.preventDefault();
        var bad = $('[aria-invalid="true"]', formEl);
        if (bad) bad.focus();
        return;
      }

      /* Enhance with fetch; falls back to the native POST if it fails. */
      if (!window.fetch) return;
      e.preventDefault();

      var btn = $('button[type="submit"]', formEl);
      var original = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

      var payload = {};
      new FormData(formEl).forEach(function (v, k) { payload[k] = v; });
      payload._page = window.location.href;

      fetch(formEl.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.ok ? res.json().catch(function () { return { ok: true }; })
            : Promise.reject(new Error('bad status'));
        })
        .then(function (data) {
          if (data && data.ok === false) throw new Error('rejected');
          showSuccess(card);
          formEl.reset();
          $$('[data-page-field]', formEl).forEach(function (i) { i.value = window.location.href; });
        })
        .catch(function () {
          var err = $('[data-form-error]', card);
          if (err) { err.hidden = false; err.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        })
        .finally(function () {
          if (btn) { btn.disabled = false; btn.textContent = original; }
        });
    });
  });
})();
