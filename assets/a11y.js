/* ==========================================================================
   a11y.js: accessibility menu for every page.
   Load in <head>, right after assets/a11y.css:
     <link rel="stylesheet" href="assets/a11y.css" />
     <script src="assets/a11y.js"></script>
   1. Applies saved settings to <html> at once, before the page is painted.
   2. On DOMContentLoaded builds the skip link, the floating button and the panel.
   3. Settings are saved in localStorage ("a11ySettings") and carry across
      pages and across the light and dark versions of the site.
   Text size reuses the page's own zoom (applyZoom, ZOOM_STEPS, "zoomIdx"),
   so the menu and the + / − control in the navigation bar stay in step.
   ========================================================================== */
(function () {
  'use strict';

  var STORE_KEY = 'a11ySettings';
  var ROOT = document.documentElement;

  // Toggle settings and the class each one puts on <html>
  var TOGGLES = {
    readableFont: 'a11y-readable-font',
    spacing: 'a11y-spacing',
    links: 'a11y-links',
    headings: 'a11y-headings',
    stopMotion: 'a11y-stop-motion',
    bigCursor: 'a11y-big-cursor',
    focus: 'a11y-focus',
    guide: 'a11y-guide'
  };
  // Color modes: only one at a time
  var CONTRASTS = { dark: 'a11y-contrast-dark', light: 'a11y-contrast-light', gray: 'a11y-grayscale' };

  // Same steps as the pages' own zoom control. Index 1 (88%) is the site default.
  var FALLBACK_STEPS = [75, 88, 100, 113, 130];
  var FALLBACK_DEFAULT_IDX = 1;

  var L = {
    he: {
      dir: 'rtl',
      open: 'פתיחת תפריט נגישות', title: 'תפריט נגישות', close: 'סגירת תפריט הנגישות',
      secSize: 'גודל טקסט', dec: 'הקטנת טקסט', inc: 'הגדלת טקסט', sizeNote: 'אפשר גם Ctrl ו־+ במקלדת',
      secColor: 'ניגודיות וצבעים',
      contrastDark: 'ניגודיות כהה', contrastLight: 'ניגודיות בהירה', gray: 'גווני אפור',
      secRead: 'קריאות',
      readableFont: 'גופן קריא', spacing: 'ריווח טקסט', links: 'הדגשת קישורים', headings: 'הדגשת כותרות',
      secNav: 'ניווט ותנועה',
      stopMotion: 'עצירת אנימציות', bigCursor: 'סמן עכבר גדול', focus: 'הדגשת מיקוד', guide: 'מסכת קריאה',
      reset: 'איפוס הגדרות נגישות', statement: 'הצהרת נגישות', report: 'דיווח על בעיית נגישות',
      reportSubject: 'דיווח על בעיית נגישות באתר',
      skip: 'דילוג לתוכן הראשי',
      on: 'מופעל: ', off: 'כבוי: ', resetDone: 'כל הגדרות הנגישות אופסו', sizeNow: 'גודל טקסט: '
    },
    en: {
      dir: 'ltr',
      open: 'Open accessibility menu', title: 'Accessibility menu', close: 'Close accessibility menu',
      secSize: 'Text size', dec: 'Decrease text size', inc: 'Increase text size', sizeNote: 'Ctrl and + on the keyboard also work',
      secColor: 'Contrast and color',
      contrastDark: 'Dark contrast', contrastLight: 'Light contrast', gray: 'Grayscale',
      secRead: 'Readability',
      readableFont: 'Readable font', spacing: 'Text spacing', links: 'Highlight links', headings: 'Highlight headings',
      secNav: 'Navigation and motion',
      stopMotion: 'Stop animations', bigCursor: 'Large cursor', focus: 'Focus highlight', guide: 'Reading mask',
      reset: 'Reset accessibility settings', statement: 'Accessibility statement', report: 'Report an accessibility issue',
      reportSubject: 'Accessibility issue on the website',
      skip: 'Skip to main content',
      on: 'On: ', off: 'Off: ', resetDone: 'All accessibility settings were reset', sizeNow: 'Text size: '
    }
  };

  // ── Minimal line icons (24×24, stroke = currentColor) ──
  function icon(body, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (extra || '') + '>' + body + '</svg>';
  }
  var ICONS = {
    access: icon('<circle cx="12" cy="12" r="10.2"/><circle cx="12" cy="6.4" r="1.5" fill="currentColor" stroke="none"/><path d="M6.6 9.3 12 10.4l5.4-1.1"/><path d="M12 10.4v3.9"/><path d="M12 14.3 9.4 18.8M12 14.3l2.6 4.5"/>'),
    close: icon('<path d="M6 6l12 12M18 6 6 18"/>', ' stroke-width="2.2"'),
    check: icon('<path d="M5 12.5 10 17 19 7"/>', ' stroke-width="3"'),
    contrastDark: icon('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor"/>'),
    contrastLight: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>'),
    gray: icon('<path d="M12 3.2s6 6.4 6 10.8a6 6 0 0 1-12 0c0-4.4 6-10.8 6-10.8z"/><path d="M4 4l16 16"/>'),
    readableFont: icon('<path d="M3.5 18 8 6l4.5 12M5.2 13.8h5.6"/><path d="M15 12.2c.5-1 1.5-1.5 2.7-1.5 1.7 0 2.8 1 2.8 2.7V18M20.5 15.2c-2.6-.4-5.5.1-5.5 1.6 0 1.6 2.6 1.8 4.1.6"/>'),
    spacing: icon('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 4.5v15M2.4 6.4 4 4.5l1.6 1.9M2.4 17.6 4 19.5l1.6-1.9"/>'),
    links: icon('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    headings: icon('<path d="M6 5v14M16 5v14M6 12h10"/><path d="M19 19h2.5"/>'),
    stopMotion: icon('<circle cx="12" cy="12" r="8.5"/><path d="M10 9v6M14 9v6"/>'),
    bigCursor: icon('<path d="M6 3v15.5l4.2-4.2 2.9 6.4 2.8-1.3-2.9-6.3H19z"/>'),
    focus: icon('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><circle cx="12" cy="12" r="2.6"/>'),
    guide: icon('<rect x="3" y="9" width="18" height="6" rx="1.5"/><path d="M3 5h18M3 19h18" opacity="0.45"/>'),
    reset: icon('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 3.8v3.9h3.9"/>')
  };

  // ── Settings ──
  function defaults() {
    var s = { contrast: 'none' };
    Object.keys(TOGGLES).forEach(function (k) { s[k] = false; });
    return s;
  }

  function load() {
    var raw = localStorage.getItem(STORE_KEY);
    var s = defaults();
    if (raw === null) return s;
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      // Corrupt value: report it, drop it, and start from defaults
      console.error('a11y.js: saved settings are not valid JSON and were reset.', raw, err);
      localStorage.removeItem(STORE_KEY);
      return s;
    }
    if (!parsed || typeof parsed !== 'object') {
      console.error('a11y.js: saved settings have an unexpected shape and were reset.', parsed);
      localStorage.removeItem(STORE_KEY);
      return s;
    }
    if (parsed.contrast === 'none' || Object.prototype.hasOwnProperty.call(CONTRASTS, parsed.contrast)) s.contrast = parsed.contrast;
    Object.keys(TOGGLES).forEach(function (k) { s[k] = parsed[k] === true; });
    return s;
  }

  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

  function isDefault() {
    if (state.contrast !== 'none') return false;
    return Object.keys(TOGGLES).every(function (k) { return !state[k]; });
  }

  function applyClasses() {
    Object.keys(TOGGLES).forEach(function (k) { ROOT.classList.toggle(TOGGLES[k], state[k]); });
    Object.keys(CONTRASTS).forEach(function (k) { ROOT.classList.toggle(CONTRASTS[k], state.contrast === k); });
  }

  var state = load();
  applyClasses(); // runs in <head>: no flash of unadjusted content

  // ── Text size, shared with the page's own zoom control ──
  // Pages with a zoom control define applyZoom, ZOOM_STEPS and currentZoomIdx globally.
  function pageZoom() {
    if (typeof window.applyZoom !== 'function') return null;
    if (typeof ZOOM_STEPS === 'undefined' || typeof currentZoomIdx === 'undefined') {
      throw new Error('a11y.js: applyZoom exists but ZOOM_STEPS or currentZoomIdx is missing.');
    }
    return {
      steps: ZOOM_STEPS,
      get: function () { return currentZoomIdx; },
      set: function (i) { window.applyZoom(i); }
    };
  }

  // Pages without a zoom control (the accessibility statement) scale the root font
  // relative to the site default, so the same step looks the same across pages.
  var fallbackIdx = null;
  function fallbackZoom() {
    if (fallbackIdx === null) {
      var saved = parseInt(localStorage.getItem('zoomIdx'), 10);
      fallbackIdx = isNaN(saved) ? FALLBACK_DEFAULT_IDX : Math.max(0, Math.min(FALLBACK_STEPS.length - 1, saved));
    }
    return {
      steps: FALLBACK_STEPS,
      get: function () { return fallbackIdx; },
      set: function (i) {
        fallbackIdx = Math.max(0, Math.min(FALLBACK_STEPS.length - 1, i));
        ROOT.style.fontSize = (FALLBACK_STEPS[fallbackIdx] / FALLBACK_STEPS[FALLBACK_DEFAULT_IDX] * 100) + '%';
        localStorage.setItem('zoomIdx', fallbackIdx);
      }
    };
  }

  function zoom() { return pageZoom() || fallbackZoom(); }

  // ── UI ──
  var ui = {};

  function lang() { return document.body.classList.contains('lang-en') ? 'en' : 'he'; }
  function t(key) {
    var v = L[lang()][key];
    if (v === undefined) throw new Error('a11y.js: missing label "' + key + '" for language ' + lang());
    return v;
  }

  function statementHref() {
    return ROOT.getAttribute('data-theme') === 'dark' ? 'accessibility.html' : 'accessibility-light.html';
  }

  function tile(key, group) {
    return '<button type="button" class="a11y-tile" data-key="' + key + '" data-group="' + group + '" aria-pressed="false">' +
      '<span class="a11y-check">' + ICONS.check + '</span>' + ICONS[key] + '<span data-a11y-i="' + key + '"></span></button>';
  }

  function build() {
    var root = document.createElement('div');
    root.className = 'a11y-ui';
    root.id = 'a11yRoot';
    root.innerHTML =
      '<button type="button" class="a11y-toggle" id="a11yToggle" aria-expanded="false" aria-controls="a11yPanel" aria-haspopup="dialog">' +
        ICONS.access + '<span class="a11y-badge" aria-hidden="true"></span><span class="a11y-sr" data-a11y-i="open"></span></button>' +
      '<div class="a11y-panel" id="a11yPanel" role="dialog" aria-modal="false" aria-labelledby="a11yTitle" hidden>' +
        '<div class="a11y-head">' +
          '<h2 class="a11y-title" id="a11yTitle" tabindex="-1">' + ICONS.access + '<span data-a11y-i="title"></span></h2>' +
          '<button type="button" class="a11y-close" id="a11yClose">' + ICONS.close + '<span class="a11y-sr" data-a11y-i="close"></span></button>' +
        '</div>' +
        '<div class="a11y-body">' +
          '<div class="a11y-section" role="group" aria-labelledby="a11ySecSize"><h3 class="a11y-section-title" id="a11ySecSize" data-a11y-i="secSize"></h3>' +
            '<div class="a11y-size">' +
              '<button type="button" id="a11yDec"><span aria-hidden="true">−</span><span class="a11y-sr" data-a11y-i="dec"></span></button>' +
              '<div class="a11y-size-value"><span id="a11ySizeValue" aria-hidden="true">100%</span><small data-a11y-i="sizeNote"></small></div>' +
              '<button type="button" id="a11yInc"><span aria-hidden="true">+</span><span class="a11y-sr" data-a11y-i="inc"></span></button>' +
            '</div></div>' +
          '<div class="a11y-section" role="group" aria-labelledby="a11ySecColor"><h3 class="a11y-section-title" id="a11ySecColor" data-a11y-i="secColor"></h3>' +
            '<div class="a11y-grid">' + tile('contrastDark', 'contrast') + tile('contrastLight', 'contrast') + tile('gray', 'contrast') + '</div></div>' +
          '<div class="a11y-section" role="group" aria-labelledby="a11ySecRead"><h3 class="a11y-section-title" id="a11ySecRead" data-a11y-i="secRead"></h3>' +
            '<div class="a11y-grid a11y-grid--rows">' + tile('readableFont', 'toggle') + tile('spacing', 'toggle') + tile('links', 'toggle') + tile('headings', 'toggle') + '</div></div>' +
          '<div class="a11y-section" role="group" aria-labelledby="a11ySecNav"><h3 class="a11y-section-title" id="a11ySecNav" data-a11y-i="secNav"></h3>' +
            '<div class="a11y-grid a11y-grid--rows">' + tile('stopMotion', 'toggle') + tile('bigCursor', 'toggle') + tile('focus', 'toggle') + tile('guide', 'toggle') + '</div></div>' +
          '<div class="a11y-foot">' +
            '<button type="button" class="a11y-reset" id="a11yReset">' + ICONS.reset + '<span data-a11y-i="reset"></span></button>' +
            '<div class="a11y-links"><a id="a11yStatement" data-a11y-i="statement"></a><a id="a11yReport" data-a11y-i="report"></a></div>' +
          '</div>' +
          '<p class="a11y-sr" id="a11yLive" aria-live="polite"></p>' +
        '</div>' +
      '</div>';
    // Early in the Tab order: right after the skip link, before the navigation
    document.body.insertBefore(root, document.body.firstChild);

    ui.root = root;
    ui.toggle = root.querySelector('#a11yToggle');
    ui.panel = root.querySelector('#a11yPanel');
    ui.title = root.querySelector('#a11yTitle');
    ui.live = root.querySelector('#a11yLive');
    ui.sizeValue = root.querySelector('#a11ySizeValue');
    ui.dec = root.querySelector('#a11yDec');
    ui.inc = root.querySelector('#a11yInc');

    ui.toggle.addEventListener('click', function () { if (ui.panel.hidden) openPanel(); else closePanel(true); });
    root.querySelector('#a11yClose').addEventListener('click', function () { closePanel(true); });
    ui.dec.addEventListener('click', function () { stepZoom(-1); });
    ui.inc.addEventListener('click', function () { stepZoom(+1); });
    root.querySelector('#a11yReset').addEventListener('click', resetAll);
    root.querySelectorAll('.a11y-tile').forEach(function (btn) {
      btn.addEventListener('click', function () { onTile(btn); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !ui.panel.hidden) { e.preventDefault(); closePanel(true); }
    });
    document.addEventListener('click', function (e) {
      if (!ui.panel.hidden && !root.contains(e.target)) closePanel(false);
    });

    relabel();
    new MutationObserver(relabel).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  function relabel() {
    var l = lang();
    ui.root.setAttribute('dir', L[l].dir);
    ui.root.setAttribute('lang', l);
    ui.root.setAttribute('data-lang', l);
    ui.root.querySelectorAll('[data-a11y-i]').forEach(function (el) { el.textContent = t(el.getAttribute('data-a11y-i')); });
    ui.toggle.setAttribute('title', t('title'));
    var statement = ui.root.querySelector('#a11yStatement');
    statement.href = statementHref();
    ui.root.querySelector('#a11yReport').href = 'mailto:info@litalefraim.com?subject=' + encodeURIComponent(t('reportSubject'));
    if (ui.skip) ui.skip.textContent = t('skip');
    syncUi();
  }

  function syncUi() {
    ui.root.querySelectorAll('.a11y-tile').forEach(function (btn) {
      var key = btn.getAttribute('data-key');
      var on = btn.getAttribute('data-group') === 'contrast' ? state.contrast === contrastOf(key) : state[key];
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    ui.toggle.classList.toggle('has-settings', !isDefault());
    syncZoom();
  }

  function syncZoom() {
    var z = zoom();
    var i = z.get();
    ui.sizeValue.textContent = z.steps[i] + '%';
    ui.dec.disabled = i <= 0;
    ui.inc.disabled = i >= z.steps.length - 1;
  }

  function contrastOf(key) {
    var map = { contrastDark: 'dark', contrastLight: 'light', gray: 'gray' };
    if (!map[key]) throw new Error('a11y.js: unknown contrast tile ' + key);
    return map[key];
  }

  function announce(msg) {
    ui.live.textContent = '';
    // A short delay makes screen readers announce repeated messages too
    setTimeout(function () { ui.live.textContent = msg; }, 60);
  }

  function onTile(btn) {
    var key = btn.getAttribute('data-key');
    var on;
    if (btn.getAttribute('data-group') === 'contrast') {
      var mode = contrastOf(key);
      state.contrast = state.contrast === mode ? 'none' : mode;
      on = state.contrast === mode;
    } else {
      if (!Object.prototype.hasOwnProperty.call(TOGGLES, key)) throw new Error('a11y.js: unknown setting ' + key);
      state[key] = !state[key];
      on = state[key];
    }
    commit();
    announce((on ? t('on') : t('off')) + t(key));
  }

  function commit() {
    applyClasses();
    save();
    afterApply();
    syncUi();
  }

  function stepZoom(delta) {
    var z = zoom();
    z.set(z.get() + delta);
    syncZoom();
    announce(t('sizeNow') + z.steps[z.get()] + '%');
  }

  function resetAll() {
    state = defaults();
    localStorage.removeItem(STORE_KEY);
    applyClasses();
    afterApply();
    var z = zoom();
    z.set(pageZoom() ? 1 : FALLBACK_DEFAULT_IDX);
    syncUi();
    announce(t('resetDone'));
  }

  function openPanel() {
    syncUi();
    ui.panel.hidden = false;
    ui.toggle.setAttribute('aria-expanded', 'true');
    ui.title.focus();
  }

  function closePanel(returnFocus) {
    ui.panel.hidden = true;
    ui.toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) ui.toggle.focus();
  }

  // ── Side effects that CSS alone cannot do ──
  function afterApply() {
    if (state.contrast === 'dark' || state.contrast === 'light') markOpaqueLayers();
    if (state.stopMotion) document.querySelectorAll('video').forEach(function (v) { if (!v.paused) v.pause(); });
    setGuide(state.guide);
  }

  // In contrast modes page backgrounds become transparent. Fixed and sticky layers
  // that carry content (navigation bar, mobile menu, dialogs) need a solid fill so
  // the page does not show through them. Empty decorative layers are left alone.
  var opaqueDone = false;
  function markOpaqueLayers() {
    if (opaqueDone || !document.body) return;
    opaqueDone = true;
    document.body.querySelectorAll('*').forEach(function (el) {
      if (el.closest('.a11y-ui')) return;
      var pos = getComputedStyle(el).position;
      if (pos !== 'fixed' && pos !== 'sticky') return;
      if (el.textContent.trim() === '' && !el.querySelector('img, svg, input, button, a')) return;
      el.classList.add('a11y-opaque');
    });
  }

  var guide = null;
  function onGuideMove(e) {
    var y = e.touches ? e.touches[0].clientY : e.clientY;
    var half = 44;
    guide.top.style.height = Math.max(0, y - half) + 'px';
    guide.bottom.style.top = (y + half) + 'px';
  }
  function setGuide(on) {
    if (on && !guide) {
      guide = { top: document.createElement('div'), bottom: document.createElement('div') };
      guide.top.className = 'a11y-guide-mask a11y-guide-mask--top';
      guide.bottom.className = 'a11y-guide-mask a11y-guide-mask--bottom';
      guide.top.setAttribute('aria-hidden', 'true');
      guide.bottom.setAttribute('aria-hidden', 'true');
      guide.top.style.height = (window.innerHeight / 2 - 44) + 'px';
      guide.bottom.style.top = (window.innerHeight / 2 + 44) + 'px';
      document.body.appendChild(guide.top);
      document.body.appendChild(guide.bottom);
      document.addEventListener('mousemove', onGuideMove);
      document.addEventListener('touchmove', onGuideMove, { passive: true });
    } else if (!on && guide) {
      document.removeEventListener('mousemove', onGuideMove);
      document.removeEventListener('touchmove', onGuideMove);
      guide.top.remove();
      guide.bottom.remove();
      guide = null;
    }
  }

  // ── Skip link to the main content ──
  function buildSkipLink() {
    var target = document.querySelector('main');
    if (!target) {
      var nav = document.querySelector('nav');
      if (!nav) throw new Error('a11y.js: no <main> and no <nav> on this page, so the skip link has no target.');
      target = nav.nextElementSibling;
      while (target && (target.tagName === 'SCRIPT' || getComputedStyle(target).position === 'fixed')) target = target.nextElementSibling;
      if (!target) throw new Error('a11y.js: found no content after <nav> for the skip link.');
    }
    if (!target.id) target.id = 'a11y-main';
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    var link = document.createElement('a');
    link.className = 'a11y-skip';
    link.href = '#' + target.id;
    link.textContent = t('skip');
    link.addEventListener('click', function (e) {
      e.preventDefault();
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    });
    document.body.insertBefore(link, document.body.firstChild);
    ui.skip = link;
  }

  function init() {
    // Pages without their own zoom control restore the saved text size here
    if (!pageZoom() && localStorage.getItem('zoomIdx') !== null) {
      var z = fallbackZoom();
      z.set(z.get());
    }
    build();
    afterApply();
    buildSkipLink();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
