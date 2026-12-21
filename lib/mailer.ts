import nodemailer from "nodemailer";
import { tradeOptions } from "./catalog";
import { chosenFiles, intakeOptions } from "./intake";

// Quote requests are emailed through the business mailbox (Hostinger SMTP).
// Set these in Vercel → Project → Settings → Environment Variables:
//   SMTP_USER  contact@quicktakeoff.com.au
//   SMTP_PASS  the mailbox password (never commit it)
// Optional: SMTP_HOST (default smtp.hostinger.com), SMTP_PORT (default 465),
//           QUOTE_TO (default SMTP_USER).
export function mailConfigured() {
  return Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const one = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();
const label = (list: readonly { id: string; label?: string; name?: string }[], id: string) => {
  const hit = list.find((x) => x.id === id);
  return hit ? (hit.label ?? hit.name ?? id) : id;
};
const safeName = (name: string, i: number) => {
  const ext = name.split(".").at(-1)?.toLowerCase() ?? "pdf";
  const base = name.replace(/\.[^.]*$/, "").replace(/[^\w .()-]+/g, "").trim().slice(0, 80) || "plan-" + (i + 1);
  return base + "." + ext;
};

export async function sendQuoteRequest(form: FormData) {
  const get = (k: string) => { const v = form.get(k); return typeof v === "string" ? v.trim() : ""; };
  const user = process.env.SMTP_USER!.trim();
  const to = process.env.QUOTE_TO?.trim() || user;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST?.trim() || "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT) || 465,
    secure: (Number(process.env.SMTP_PORT) || 465) === 465,
    auth: { user, pass: process.env.SMTP_PASS! },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
  });

  const trade = label(tradeOptions, get("trade"));
  const size = label(intakeOptions.jobSize, get("jobSize"));
  const kind = label(intakeOptions.packageType, get("packageType"));
  const turnaround = label(intakeOptions.turnaround, get("turnaround"));
  const plans = chosenFiles(form);
  const link = String(form.get("plansLink") ?? "").trim();

  const deadline = get("deadline");
  const deadlineText = deadline
    ? new Date(deadline + "T00:00:00Z").toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    : "None given";
  const files = plans.map((p, i) => safeName(p.name, i));
  const notes = get("notes");
  const phone = get("phone"), email = get("email");

  type Row = [string, string, string?]; // label, text, optional href
  const sections: [string, Row[]][] = [
    ["Customer", [
      ["Name", get("name")], ["Business", get("business")],
      ["Email", email, "mailto:" + email], ["Phone", phone, "tel:" + phone.replace(/[^\d+]/g, "")],
    ]],
    ["Job", [
      ["Trade", trade], ["Package", kind], ["Job size", size], ["Turnaround", turnaround],
      ["Tender deadline", deadlineText], ["Use their rate card", get("rateCard") === "yes" ? "Yes" : "No"],
    ]],
    ["Drawings", [
      ["Attached files", files.length ? files.join(", ") : "None attached"],
      ["Plans link", link || "None given", link || undefined],
    ]],
  ];

  // Plain-text version for mail apps that don't show HTML.
  const text = [
    "NEW QUOTE REQUEST",
    "from quicktakeoff.com.au", "",
    ...sections.flatMap(([h, rows]) => [h.toUpperCase(), ...rows.map(([k, v]) => `  ${k}: ${one(v)}`), ""]),
    "NOTES", notes || "(none)", "",
    "Reply to this email to answer the customer directly.",
  ].join("\n");

  // HTML version: bold labels, clear sections, notes kept as paragraphs.
  const ink = "#0f1f33", orange = "#ff6a13", sub = "#4a5866", line = "#e3ddd0";
  const cell = (r: Row) => {
    const [k, v, href] = r;
    const value = href ? `<a href="${esc(href)}" style="color:${ink};font-weight:600">${esc(v)}</a>` : esc(v);
    return `<tr><td style="padding:7px 16px 7px 0;width:170px;vertical-align:top;font-weight:700;color:${ink};white-space:nowrap">${esc(k)}</td><td style="padding:7px 0;vertical-align:top;color:${ink}">${value}</td></tr>`;
  };
  const block = (h: string, inner: string) =>
    `<h2 style="margin:26px 0 8px;padding-bottom:6px;border-bottom:2px solid ${orange};font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:${orange}">${h}</h2>${inner}`;
  const notesHtml = notes
    ? notes.split(/\n\s*\n/).map((para) => `<p style="margin:0 0 12px;line-height:1.55">${esc(para.trim()).replace(/\n/g, "<br>")}</p>`).join("")
    : `<p style="margin:0;color:${sub}">No notes.</p>`;
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f3efe6;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:${ink}">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid ${line}">
<tr><td style="background:${ink};padding:20px 24px;color:#ffffff">
<div style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:${orange};font-weight:700">New quote request</div>
<div style="font-size:22px;font-weight:700;margin-top:6px">${esc(trade)} · ${esc(size)}</div>
<div style="font-size:15px;margin-top:4px;color:#c9d8ea">${esc(get("business"))} — ${esc(get("name"))}</div>
</td></tr>
<tr><td style="padding:4px 24px 24px">
${sections.map(([h, rows]) => block(h, `<table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">${rows.map(cell).join("")}</table>`)).join("")}
${block("Notes", notesHtml)}
<p style="margin:28px 0 0;padding-top:14px;border-top:1px solid ${line};font-size:13px;color:${sub}"><strong style="color:${ink}">Reply to this email</strong> to answer ${esc(get("name"))} directly. Sent from the quote form on quicktakeoff.com.au.</p>
</td></tr></table></body></html>`;

  await transport.sendMail({
    from: { name: "Quick Takeoff website", address: user },
    to,
    replyTo: { name: one(get("name")).slice(0, 100), address: get("email") },
    subject: one(`Quote request: ${trade} · ${size} · ${get("business")}`).slice(0, 180),
    text,
    html,
    attachments: await Promise.all(plans.map(async (p, i) => ({ filename: safeName(p.name, i), content: Buffer.from(await p.arrayBuffer()) }))),
  });
}
