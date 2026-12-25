/* Theme (dark/light), language and the footer year. No cookies, no tracking: the choices stay in the browser (localStorage; sessionStorage only
   remembers the language of the last page seen).
   Every page but the password page has a static page per language (/, /de/, ...; /faq, /de/faq/, ...; /privacy, /de/privacy/, ...): the
   address says the language and a choice in the menu goes to the other address. The password page has one address: assets/reset.js writes its text, and
   its header and footer are translated here from the generated files assets/i18n/<lang>.js. Where a visitor of the English address is sent on to is
   decided by the inline script in the head. */
(function () {
  var root = document.documentElement;
  var LANGS = ['en', 'de', 'it', 'es', 'fr', 'ru'];
  /* the build's ?v= of this script, given on to the dictionaries (tools/site/build_site.py) */
  var version = ((document.currentScript && document.currentScript.src) || '').split('?')[1];
  var route = root.getAttribute('data-route');   // null: one address (the password page); '' (home), 'faq/', 'privacy/' ...: an address per language
  var ownText = root.hasAttribute('data-lang-off');   // the password page: assets/reset.js writes its text in its own language
  var translated = route === null && !ownText;

  function all(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function remember(lang) { try { sessionStorage.setItem('teatroo-url-lang', lang); } catch (e) {} }
  function address(lang, page) { return lang === 'en' ? (page ? '/' + page.slice(0, -1) : '/') : '/' + lang + '/' + page; }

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

  /* a page with one address: its links to the other pages follow the language shown */
  function relink(lang) {
    all('a[href]').forEach(function (a) {
      if (a.teatrooHref === undefined) a.teatrooHref = a.getAttribute('href');
      var m = /^\/(?:(faq|privacy|terms|licenses|delete-account|contact))?(#.*)?$/.exec(a.teatrooHref);
      if (m) a.setAttribute('href', address(lang, m[1] ? m[1] + '/' : '') + (m[2] || ''));
    });
  }

  var wanted = 'en';
  var englishHead = null;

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
      var meta = document.querySelector('meta[name="description"]');
      if (!englishHead) englishHead = { title: document.title, desc: meta ? meta.getAttribute('content') : '' };
      document.title = pick('meta.' + page + '.title', englishHead.title);
      if (meta) meta.setAttribute('content', pick('meta.' + page + '.desc', englishHead.desc));
    }
    root.lang = lang;
    all('[data-lang-code]').forEach(function (el) { el.textContent = lang.toUpperCase(); });
    all('[data-lang-flag] use').forEach(function (el) { el.setAttribute('href', '#flag-' + lang); });
    all('[data-lang]').forEach(function (b) {
      if (b.getAttribute('data-lang') === lang) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    relink(lang);
    labelTheme();
    root.classList.remove('i18n-wait');
  }

  function show(lang) {
    wanted = lang;
    var have = window.TEATROO_I18N && window.TEATROO_I18N[lang];
    if (lang === 'en' || have) return apply(lang, lang === 'en' ? null : have);
    var script = document.createElement('script');
    script.src = '/assets/i18n/' + lang + '.js' + (version ? '?' + version : '');
    script.onload = function () { if (wanted === lang) apply(lang, window.TEATROO_I18N && window.TEATROO_I18N[lang]); };
    script.onerror = function () { if (wanted === lang) apply('en', null); };
    document.head.appendChild(script);
  }

  if (route !== null) remember(root.lang);
  if (translated) {
    var first = root.getAttribute('data-ui-lang');
    show(LANGS.indexOf(first) >= 0 ? first : 'en');
  }
  /* the password page: header and footer in the language reset.js has chosen, unless the visitor picked a language in the menu before; a language named
     by the link itself (the e-mail) beats both */
  if (ownText) {
    var picked = null;
    try { if (!(window.TeatrooReset && window.TeatrooReset.linkLang)) picked = localStorage.getItem('teatroo-lang'); } catch (e) {}
    var lang = LANGS.indexOf(picked) >= 0 ? picked : root.lang;
    if (lang !== root.lang && window.TeatrooReset && window.TeatrooReset.relang) window.TeatrooReset.relang(lang);
    if (LANGS.indexOf(lang) >= 0) show(lang);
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
      remember(lang);
      if (route !== null) { if (lang !== root.lang) location.assign(address(lang, route) + location.hash); }
      else {
        show(lang);
        if (ownText && window.TeatrooReset && window.TeatrooReset.relang) window.TeatrooReset.relang(lang);
      }
    });
  });
  document.addEventListener('click', closeMenus);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenus(); });

  /* footer year: 2026, later 2026–<this year> */
  var year = new Date().getFullYear();
  if (year > 2026) all('[data-year]').forEach(function (el) { el.textContent = '2026–' + year; });
})();
