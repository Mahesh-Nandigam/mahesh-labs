import { db } from "@/lib/db";
import { readNewsletterToken } from "@/lib/newsletter-tokens";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "X-Robots-Tag": "noindex, nofollow", "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'" };
// This page has no scripts or fonts, so it repeats the few site styles it needs.
const css = `body{margin:0;background:#f5f0e7;color:#101513;font:16px/1.6 "DM Sans",system-ui,sans-serif}main{max-width:26rem;margin:10vh auto;padding:28px;border-radius:26px;background:#fffdf5;box-shadow:0 0 0 1px #5a4a2a14;width:calc(100% - 96px)}.brand{display:block;width:fit-content;margin-bottom:28px}img,svg{display:block}h1{margin:16px 0 8px;font-size:1.75rem;line-height:1.15;letter-spacing:-.04em}p{margin:0 0 18px;color:#5c6059}a{color:#1b479f;font-weight:600}button{min-height:44px;margin-bottom:22px;padding:9px 18px;border:0;border-radius:999px;background:#245bcc;color:#fff;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}:focus-visible{outline:2px solid #245bcc;outline-offset:2px}p:last-child{margin:0}`;
const envelope = `<svg aria-hidden="true" viewBox="0 0 24 24" width="56" height="56"><path fill="#116748" d="m1 9 9.6-7a2.4 2.4 0 0 1 2.8 0L23 9v10H1Z"/><rect x="5" y="4" width="14" height="14" rx="1.5" fill="#f5f0e7"/><path stroke="#16835b" stroke-width="1.6" stroke-linecap="round" d="M8.5 8h7m-7 3h4"/><path fill="#45b584" d="m1 9 11 7 11-7v10a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3Z"/><path fill="#16835b" d="m2 21 8.5-6a2.6 2.6 0 0 1 3 0l8.5 6q-.8 1-2 1H4q-1.2 0-2-1Z"/></svg>`;
function page(body: string, status = 200) {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MaheshLabs newsletter</title><style>${css}</style></head><body><main><a class="brand" href="/"><img src="/assets/wordmark.svg" width="154" alt="MaheshLabs"></a>${envelope}${body}<p><a href="/">Back to MaheshLabs</a></p></main></body></html>`, { status, headers });
}
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") || "";
  if (!readNewsletterToken(token, "unsubscribe")) return page("<h1>Link unavailable.</h1><p>Please use the unsubscribe link in your latest email.</p>", 400);
  // Email security scanners follow GET links. Only an explicit POST changes status.
  return page('<h1>Unsubscribe?</h1><p>You will stop receiving newsletters and subscriber early-access links.</p><form method="post"><button>Unsubscribe</button></form>');
}
export async function POST(request: Request) {
  const data = readNewsletterToken(new URL(request.url).searchParams.get("token") || "", "unsubscribe");
  if (!data) return page("<h1>Link unavailable.</h1><p>Please use the unsubscribe link in your latest email.</p>", 400);
  await db().query("UPDATE newsletter_subscribers SET status='unsubscribed',unsubscribed_at=COALESCE(unsubscribed_at,now()),updated_at=now() WHERE id=$1", [data.subscriber]);
  return page("<h1>You’re unsubscribed.</h1><p>You will no longer receive MaheshLabs newsletters. Thank you for being part of the journey.</p>");
}
