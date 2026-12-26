// teatroo.app/e/<code>: the page of one performance of Live, opened from "Share" (package 4, 2026-12-24).
// The code is "<country>-<event id of the app>", for example be-tm_Z698xZG2Z1kvOZtFU or ru-pe_tl_10360438. It only NAMES an event: the title, the picture and
// the ticket link are read from our own files of the night, so nobody can put a foreign address on the page. Nothing of the request is written into it but the
// code, and only after it has passed the pattern.
//
// Money: the page opens the clean link of the shop ("cleanUrl") unless commercialActive() says true. That is the flag commercial.json beside stats.json in our
// Storage, written only by tools/switch_edition.py (commercial = freemium AND trader); it changes without a rebuild of the site. No file, no answer in time,
// an error or anything but the plain value true: false.

export const STORAGE = "https://firebasestorage.googleapis.com/v0/b/teatroo-a0d8a-eu/o/";
const HOME = "https://teatroo.app/";   // until the app is in the stores, "Open in Teatroo" leads here
const LANGS = ["en", "de", "fr", "es", "it", "ru"];
const LOCALE = { en: "en-GB", de: "de", fr: "fr", es: "es", it: "it", ru: "ru" };
const COUNTRIES = "AT BA BE BG BY CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LT LU LV MC MK MT NL NO PL PT RO RS RU SE SI SK UA".split(" ");
const PARTNER_FILE = { tl: "RU", oet: "AT", epl: "PL", eci: "ES", tix: "IS", bp: "LV", oph: "HU", hnk: "HR", sof: "BG" };
const SELLERS = {
  ticketmaster: "Ticketmaster", classictic: "Classictic", ticketland: "Ticketland", oeticket: "oeticket", el_corte_ingles: "El Corte Inglés",
  eventim_pl: "Eventim", tix_is: "Tix.is", bilesu_paradize: "Biļešu Paradīze",
  opera_budapest: "Hungarian State Opera", hnk_zagreb: "HNK Zagreb", sofia_opera: "Sofia Opera",
};
const SHOPS = /(^|\.)(ticketmaster\.(com|co\.uk|[a-z]{2})|universe\.com|classictic\.com|oeticket\.com|elcorteingles\.es|eventim\.pl|tix\.is|bilesuparadize\.lv|ticketland\.ru|opera\.hu|hnk\.hr|operasofia\.bg)$/;
const CODE = /^([a-z]{2})-((?:tm|ct)_[A-Za-z0-9_-]{1,60}|pe_(tl|oet|epl|eci|tix|bp|oph|hnk|sof)_[A-Za-z0-9_-]{1,80})$/;

const TEXT = {
  en: { buy: "Buy tickets", sold: "Tickets are sold by %s. Teatroo does not charge any markup.", open: "Open in Teatroo", soon: "Coming soon to Google Play and the App Store",
        opera: "Opera", ballet: "Ballet", theatre: "Theatre", gone: "This performance is no longer listed.", goneNote: "It may already have taken place.",
        later: "The page is temporarily unavailable.", laterNote: "Please try again in a few minutes.", language: "Language" },
  de: { buy: "Tickets kaufen", sold: "Die Tickets werden von %s verkauft. Teatroo erhebt keinen Aufschlag.", open: "In Teatroo öffnen", soon: "Demnächst bei Google Play und im App Store",
        opera: "Oper", ballet: "Ballett", theatre: "Theater", gone: "Diese Vorstellung steht nicht mehr im Spielplan.", goneNote: "Möglicherweise hat sie bereits stattgefunden.",
        later: "Die Seite ist vorübergehend nicht verfügbar.", laterNote: "Bitte versuchen Sie es in einigen Minuten erneut.", language: "Sprache" },
  fr: { buy: "Acheter des billets", sold: "Les billets sont vendus par %s. Teatroo n’applique aucune majoration.", open: "Ouvrir dans Teatroo", soon: "Bientôt sur Google Play et l’App Store",
        opera: "Opéra", ballet: "Ballet", theatre: "Théâtre", gone: "Ce spectacle n’est plus à l’affiche.", goneNote: "Il a peut-être déjà eu lieu.",
        later: "La page est momentanément indisponible.", laterNote: "Veuillez réessayer dans quelques minutes.", language: "Langue" },
  es: { buy: "Comprar entradas", sold: "Las entradas las vende %s. Teatroo no aplica ningún recargo.", open: "Abrir en Teatroo", soon: "Próximamente en Google Play y App Store",
        opera: "Ópera", ballet: "Ballet", theatre: "Teatro", gone: "Esta función ya no figura en la cartelera.", goneNote: "Es posible que ya se haya celebrado.",
        later: "La página no está disponible temporalmente.", laterNote: "Vuelva a intentarlo en unos minutos.", language: "Idioma" },
  it: { buy: "Acquista biglietti", sold: "I biglietti sono venduti da %s. Teatroo non applica alcun sovrapprezzo.", open: "Apri in Teatroo", soon: "Presto su Google Play e App Store",
        opera: "Opera", ballet: "Balletto", theatre: "Teatro", gone: "Questo spettacolo non è più in scena.", goneNote: "Potrebbe essersi già svolto.",
        later: "La pagina è temporaneamente non disponibile.", laterNote: "La preghiamo di riprovare tra qualche minuto.", language: "Lingua" },
  ru: { buy: "Купить билеты", sold: "Билеты продаёт %s. Teatroo не взимает наценку.", open: "Открыть в Teatroo", soon: "Скоро в Google Play и App Store",
        opera: "Опера", ballet: "Балет", theatre: "Театр", gone: "Этот показ больше не значится в афише.", goneNote: "Возможно, он уже состоялся.",
        later: "Страница временно недоступна.", laterNote: "Пожалуйста, повторите попытку через несколько минут.", language: "Язык" },
};

const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Content-Security-Policy": "default-src 'none'; img-src 'self' https:; style-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "X-Robots-Tag": "noindex",
  Vary: "Accept-Language",
};

/** Is the site allowed to earn commission? Only when our own flag says exactly true; every doubt means no. */
export async function commercialActive() {
  try {
    const stored = await fetch(`${STORAGE}commercial.json?alt=media`, { cf: { cacheTtl: 60, cacheEverything: true }, signal: AbortSignal.timeout(2000) });
    if (!stored.ok) return false;
    const flag = await stored.json();
    return flag !== null && flag.commercial_active === true;
  } catch (e) {
    return false;
  }
}

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** The language asked for in the address, else the first language of the browser, else English. */
export function language(url, accept) {
  const asked = url.searchParams.get("lang");
  if (LANGS.includes(asked)) return asked;
  const first = String(accept || "").split(",")[0].trim().slice(0, 2).toLowerCase();
  return LANGS.includes(first) ? first : "en";
}

// "tour + year" is advertising, not the name (the same rule as the app: PosterNames.shownPosterTitle)
const YEARS = "20\\d\\d(?:\\s?[/–-]\\s?(?:20)?\\d\\d)?";
const TOUR = "(?:(?:world|europe|european|uk|euro)\\s+)?(?:tour|tournée|tournee|gira|турне|тур)";
const AD = `(?:${TOUR}\\s+${YEARS}|${YEARS}\\s+${TOUR})`;
const ADS = [
  new RegExp(`\\s*[(\\[]\\s*${AD}\\s*[)\\]]`, "giu"),
  new RegExp(`(?:\\s+[-–—|•]|\\s*[|:,])\\s*${AD}(?=\\s+[-–—|•]\\s+|\\s*[|:])`, "giu"),
  new RegExp(`(?:(?:\\s+[-–—|•]|\\s*[|:,])\\s*|\\s+)${AD}\\s*[!.]*\\s*$`, "giu"),
  new RegExp(`^\\s*${AD}\\s*[-–—|:•]\\s*`, "giu"),
];

export function posterTitle(title) {
  const out = ADS.reduce((text, ad) => text.replace(ad, ""), String(title)).trim();
  return out.length < 3 ? String(title) : out;
}

/** "пн, 4 января 2027 · 20:00": the date and the time are the local ones of the venue, so no time zone is applied to them. */
export function dateLine(date, time, lang) {
  const day = new Date(date + "T00:00:00Z");
  if (Number.isNaN(day.getTime())) return "";
  const text = new Intl.DateTimeFormat(LOCALE[lang], { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(day).replace(/\s*г\.$/, "");
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time || "") && time !== "00:00" ? `${text} · ${time}` : text;
}

/** The clean link of the shop, or the partner link when the site may earn; nothing when the address is not one of our shops. */
export function ticketLink(event, commercial = false) {
  const link = commercial ? event.url : event.cleanUrl;
  let u;
  try {
    u = new URL(link);
  } catch (e) {
    return null;
  }
  if (u.protocol !== "https:" || u.username || u.password) return null;
  if (commercial && /(^|\.)(awin1|zenaps)\.com$/.test(u.hostname)) return u.href;
  if (!SHOPS.test(u.hostname)) return null;
  if (!commercial) {
    const tagged = ["affiliate", "awc", "affid", "aff_id", "partner_id"].some((k) => u.searchParams.has(k)) || (/(^|\.)classictic\.com$/.test(u.hostname) && u.searchParams.has("r"));
    if (tagged) return null;
  }
  return u.href;
}

/** Where [pattern] stands in [bytes] (Boyer-Moore-Horspool: the Russian file is 4 MB and a page has a few milliseconds of processor). */
export function find(bytes, pattern) {
  const m = pattern.length;
  const skip = new Array(256).fill(m);
  for (let i = 0; i < m - 1; i++) skip[pattern[i]] = m - 1 - i;
  for (let at = 0; at + m <= bytes.length; at += skip[bytes[at + m - 1]]) {
    let j = m - 1;
    while (j >= 0 && bytes[at + j] === pattern[j]) j--;
    if (j < 0) return at;
  }
  return -1;
}

/** The one event [id] of a server file, without reading the whole file as JSON (the files are written with "id" first in every event). */
export function eventIn(bytes, id) {
  const at = find(bytes, new TextEncoder().encode(`{"id":"${id}",`));
  if (at < 0) return null;
  let depth = 0;
  let inString = false;
  for (let i = at; i < bytes.length; i++) {
    const c = bytes[i];
    if (inString) {
      if (c === 92) i++;                 // backslash: the next byte belongs to the string
      else if (c === 34) inString = false;
    } else if (c === 34) inString = true;
    else if (c === 123) depth++;
    else if (c === 125 && --depth === 0) return JSON.parse(new TextDecoder().decode(bytes.subarray(at, i + 1)));
  }
  return null;
}

const cityKey = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** The name of the city in the language of the page; as the shop wrote it when the table does not know it. */
async function cityName(context, city, lang) {
  try {
    const answer = await context.env.ASSETS.fetch(new URL("/assets/event-cities.json", context.request.url));
    const names = (await answer.json())[cityKey(city)];
    const found = names && (names[["en", "de", "es", "fr", "it", "ru"].indexOf(lang)] || names[0]);
    return found || city;
  } catch (e) {
    return city;
  }
}

function page(lang, url, head, body) {
  const links = LANGS.map((l) => `<a href="?lang=${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("");
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="robots" content="noindex">
${head}
<link rel="icon" type="image/png" href="/assets/img/favicon.png">
<link rel="stylesheet" href="/assets/event.css">
</head>
<body>
<header><a class="brand" href="${HOME}" translate="no"><img src="/assets/img/logo-96.png" width="40" height="40" alt="">TEATROO</a>
<details class="lang"><summary aria-label="${escape(TEXT[lang].language)}">${lang.toUpperCase()}</summary><nav>${links}</nav></details></header>
<main>
${body}
</main>
</body>
</html>
`;
}

function answer(request, status, html, cache) {
  return new Response(request.method === "HEAD" ? null : html, { status, headers: { ...HEADERS, "Cache-Control": cache } });
}

function message(context, lang, url, status, title, note) {
  const html = page(lang, url, `<title>Teatroo</title>`, `<section class="info message"><h1>${escape(title)}</h1><p>${escape(note)}</p><a class="open" href="${HOME}">teatroo.app</a></section>`);
  return answer(context.request, status, html, "public, max-age=60");
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  const url = new URL(request.url);
  const lang = language(url, request.headers.get("accept-language"));
  const t = TEXT[lang];
  const match = CODE.exec(String(context.params.id || ""));
  const gone = () => message(context, lang, url, 404, t.gone, t.goneNote);
  if (!match) return gone();
  const [code, country, id, partner] = [match[0], match[1].toUpperCase(), match[2], match[3]];
  if (!COUNTRIES.includes(country) || (partner && PARTNER_FILE[partner] !== country)) return gone();
  const file = partner ? `general_partner_events_${country}.json` : `live_events_${country}.json`;

  let event;
  try {
    const stored = await fetch(`${STORAGE}${file}?alt=media`, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (!stored.ok) return message(context, lang, url, 503, t.later, t.laterNote);
    event = eventIn(new Uint8Array(await stored.arrayBuffer()), partner ? id.slice(3) : id);
  } catch (e) {
    return message(context, lang, url, 503, t.later, t.laterNote);
  }
  // one day of grace: "today" of the venue may still be yesterday in UTC
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (!event || !/^\d{4}-\d{2}-\d{2}$/.test(event.date || "") || event.date < yesterday) return gone();

  const title = posterTitle(event.title || "");
  const shown = `${title}\u00a0✨`;   // the sparkles never stand alone on a line
  const city = event.city ? await cityName(context, event.city, lang) : "";
  const when = [city, dateLine(event.date, event.time, lang)].filter(Boolean).join(" · ");
  const picture = [event.imageHi, event.image].find((src) => typeof src === "string" && src.startsWith("https://"));
  const link = ticketLink(event, await commercialActive());
  const genre = ["opera", "ballet", "theatre"].includes(event.genre) ? event.genre : null;
  const seller = SELLERS[event.src];
  const canonical = `${HOME}e/${code}`;
  // the preview of a forwarded link: the poster, else the brand picture of the site in the language of the page, so a messenger always shows one
  const preview = picture || `${HOME}assets/img/og${lang === "en" ? "" : "-" + lang}.jpg`;
  const head = `<title>${escape(title)} · Teatroo</title>
<meta name="description" content="${escape([when, event.venue].filter(Boolean).join(" · "))}">
<meta property="og:site_name" content="Teatroo">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(shown)}">
<meta property="og:description" content="${escape([when, event.venue].filter(Boolean).join(" · "))}">
<meta property="og:url" content="${escape(canonical)}">
<meta property="og:image" content="${escape(preview)}">
<meta name="twitter:card" content="summary_large_image">`;
  const body = `${picture ? `<figure><img class="poster" src="${escape(picture)}" alt="">${event.imageCredit ? `<figcaption>${escape(event.imageCredit)}</figcaption>` : ""}</figure>` : ""}
<section class="info">
${genre ? `<p class="genre ${genre}">${escape(t[genre])}</p>` : ""}
<h1>${escape(shown)}</h1>
<p class="venue">${escape(event.venue || "")}</p>
<p class="when">${escape(when)}</p>
${link ? `<a class="buy" href="${escape(link)}" rel="noopener nofollow">${escape(t.buy)}</a>${seller ? `
<p class="sold">${escape(t.sold.replace("%s", seller))}</p>` : ""}` : ""}
<a class="open" href="${HOME}">${escape(t.open)}</a>
<p class="soon">${escape(t.soon)}</p>
</section>`;
  return answer(request, 200, page(lang, url, head, body), "public, max-age=600");
}
