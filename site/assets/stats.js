// Home page of the Cloudflare build: the numbers of the base from /stats.json (live), over the ones written at build time. Any trouble: the written ones stay.
// The text is formatted as tools/site/build_site.py formats it, so nothing moves when the numbers are the same.
(function () {
  var TOTALS = { "stats.works": "works_total", "stats.authors": "authors", "stats.venues": "venues", "stats.cities": "cities",
                 "stats.countries": "countries", "stats.live": "live_events", "stats.languages": "languages" };
  var GENRES = { "stats.opera": "opera", "stats.ballet": "ballet", "stats.theatre": "theatre" };

  function fill(doc, data, lang) {
    var locale = lang === "en" ? "en-GB" : lang;
    var number = new Intl.NumberFormat(locale, { useGrouping: lang === "es" ? "min2" : "always" });   // as the build: only Spanish writes 9653
    function span(key) { return doc.querySelector('.stats [data-i18n="' + key + '"]'); }
    Object.keys(TOTALS).forEach(function (key) {
      var label = span(key), value = data[TOTALS[key]];
      var strong = label && label.parentNode.querySelector("strong");
      if (strong && value > 0) strong.textContent = number.format(value);
    });
    Object.keys(GENRES).forEach(function (key) {   // "opera 1,253 · ballet 243": the number is the text after the word
      var label = span(key), value = data[GENRES[key]];
      var text = label && label.nextSibling;
      if (text && text.nodeValue && value > 0) text.nodeValue = text.nodeValue.replace(/\d(?:[\d.,\s]*\d)?/, number.format(value));   // no text there (a page translator): left
    });
    var time = doc.querySelector(".stats-date time");
    if (time && data.updated_at) {
      var day = String(data.updated_at).slice(0, 10);
      time.setAttribute("datetime", day);
      time.textContent = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(day + "T00:00:00Z"));
    }
  }

  if (typeof module !== "undefined") { module.exports = { fill: fill }; return; }
  var lang = document.documentElement.lang;   // the language the page was built in, read before a translator of the browser can change the attribute
  fetch("/stats.json")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) { if (data) fill(document, data, lang); })
    .catch(function () {});
})();
