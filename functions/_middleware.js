// Cloudflare Pages: /stats.json in live mode (owner 2026-12-24). The night pipeline is to write stats.json into our Storage; this function hands it to the site, so the
// numbers change without a rebuild and without any Cloudflare key on the Google side. Anything wrong (no file yet, no network, odd content): the stats.json of the
// last site build is served. _routes.json sends ONLY /stats.json here; every other address is a plain file.
export const SOURCE = "https://firebasestorage.googleapis.com/v0/b/teatroo-a0d8a-eu/o/stats.json?alt=media";
const NUMBERS = ["works_total", "opera", "ballet", "theatre", "authors", "venues", "cities", "countries", "live_events", "languages"];
const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=3600",
  "Access-Control-Allow-Origin": "*",   // public counts, no cookies and no sign-in
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "X-Content-Type-Options": "nosniff",
};

function valid(data) {
  return !!data && NUMBERS.every((k) => Number.isInteger(data[k]) && data[k] > 0) && /^\d{4}-\d{2}-\d{2}/.test(data.updated_at || "");
}

export async function onRequest(context) {
  const { request } = context;
  if (new URL(request.url).pathname !== "/stats.json") return context.next();
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: HEADERS });
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD, OPTIONS" } });
  try {
    const answer = await fetch(SOURCE, { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (answer.ok) {
      const data = await answer.json();
      if (valid(data)) {
        const out = {};
        for (const k of [...NUMBERS, "updated_at"]) out[k] = data[k];
        return new Response(request.method === "HEAD" ? null : JSON.stringify(out), { headers: HEADERS });
      }
    }
  } catch (e) {
    // no network, broken JSON: the file of the build below
  }
  const built = await context.next();
  const headers = new Headers(built.headers);
  for (const [k, v] of Object.entries(HEADERS)) headers.set(k, v);
  return new Response(built.body, { status: built.status, headers });
}
