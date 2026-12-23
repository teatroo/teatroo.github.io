/* Theme (dark/light), language (six) and the footer year. No cookies, no tracking: both choices are kept in localStorage only.
   English is the text of the pages themselves; the other languages are the generated files assets/i18n/<lang>.js. */
(function () {
  var root = document.documentElement;
  var LANGS = ['en', 'de', 'it', 'es', 'fr', 'ru'];

  function all(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  /* theme */
  function labelTheme() {
    var dark = root.getAttribute('data-theme') !== 'light';
    all('[data-theme-toggle]').forEach(function (b) { b.setAttribute('aria-label', b.getAttribute(dark ? 'data-to-light' : 'data-to-dark')); });
  }
  all('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      store('teatroo-theme', next);
      labelTheme();
    });
  });

  /* language: the password page speaks for itself (assets/reset.js), everything else follows the choice */
  var translated = !root.hasAttribute('data-lang-off');
  var wanted = 'en';
  var englishHead = null;

  function head() {
    var meta = document.querySelector('meta[name="description"]');
    return { title: document.title, desc: meta ? meta.getAttribute('content') : '', meta: meta };
  }

  function apply(lang, words) {
    function pick(key, fallback) { return words && words[key] !== undefined ? words[key] : fallback; }
    all('[data-i18n]').forEach(function (el) {
      if (el.teatrooEn === undefined) el.teatrooEn = el.innerHTML;
      el.innerHTML = pick(el.getAttribute('data-i18n'), el.teatrooEn);
    });
    all('[data-i18n-attr]').forEach(function (el) {
      var saved = el.teatrooEnAttr || (el.teatrooEnAttr = {});
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var attr = pair.split(':')[0], key = pair.split(':')[1];
        if (saved[attr] === undefined) saved[attr] = el.getAttribute(attr) || '';
        el.setAttribute(attr, pick(key, saved[attr]));
      });
    });
    var page = document.body.getAttribute('data-page');
    if (page) {
      var now = head();
      if (!englishHead) englishHead = { title: now.title, desc: now.desc };
      document.title = pick('meta.' + page + '.title', englishHead.title);
      if (now.meta) now.meta.setAttribute('content', pick('meta.' + page + '.desc', englishHead.desc));
    }
    root.lang = lang;
    all('[data-lang-code]').forEach(function (el) { el.textContent = lang.toUpperCase(); });
    all('[data-lang]').forEach(function (b) {
      if (b.getAttribute('data-lang') === lang) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    labelTheme();
    root.classList.remove('i18n-wait');
  }

  function show(lang) {
    wanted = lang;
    var have = window.TEATROO_I18N && window.TEATROO_I18N[lang];
    if (lang === 'en' || have) return apply(lang, lang === 'en' ? null : have);
    var script = document.createElement('script');
    script.src = 'assets/i18n/' + lang + '.js';
    script.onload = function () { if (wanted === lang) apply(lang, window.TEATROO_I18N && window.TEATROO_I18N[lang]); };
    script.onerror = function () { if (wanted === lang) apply('en', null); };
    document.head.appendChild(script);
  }

  if (translated) {
    var first = root.getAttribute('data-ui-lang');
    show(LANGS.indexOf(first) >= 0 ? first : 'en');
  }
  labelTheme();

  /* language menu */
  function closeMenus() {
    all('.lang-menu').forEach(function (m) { m.setAttribute('hidden', ''); });
    all('[data-lang-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }
  all('[data-lang-toggle]').forEach(function (b) {
    var menu = b.parentNode.querySelector('.lang-menu');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hasAttribute('hidden');
      closeMenus();
      if (open) { menu.removeAttribute('hidden'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  all('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      store('teatroo-lang', lang);
      show(lang);
    });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenus(); });

  /* footer year: 2026, later 2026–<this year> */
  var year = new Date().getFullYear();
  if (year > 2026) all('[data-year]').forEach(function (el) { el.textContent = '2026–' + year; });
})();
