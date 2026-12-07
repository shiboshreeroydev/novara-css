/*!
 * Novara JS v1.0.0 — vanilla, no dependencies. data-nv-* API.
 * Copyright (c) 2026 Shiboshree Roy / RoyTech USA — MIT License
 */
(function (global) {
  'use strict';
  var Novara = {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var THEME_KEY = 'novara-theme';

  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  function closest(el, sel) { return el ? el.closest(sel) : null; }

  /* ---- Theme ---- */
  function getStoredTheme() { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    $$('[data-nv-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(t === 'dark'));
      var icon = b.querySelector('.nv-theme-icon'); if (icon) icon.textContent = t === 'dark' ? '☀️' : '🌙';
    });
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
  }
  function initTheme() {
    var stored = getStoredTheme();
    var theme = stored || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(theme);
    $$('[data-nv-theme-toggle]').forEach(function (b) {
      on(b, 'click', function () {
        var cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    });
    $$('[data-nv-theme-set]').forEach(function (b) {
      on(b, 'click', function () { document.documentElement.setAttribute('data-nv-theme', b.getAttribute('data-nv-theme-set')); });
    });
  }

  /* ---- Modal ---- */
  var lastFocus = null;
  function openModal(id) {
    var m = document.getElementById(id); if (!m) return;
    lastFocus = document.activeElement;
    var bd = document.createElement('div'); bd.className = 'modal-backdrop'; bd.setAttribute('data-nv-backdrop', id);
    document.body.appendChild(bd);
    m.classList.add('show'); m.setAttribute('aria-modal', 'true'); document.body.style.overflow = 'hidden';
    var f = m.querySelector('[autofocus], .btn-close, .btn, input, [tabindex]'); if (f) f.focus();
  }
  function closeModal(m) {
    if (!m) return;
    m.classList.remove('show'); document.body.style.overflow = '';
    $$('.modal-backdrop').forEach(function (b) { b.remove(); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initModals() {
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-toggle="modal"]');
      if (t) { e.preventDefault(); openModal(t.getAttribute('data-nv-target')); return; }
      var d = closest(e.target, '[data-nv-dismiss="modal"]');
      if (d) closeModal(closest(d, '.modal'));
      if (e.target.classList && e.target.classList.contains('modal')) closeModal(e.target);
      if (e.target.classList && e.target.classList.contains('modal-backdrop')) closeModal(document.getElementById(e.target.getAttribute('data-nv-backdrop')));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        $$('.modal.show').forEach(closeModal);
        $$('.dropdown-menu.show').forEach(function (m) { m.classList.remove('show'); });
        $$('.offcanvas.show').forEach(function (o) { o.classList.remove('show'); });
        $$('.nv-tooltip.show').forEach(function (t) { t.classList.remove('show'); });
      }
    });
  }

  /* ---- Dropdown ---- */
  function initDropdowns() {
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-toggle="dropdown"]');
      if (t) {
        e.preventDefault(); e.stopPropagation();
        var menu = t.parentElement ? t.parentElement.querySelector('.dropdown-menu') : null;
        if (!menu) return;
        var wasOpen = menu.classList.contains('show');
        $$('.dropdown-menu.show').forEach(function (m) { m.classList.remove('show'); });
        $$('[data-nv-toggle="dropdown"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
        if (!wasOpen) { menu.classList.add('show'); t.setAttribute('aria-expanded', 'true'); }
        return;
      }
      if (!closest(e.target, '.dropdown-menu')) $$('.dropdown-menu.show').forEach(function (m) { m.classList.remove('show'); });
    });
  }

  /* ---- Collapse / Accordion ---- */
  function initCollapse() {
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-toggle="collapse"]');
      if (!t) return;
      e.preventDefault();
      var target = document.querySelector(t.getAttribute('data-nv-target')); if (!target) return;
      var expanded = t.getAttribute('aria-expanded') === 'true';
      var parent = t.getAttribute('data-nv-parent');
      if (parent) {
        $$(parent + ' .collapse.show').forEach(function (c) { c.classList.remove('show'); });
        $$(parent + ' [data-nv-toggle="collapse"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      }
      target.classList.toggle('show', !expanded);
      t.setAttribute('aria-expanded', String(!expanded));
    });
  }

  /* ---- Offcanvas ---- */
  function initOffcanvas() {
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-toggle="offcanvas"]');
      if (t) { e.preventDefault(); var oc = document.querySelector(t.getAttribute('data-nv-target')); if (oc) oc.classList.add('show'); return; }
      var d = closest(e.target, '[data-nv-dismiss="offcanvas"]');
      if (d) { var o = closest(d, '.offcanvas'); if (o) o.classList.remove('show'); }
    });
  }

  /* ---- Toast ---- */
  function toast(message, type, ms) {
    var wrap = $('.toast-container'); if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-container top-end'; document.body.appendChild(wrap); }
    var el = document.createElement('div'); el.className = 'toast' + (type ? ' toast-' + type : '');
    el.setAttribute('role', 'status');
    el.innerHTML = '<span></span><button type="button" class="btn-close" aria-label="Close"></button>';
    el.querySelector('span').textContent = message;
    el.querySelector('.btn-close').addEventListener('click', function () { el.remove(); });
    wrap.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, ms || 4000);
    return el;
  }
  function initToasts() {
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-toggle="toast"]');
      if (!t) return;
      var target = document.querySelector(t.getAttribute('data-nv-target'));
      if (target) { target.classList.add('show'); setTimeout(function () { target.classList.remove('show'); }, 4000); return; }
      toast(t.getAttribute('data-nv-message') || 'Done.', t.getAttribute('data-nv-toast-type') || '');
    });
    $$('[data-nv-dismiss="toast"]').forEach(function (b) { on(b, 'click', function () { var t = closest(b, '.toast'); if (t) t.remove(); }); });
  }

  /* ---- Tabs ---- */
  function initTabs() {
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-tab]');
      if (!t) return;
      e.preventDefault();
      var pane = document.querySelector(t.getAttribute('data-nv-tab')); if (!pane) return;
      var group = t.closest('[data-nv-tabs]') || document;
      $$('[data-nv-tab]', group).forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      t.classList.add('active'); t.setAttribute('aria-selected', 'true');
      $$('.tab-pane', pane.parentElement).forEach(function (p) { p.classList.remove('active'); });
      pane.classList.add('active');
    });
  }

  /* ---- Tooltip / Popover ---- */
  var tipEl = null;
  function initTooltips() {
    document.addEventListener('mouseover', function (e) {
      var t = closest(e.target, '[data-nv-tooltip]');
      if (!t || tipEl) return;
      tipEl = document.createElement('div'); tipEl.className = 'nv-tooltip'; tipEl.textContent = t.getAttribute('data-nv-tooltip');
      document.body.appendChild(tipEl);
      var r = t.getBoundingClientRect();
      tipEl.style.left = (r.left + window.scrollX + r.width / 2 - tipEl.offsetWidth / 2) + 'px';
      tipEl.style.top = (r.top + window.scrollY - tipEl.offsetHeight - 8) + 'px';
      requestAnimationFrame(function () { if (tipEl) tipEl.classList.add('show'); });
    });
    document.addEventListener('mouseout', function (e) {
      if (closest(e.target, '[data-nv-tooltip]') && tipEl) { tipEl.remove(); tipEl = null; }
    });
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-toggle="popover"]');
      if (!t) { $$('.popover').forEach(function (p) { p.remove(); }); return; }
      e.preventDefault();
      var old = $('.popover'); if (old) { old.remove(); return; }
      var p = document.createElement('div'); p.className = 'popover';
      p.innerHTML = '<div class="popover-header"></div><div class="popover-body"></div>';
      p.querySelector('.popover-header').textContent = t.getAttribute('data-nv-title') || 'Popover';
      p.querySelector('.popover-body').textContent = t.getAttribute('data-nv-content') || '';
      document.body.appendChild(p);
      var r = t.getBoundingClientRect();
      p.style.left = (r.left + window.scrollX) + 'px'; p.style.top = (r.bottom + window.scrollY + 8) + 'px';
    });
  }

  /* ---- Carousel ---- */
  function initCarousels() {
    $$('[data-nv-carousel]').forEach(function (car) {
      var items = $$('.carousel-item', car); if (!items.length) return;
      var idx = 0, timer = null;
      var indicators = $$('.carousel-indicators button', car);
      function go(n) {
        idx = (n + items.length) % items.length;
        items.forEach(function (it, i) { it.classList.toggle('active', i === idx); });
        indicators.forEach(function (b, i) { b.classList.toggle('active', i === idx); });
      }
      function play() { if (car.getAttribute('data-nv-autoplay') !== 'false') timer = setInterval(function () { go(idx + 1); }, parseInt(car.getAttribute('data-nv-interval') || '5000', 10)); }
      function stop() { if (timer) clearInterval(timer); }
      $$('[data-nv-slide="prev"]', car).forEach(function (b) { on(b, 'click', function () { stop(); go(idx - 1); play(); }); });
      $$('[data-nv-slide="next"]', car).forEach(function (b) { on(b, 'click', function () { stop(); go(idx + 1); play(); }); });
      indicators.forEach(function (b, i) { on(b, 'click', function () { stop(); go(i); play(); }); });
      on(car, 'mouseenter', stop); on(car, 'mouseleave', play);
      go(0); play();
      car._novaraGo = go;
    });
  }

  /* ---- Navbar toggler / dismiss / copy / scrollspy ---- */
  function initMisc() {
    document.addEventListener('click', function (e) {
      var t = closest(e.target, '[data-nv-toggle="navbar"]');
      if (t) { var c = document.querySelector(t.getAttribute('data-nv-target')); if (c) { c.classList.toggle('show'); t.setAttribute('aria-expanded', String(c.classList.contains('show'))); } return; }
      var d = closest(e.target, '[data-nv-dismiss="alert"]');
      if (d) { var a = closest(d, '.alert'); if (a) a.remove(); return; }
      var cp = closest(e.target, '[data-nv-copy]');
      if (cp) {
        var sel = cp.getAttribute('data-nv-copy'); var src = sel ? document.querySelector(sel) : cp.closest('div').querySelector('code, pre');
        var text = src ? src.innerText : '';
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast('Copied to clipboard.', 'success', 2000); });
        cp.textContent = 'Copied ✓'; setTimeout(function () { cp.textContent = 'Copy'; }, 1500);
      }
    });
    // Scrollspy: highlight nav link whose section is in view
    var spyLinks = $$('[data-nv-spy] a[href^="#"]');
    if (spyLinks.length && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            spyLinks.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id); });
          }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      spyLinks.forEach(function (l) { var s = document.querySelector(l.getAttribute('href')); if (s) obs.observe(s); });
    }
  }

  function init() { initTheme(); initModals(); initDropdowns(); initCollapse(); initOffcanvas(); initToasts(); initTabs(); initTooltips(); initCarousels(); initMisc(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  Novara.version = '1.0.0';
  Novara.toast = toast; Novara.openModal = openModal; Novara.closeModal = closeModal; Novara.applyTheme = applyTheme;
  global.Novara = Novara;
})(typeof window !== 'undefined' ? window : this);
