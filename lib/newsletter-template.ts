import type { NewsletterDraft } from "./studio-validation";

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

type Options = {
  watchUrl?: string; unsubscribeUrl?: string; test?: boolean; preview?: boolean;
  /** For emails that aren't newsletters, such as sign-in links. */
  notice?: { label: string; action: string; footer: string };
};

export function newsletterTemplate(draft: NewsletterDraft, options: Options) {
  const subject = `${options.test ? "[Test] " : ""}${draft.subject}`;
  const origin = options.preview ? "" : (process.env.NEXT_PUBLIC_SITE_URL || "https://maheshlabs.io").replace(/\/$/, "");
  const link = options.watchUrl || draft.earlyAccessUrl;
  const safeLink = link && /^https?:\/\//i.test(link) ? link : "";
  const episode = draft.earlyAccessEpisode;
  const label = options.notice?.label ?? (episode ? `Episode ${episode} · Early access` : "For curious minds");
  const action = options.notice?.action ?? (episode ? `Watch episode ${episode} early` : "Watch early");
  const paragraphs = draft.body.split(/\n\s*\n/).map((p) =>
    `<p style="margin:0 0 18px;font-size:17px;line-height:27px;color:#31435a">${escapeHtml(p).replace(/\r?\n/g, "<br>")}</p>`
  ).join("");
  const button = safeLink ? `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 8px">
      <tr><td bgcolor="#2458ce" style="border-radius:9px;text-align:center">
        <a href="${escapeHtml(safeLink)}" style="display:inline-block;border:14px solid #2458ce;border-width:14px 22px;border-radius:9px;color:#ffffff;font:bold 16px/20px Arial,sans-serif;text-decoration:none">${action} &nbsp;→</a>
      </td></tr>
    </table>` : "";
  const footer = options.notice ? escapeHtml(options.notice.footer) : options.unsubscribeUrl
    ? `You subscribed to Mahesh Labs updates. &nbsp;<a href="${escapeHtml(options.unsubscribeUrl)}" style="color:#445878;text-decoration:underline">Unsubscribe</a>`
    : options.preview ? "You subscribed to Mahesh Labs updates. &nbsp;<u>Unsubscribe</u>"
    : "Test email · Subscriber links are added to live deliveries.";

  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
${options.preview ? "a { pointer-events:none }" : ""}
@media only screen and (max-width:520px) {
  .outer {padding:12px 6px!important}
  .inset {padding-left:20px!important;padding-right:20px!important}
  h1 {font-size:29px!important;line-height:34px!important}
}
</style></head>
<body style="margin:0;padding:0;background:#edf2f9;font-family:Arial,Helvetica,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${escapeHtml(draft.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#edf2f9" style="table-layout:fixed">
<tr><td class="outer" align="center" style="padding:32px 12px">
  <!--[if mso]><table role="presentation" width="600"><tr><td><![endif]-->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;table-layout:fixed;border-radius:16px;overflow:hidden;text-align:left;overflow-wrap:anywhere;word-break:break-word">
    <tr><td class="inset" style="padding:28px 38px;border-bottom:1px solid #e3eaf5">
      <a href="${escapeHtml(origin)}/" style="text-decoration:none;color:#2458ce">
        <img src="${escapeHtml(origin)}/assets/newsletter-logo.png" width="176" alt="Mahesh Labs" style="display:block;width:176px;max-width:100%;height:auto;border:0;font:bold 22px Arial,sans-serif">
      </a>
    </td></tr>
    <tr><td class="inset" style="padding:32px 38px 24px;font-family:Arial,Helvetica,sans-serif">
      <p style="margin:0 0 14px;color:#2458ce;font:bold 12px/18px Arial,sans-serif;letter-spacing:1.6px;text-transform:uppercase">${escapeHtml(label)}</p>
      <h1 style="margin:0 0 24px;font:normal 36px/41px Georgia,serif;letter-spacing:-0.8px;color:#142946">${escapeHtml(draft.subject)}</h1>
      ${paragraphs}${button}
    </td></tr>
    <tr><td class="inset" bgcolor="#f8faff" style="padding:21px 38px;border-top:1px solid #e3eaf5;color:#536783;font:13px/21px Arial,sans-serif">
      <a href="${escapeHtml(origin)}/" style="color:#2458ce;font-weight:bold;text-decoration:none">maheshlabs.io</a><br>${footer}
    </td></tr>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
  const text = `${draft.body}${safeLink ? `\n\n${action}: ${safeLink}` : ""}\n\n${options.notice ? options.notice.footer : options.unsubscribeUrl ? `Unsubscribe: ${options.unsubscribeUrl}` : "Test email · Subscriber links are added to live deliveries."}`;
  return { subject, html, text };
}
