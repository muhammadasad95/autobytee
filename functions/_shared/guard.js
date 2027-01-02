/**
 * Abuse protection shared by the two forms (/api/contact and /api/scope).
 * This file has no onRequest export, so it is not a route.
 *
 *  - fromOurSite: the post must carry an Origin header equal to this site's own
 *    address. Every browser sends it on a POST; scripts that leave it out, or
 *    send "null", are refused.
 *  - overLimit: at most 5 posts per 10 minutes from one network address, counted
 *    in Cloudflare's cache for this region. It blunts floods for free; add a
 *    Rate limiting rule in the Cloudflare dashboard for a hard, global limit.
 *  - passedRobotCheck: Cloudflare Turnstile, only when TURNSTILE_SECRET_KEY is set
 *    (the page shows the box only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set at build).
 *
 * Optional variables (Pages project > Settings > Variables and Secrets):
 *   TURNSTILE_SECRET_KEY   (secret) switches the robot check on
 *   TURNSTILE_VERIFY_URL   (tests only) replaces the Cloudflare address
 */

export function fromOurSite(request) {
  let host = null;
  try {
    host = new URL(request.headers.get("origin") || "").host;
  } catch {
    /* missing or "null" */
  }
  return host !== null && host === new URL(request.url).host;
}

const WINDOW_S = 600;
const MAX = 5;

/** True when this address has already posted MAX times in the current window. Counts this post. Never throws. */
export async function overLimit(request, name) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const key = new Request(`https://rate-limit.invalid/${name}/${encodeURIComponent(ip)}`);
  try {
    const cache = caches.default;
    const now = Date.now();
    let count = 0;
    let resetAt = now + WINDOW_S * 1000;
    const hit = await cache.match(key);
    if (hit) {
      const [c, r] = (await hit.text()).split("|").map(Number);
      if (Number.isFinite(c) && Number.isFinite(r) && r > now) {
        count = c;
        resetAt = r;
      }
    }
    if (count >= MAX) return true;
    const ttl = Math.max(1, Math.ceil((resetAt - now) / 1000));
    await cache.put(key, new Response(`${count + 1}|${resetAt}`, { headers: { "cache-control": `public, max-age=${ttl}` } }));
    return false;
  } catch {
    return false; // no cache here (a preview address): the form still works
  }
}

/** True when the robot check is off, or the token the page sent is accepted by Cloudflare. */
export async function passedRobotCheck(request, env, token) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  const response = String(token ?? "").slice(0, 2100);
  if (!response) return false;
  try {
    const res = await fetch(env.TURNSTILE_VERIFY_URL || "https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response,
        remoteip: request.headers.get("cf-connecting-ip") || "",
      }),
    });
    const body = await res.json();
    return body && body.success === true;
  } catch {
    return false;
  }
}

/** One-line text (a name, a subject): no line breaks or other control characters. */
export const oneLine = (value, max) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);
