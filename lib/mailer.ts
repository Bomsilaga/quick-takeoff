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

  const rows: [string, string][] = [
    ["Name", get("name")], ["Business", get("business")], ["Email", get("email")], ["Phone", get("phone")],
    ["Trade", trade], ["Package", kind], ["Job size", size], ["Turnaround", turnaround],
    ["Tender deadline", get("deadline") || "None given"], ["Use their rate card", get("rateCard") === "yes" ? "Yes" : "No"],
    ["Drawings", plans.length ? plans.map((p, i) => safeName(p.name, i)).join(", ") : "None attached"],
    ["Plans link", link || "None given"],
  ];
  const text = [
    "New quote request from quicktakeoff.com.au", "",
    ...rows.map(([k, v]) => `${k}: ${one(v)}`), "",
    "Notes:", get("notes") || "(none)", "",
    "Reply to this email to answer the customer directly.",
  ].join("\n");

  await transport.sendMail({
    from: { name: "Quick Takeoff website", address: user },
    to,
    replyTo: { name: one(get("name")).slice(0, 100), address: get("email") },
    subject: one(`Quote request: ${trade} · ${size} · ${get("business")}`).slice(0, 180),
    text,
    attachments: await Promise.all(plans.map(async (p, i) => ({ filename: safeName(p.name, i), content: Buffer.from(await p.arrayBuffer()) }))),
  });
}
