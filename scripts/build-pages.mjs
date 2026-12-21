// Builds the static multi-page site into public/studio from scripts/site-data.mjs.
// Run with: npm run pages
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { imageSlots, services, trades, areas, onceOff, monthly, faqs, tradePricing, serviceOptions, serviceFaqs, placeholderReviews } from "./site-data.mjs";
import { liveTakeoff } from "./live-takeoff.mjs";
import vm from "node:vm";
import { estimate, RATES, SITE_CLASSES, JOB_TYPES } from "../public/studio/calc-core.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const studio = join(root, "public/studio");
const ORIGIN = "https://quicktakeoff.com.au";
const EMAIL = "contact@quicktakeoff.com.au";
const PHONE = "0468 603 515";
const TEL = "tel:+61468603515";
const MAILTO = "mailto:contact@quicktakeoff.com.au?subject=Takeoff%20quote%20request";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// An image slot shows the generated file once it exists, otherwise its stand-in.
export function img(slot) {
  const s = imageSlots[slot];
  if (!s) throw new Error("Unknown image slot " + slot);
  const own = "site/" + slot + ".webp";
  return { src: "/studio/img/" + (existsSync(join(studio, "img", own)) ? own : s.fallback), alt: s.alt };
}
const tradeImg = (t) => "/studio/img/" + (existsSync(join(studio, "img/site/trade-" + t.slug + ".webp")) ? "site/trade-" + t.slug + ".webp" : t.img);

export function header(active = "") {
  const a = (key) => (active === key ? ' aria-current="page"' : "");
  const drop = (key, label, href, items, all) => `<li class="has-drop"><a href="${href}"${a(key)}>${label}</a><button class="drop-toggle" type="button" aria-expanded="false" aria-label="Show ${label} menu"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></button><ul class="drop">${items.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}<li class="drop-all"><a href="${href}">${all} →</a></li></ul></li>`;
  return `<!--HEADER--><div class="offer-bar"><div class="shell offer-bar-row"><span class="offer-bar-tag">LAUNCH OFFER</span><span class="offer-bar-text"><b>15% off</b> every package and monthly plan.<span class="offer-bar-sub"> Already taken off the prices you see.</span></span><a class="offer-bar-link" href="/pricing">See pricing →</a></div></div><header class="site-header"><div class="shell nav"><a class="brand" href="/" aria-label="Quick Takeoff home"><img class="logo" src="/studio/img/logo.webp" alt="Quick Takeoff" width="132" height="44"></a>
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><b class="sr">Menu</b></button>
<nav id="site-nav" aria-label="Main navigation"><ul class="menu">
<li><a href="/"${a("home")}>Home</a></li>
${drop("services", "Services", "/services", services.map((s) => ["/services/" + s.slug, s.name]), "All services")}
${drop("trades", "Trades", "/trades", trades.map((t) => ["/trades/" + t.slug, t.name]), "All trades")}
<li><a href="/service-areas"${a("areas")}>Service Areas</a></li>
<li><a href="/pricing"${a("pricing")}>Pricing</a></li>
<li><a href="/concrete-cost-calculator"${a("calc")}>Cost calculator</a></li>
<li><a href="/about"${a("about")}>Company</a></li>
<li class="menu-cta"><a class="button compact" href="/get-quote">Get a quote</a></li>
</ul></nav></div></header><!--/HEADER-->`;
}

export function footer() {
  const col = (h, items) => `<div><h2>${h}</h2><ul>${items.map(([href, l]) => `<li><a href="${href}">${l}</a></li>`).join("")}</ul></div>`;
  return `<!--FOOTER--><footer class="site-footer"><div class="shell foot-grid">
<div class="foot-brand"><img class="logo" src="/studio/img/logo.webp" alt="Quick Takeoff" width="132" height="44"><p>Quantity takeoffs, editable estimates and builder-ready quotes for Australian trade subcontractors.</p><p class="foot-meta">Melbourne · Australia-wide</p><p class="foot-mail"><a href="${MAILTO}">${EMAIL}</a><br><a href="${TEL}">${PHONE}</a></p><a class="button compact" href="/get-quote">Send your plans</a></div>
${col("Company", [["/about", "About us"], ["/pricing", "Pricing"], ["/concrete-cost-calculator", "Concrete cost calculator"], ["/samples", "Samples"], ["/faq", "FAQ"], ["/service-areas", "Service areas"], ["/get-quote", "Get a quote"]])}
${col("Services", [...services.map((s) => ["/services/" + s.slug, s.name]), ["/services", "All services"]])}
${col("Trades", [...trades.map((t) => ["/trades/" + t.slug, t.name]), ["/trades", "All trades"]])}
</div><div class="shell foot-base"><span>© Quick Takeoff</span><span><a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="${TEL}">${PHONE}</a></span></div></footer><!--/FOOTER-->`;
}

function page({ path, title, description, active, body, schema = [], scripts = [], modules = [], ogImage }) {
  const url = ORIGIN + path;
  const og = ORIGIN + (ogImage || img("hero-1").src);
  const ld = schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("");
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}"><meta name="theme-color" content="#0c2340">
<meta property="og:type" content="website"><meta property="og:locale" content="en_AU"><meta property="og:site_name" content="Quick Takeoff"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta name="twitter:card" content="summary_large_image">
${ld}<link rel="stylesheet" href="/studio/main.css"><link rel="stylesheet" href="/studio/theme.css"><link rel="stylesheet" href="/studio/motion.css"><link rel="preload" href="/fonts/big-shoulders-display-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin><script src="/studio/package-data.js" defer></script><script src="/studio/site.js" defer></script>${scripts.map((s) => `<script src="${s}" defer></script>`).join("")}${modules.map((s) => `<script type="module" src="${s}"></script>`).join("")}</head><body class="studio-home inner">
<a class="skip" href="#main">Skip to content</a>
${header(active)}
<main id="main">${body}</main>
${footer()}
</body></html>`;
}

const ticker = () => { const row = trades.map((t) => `<a href="/trades/${t.slug}">${t.name}</a>`).join('<i aria-hidden="true">◆</i>'); return `<div class="ticker" aria-label="Trades we cover"><div class="ticker-track">${row}<i aria-hidden="true">◆</i><span aria-hidden="true" class="ticker-dup">${row}<i>◆</i></span></div></div>`; };
const target = `<svg class="survey" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" pathLength="1"/><circle cx="100" cy="100" r="56" pathLength="1"/><path d="M100 0v200M0 100h200" pathLength="1"/><g class="survey-spin"><path d="M100 12a88 88 0 0 1 88 88" pathLength="1"/><circle cx="188" cy="100" r="5"/></g><text x="108" y="94">37.81° S · 144.96° E</text></svg>`;
const heroVideo = () => existsSync(join(studio, "img/site/hero-loop.mp4")) ? `<video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="${img("hero-1").src}" aria-hidden="true"><source src="/studio/img/site/hero-loop.mp4" type="video/mp4"></video>` : "";
const crumbs = (items) => `<nav class="crumbs shell" aria-label="Breadcrumb"><ol>${items.map(([h, l], i) => (i === items.length - 1 ? `<li aria-current="page">${l}</li>` : `<li><a href="${h}">${l}</a></li>`)).join("")}</ol></nav>`;
const crumbSchema = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([h, l], i) => ({ "@type": "ListItem", position: i + 1, name: l, item: ORIGIN + h })) });
const pageHero = ({ kicker, h1, lead, image, cta = true }) => { const im = img(image); return `<section class="page-hero"><div class="page-hero-bg" style="background-image:url('${im.src}')" role="img" aria-label="${esc(im.alt)}"></div><div class="shell page-hero-inner">${target}<p class="kicker">${kicker}</p><h1>${h1}</h1><p class="lead">${lead}</p>${cta ? '<div class="actions"><a class="button" href="/get-quote">Get a fixed fee</a><a class="line" href="/pricing">See pricing</a></div>' : ""}</div></section>`; };
const ctaBand = (h = "Ready to price a job?", sub = "Send the drawings. We’ll confirm the fee and turnaround before any work starts.") => `<div class="closing"><div class="shell closing-row"><div><p class="kicker">GET STARTED</p><h2>${h}</h2><p class="closing-sub">${sub}</p></div><a class="button" href="/get-quote">Send your plans</a></div></div>`;
const serviceCards = (list) => `<div class="card-grid">${list.map((s) => { const im = img(s.img); return `<a class="photo-card" href="/services/${s.slug}"><img src="${im.src}" alt="${esc(im.alt)}" width="640" height="360" loading="lazy"><span><strong>${s.name}</strong><small>${s.short}</small><em>Learn more →</em></span></a>`; }).join("")}</div>`;
const tradeCards = (list) => `<div class="trade-grid">${list.map((t) => `<a class="trade" href="/trades/${t.slug}"><img width="640" height="400" loading="lazy" src="${tradeImg(t)}" alt=""><span><strong>${t.name}</strong><small>${t.short}</small></span></a>`).join("")}</div>`;
const checks = (items) => `<ul class="checks dark-ink">${items.map((p) => `<li>${p}</li>`).join("")}</ul>`;
// Inclusions and exclusions come from the same file the homepage uses, so they never drift apart.
const pkg = (() => { const c = {}; vm.createContext(c); vm.runInContext(readFileSync(join(studio, "package-data.js"), "utf8") + ";this.out={inclusions,exclusions};", c); return c.out; })();
const scope = (n) => pkg.inclusions[n] ? `<details class="scope"><summary><span>What’s included and not included</span></summary><div class="scope-cols"><div><h4>Included</h4><ul class="inc">${pkg.inclusions[n].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div><div><h4>Not included</h4><ul class="exc">${pkg.exclusions[n].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div></details>` : "";
const badgeSrc = (n) => "/studio/img/badges/" + n.toLowerCase().replace(/\s+/g, "-") + ".webp";
const badge = (n, cls = "tier-badge") => existsSync(join(studio, badgeSrc(n).replace("/studio/", ""))) ? `<img class="${cls}" src="${badgeSrc(n)}" alt="" width="240" height="240" loading="lazy">` : "";
const was = (p, std) => std ? `<span class="was">Usually ${p.startsWith("From") ? "from " : ""}<s>${std}${p.includes("/ month") ? " / month" : ""}</s> · save 15%</span>` : "";
const offerBanner = (sub = "Taken off every once-off package and monthly plan. No code needed.") => `<div class="offer-banner" role="note"><div class="offer-num"><span>15</span><i>%<br>OFF</i></div><div class="offer-copy"><p class="offer-kicker">LAUNCH OFFER</p><p class="offer-head">Your first job is 15% off.</p><p class="offer-sub">${sub}</p></div><svg class="offer-stamp" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="44"/><path id="ob-arc" d="M60 60m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0" fill="none" stroke="none"/><text><textPath href="#ob-arc">SAVE 15% · FIRST JOB · SAVE 15% · FIRST JOB ·</textPath></text><text x="60" y="68" text-anchor="middle" class="ob-big">15%</text></svg></div>`;
const priceCards = (rows, pkgParam = true) => `<div class="price-grid">${rows.map(([n, p, d, std]) => `<article class="price-card has-badge has-scope">${badge(n)}<h3>${n}</h3><strong>${p}</strong>${was(p, std)}<p>${d}</p>${scope(n)}<a class="button compact ghost" href="/get-quote${pkgParam ? "?package=" + encodeURIComponent(n) : ""}">Choose ${n}</a></article>`).join("")}</div>`;
const faqBlock = (list) => `<div class="faq-list">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
const faqSchema = (list) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const steps = `<div class="tape" aria-hidden="true"><span>0</span><span>12</span><span>24</span><span>36</span><span>48 H</span></div><ol class="steps"><li><span>1</span><h3>Send the drawings</h3><p>Upload plans and tell us your trade and deadline.</p></li><li><span>2</span><h3>Confirm the scope</h3><p>We check the drawings and agree a fixed fee and turnaround.</p></li><li><span>3</span><h3>Measure and price</h3><p>We mark up quantities and price them with agreed rates.</p></li><li><span>4</span><h3>Review and send</h3><p>Check the markup and estimate, then send your quote.</p></li></ol>`;

// How a trade is priced: our fee by package, what moves it, and the trade's own build-up.
const tradePriced = (t) => { const tp = tradePricing[t.slug]; return `<section class="priced" id="pricing" aria-labelledby="priced-h"><div class="shell content">
<div class="section-head"><div><p class="kicker">HOW IT’S PRICED</p><h2 id="priced-h">How ${t.name.toLowerCase()} is priced.</h2></div><p class="body-copy">Two prices matter: our fixed fee to measure the job, and the price you send the builder. Here’s how both work for ${t.name.toLowerCase()}.</p></div>
<h3 class="priced-sub"><span>01</span> Our fee for the takeoff</h3>
<div class="fee-grid">${onceOff.map(([n, p, , std], i) => `<article class="fee-card has-badge">${badge(n)}<p class="fee-size">${n}</p><strong>${p}</strong>${was(p, std)}<p>${tp.sizes[i]}</p><a class="line" href="/get-quote?trade=${t.slug}&amp;package=${n}">Choose ${n} →</a></article>`).join("")}</div>
<div class="drivers"><p class="kicker">WHAT MOVES THE FEE</p><ul>${tp.drivers.map((d) => `<li>${d}</li>`).join("")}</ul><p class="caption">Prices in AUD, ex GST, with the 15% first-job offer. Large jobs get a fixed fee after we review the drawings.</p></div>
<h3 class="priced-sub"><span>02</span> Your price to the builder</h3>
<div class="buildup"><table><caption class="sr">How a ${t.name.toLowerCase()} estimate is built</caption><thead><tr><th scope="col">Measured item</th><th scope="col">Unit</th><th scope="col">Your rate covers</th></tr></thead><tbody>
${tp.buildup.map(([a, u, c]) => `<tr><th scope="row">${a}</th><td>${u}</td><td>${c}</td></tr>`).join("")}
</tbody><tfoot><tr><td colspan="3"><div class="sum"><span>Quantity × your rate</span><span>+ waste shown separately</span><span>+ your margin</span><span>+ GST shown separately</span><b>= your quote</b></div></td></tr></tfoot></table>
<p class="caption">Use your own rate card, or we add labelled benchmark allowances for you to check. Every number stays editable.</p></div>
</div></section>`; };

const statBand = `<div class="stat-band shell"><div><strong>48 h</strong><span>Eligible small jobs</span></div><div><strong>9</strong><span>Trades covered</span></div><div><strong>A$165.75</strong><span>Fixed fees from, ex GST</span></div><div><strong>8</strong><span>States and territories</span></div></div>`;

const quickQuote = `<form class="quick-quote" action="/get-quote" method="get"><p class="kicker">NEED A PRICE FAST?</p><h2>Get a fixed fee.</h2>
<label>Trade<select name="trade" required><option value="">Choose a trade</option>${trades.map((t) => `<option value="${t.slug}">${t.name}</option>`).join("")}</select></label>
<label>Package<select name="package"><option value="">Not sure</option>${onceOff.map(([n]) => `<option>${n}</option>`).join("")}<option value="monthly">Monthly plan</option></select></label>
<button class="button" type="submit">Continue to your plans</button><p class="caption">Next step: attach your drawings and send.</p></form>`;

const reviews = (list) => `<section class="reviews-wrap" aria-labelledby="rev-h"><div class="shell content"><div class="section-head"><div><p class="kicker">CLIENT REVIEWS</p><h2 id="rev-h">What trades say.</h2></div><p class="placeholder-flag">Placeholder content: swap in real reviews before launch</p></div>
<div class="review-grid">${list.map(([n, r, q]) => `<figure class="review placeholder"><span class="ph-tag">PLACEHOLDER</span><blockquote>${q}</blockquote><figcaption><strong>${n}</strong><span>${r}</span></figcaption></figure>`).join("")}</div></div></section>`;

const calcBand = `<section class="calc-band"><div class="shell calc-band-row"><svg class="calc-band-icon" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="6" width="44" height="52" rx="3"/><rect x="17" y="13" width="30" height="11"/><path d="M19 33h6M29 33h6M39 33h6M19 41h6M29 41h6M39 41h6M19 49h6M29 49h16"/></svg><div><p class="kicker">FREE TOOL</p><h2>Rough budget for a slab?</h2><p>Enter the floor area and get an approximate concrete cost range, built from the same rates and steps we use on full estimates.</p></div><a class="button" href="/concrete-cost-calculator">Open the calculator</a></div></section>`;

const out = {};

// ---- Services ----
out["services.html"] = page({ path: "/services", active: "services", title: "Estimating Services for Australian Trades | Quick Takeoff",
  description: "Quantity takeoffs, trade estimating, tender pricing and builder-ready quotes for Australian subcontractors. Fixed fees from A$165.75 ex GST, editable Excel files.",
  schema: [crumbSchema([["/", "Home"], ["/services", "Services"]]), faqSchema(serviceFaqs), { "@context": "https://schema.org", "@type": "ItemList", name: "Quick Takeoff services", itemListElement: services.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: ORIGIN + "/services/" + x.slug, name: x.name })) }],
  body: `<section class="page-hero svc-hero"><div class="page-hero-bg" style="background-image:url('${img("hero-4").src}')" role="img" aria-label="${esc(img("hero-4").alt)}"></div><div class="shell page-hero-inner svc-hero-grid"><div><p class="kicker">ESTIMATING SERVICES</p><h1>Every estimate a trade needs.</h1><p class="lead">From the first measured square metre to a quote in your branding. Order one service or the whole job, at a fixed fee agreed before we start.</p><div class="actions"><a class="button" href="/samples">See sample files</a><a class="line" href="#all-services">Browse services</a></div></div>${quickQuote}</div></section>
${statBand}
${crumbs([["/", "Home"], ["/services", "Services"]])}
<section class="shell content glance"><div class="glance-copy"><p class="kicker">AT A GLANCE</p><h2>One estimator for every stage of a trade job.</h2>
<p class="body-copy">Most subcontractors don’t lose jobs on workmanship. They lose them on time spent measuring at night and on prices built from guesses. Quick Takeoff does the measuring and the maths, then hands everything back in files you can open, check and change.</p>
<p class="body-copy">Each service works on its own, and each one builds on the last. Start with quantities if you price your own work. Add pricing when you want a checked number. Add a branded quote when you want something ready to send.</p>
<figure class="split-img"><img src="${img("svc-takeoff").src}" alt="${esc(img("svc-takeoff").alt)}" width="800" height="500" loading="lazy"></figure>
<h2 class="glance-h">Made for busy trades.</h2><p class="body-copy">No software to learn and no subscription to start. Send the drawings, agree the fee, and get the files back within the agreed turnaround. Monthly plans are there for crews that price every week.</p></div>
<aside class="glance-side"><div class="side-card"><p class="kicker">START HERE</p><h3>Not sure which service?</h3><p class="caption">Send the plans and pick “Not sure”. We’ll suggest the right package with the fee.</p><a class="button" href="/get-quote">Send your plans</a></div>
<div class="side-card side-list"><p class="kicker">WHY TRADES USE US</p>${checks(["Fixed fee agreed before work starts", "Every quantity shown on marked-up drawings", "Excel and PDF files you can edit", "Your rates, or clearly labelled allowances", "Australia-wide, prices in AUD"])}</div></aside></section>
<section class="options-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">BUNDLED OR SEPARATE</p><h2>Buy the part you need.</h2></div><p class="body-copy">Takeoff, estimate and quote stack on top of each other. Upgrade later and you only pay the difference.</p></div>
<div class="option-grid">${serviceOptions.map((o, i) => `<article class="option"><p class="option-tag"><span>${String(i + 1).padStart(2, "0")}</span>${o.tag}</p><h3>${o.name}</h3><ul>${o.gets.map((g) => `<li>${g}</li>`).join("")}</ul><p class="option-best"><strong>Best when</strong> ${o.best}</p><a class="line" href="${o.link}">Details →</a></article>`).join("")}</div></div></section>
<section class="shell content" id="all-services"><div class="section-head"><div><p class="kicker">ALL SERVICES</p><h2>What we offer.</h2></div><a class="line" href="/pricing">Pricing →</a></div>${serviceCards(services)}
<div class="section-head by-trade"><div><p class="kicker">BY TRADE</p><h2>Estimating for your trade.</h2></div><a class="line" href="/trades">All trades →</a></div>${tradeCards(trades)}</section>
<section class="process-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">HOW EVERY SERVICE STARTS</p><h2>Four steps, every job.</h2></div><a class="button compact" href="/get-quote">Start step one</a></div>${steps}</div></section>
${reviews(placeholderReviews)}
<section class="shell content faq-wrap"><div><p class="kicker">SERVICE QUESTIONS</p><h2>Choosing a service.</h2><p class="body-copy">More answers on the <a href="/faq">FAQ page</a>.</p></div>${faqBlock(serviceFaqs)}</section>
${ctaBand("Not sure which service you need?", "Send the drawings with a short note. We’ll recommend the right package and confirm the fee first.")}` });

for (const s of services) {
  const others = services.filter((x) => x !== s);
  const im = img(s.img);
  out["services/" + s.slug + ".html"] = page({ path: "/services/" + s.slug, active: "services", title: `${s.name} Services Australia | Quick Takeoff`, description: `${s.intro} Fixed fees from A$165.75 ex GST.`, ogImage: im.src,
    schema: [crumbSchema([["/", "Home"], ["/services", "Services"], ["/services/" + s.slug, s.name]]), { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.intro, areaServed: "AU", provider: { "@type": "ProfessionalService", name: "Quick Takeoff", url: ORIGIN } }],
    body: `${pageHero({ kicker: "SERVICES", h1: s.name + ".", lead: s.intro, image: s.img })}
${crumbs([["/", "Home"], ["/services", "Services"], ["/services/" + s.slug, s.name]])}
<section class="shell content split"><div><p class="kicker">WHAT YOU GET</p><h2>What’s included.</h2>${checks(s.points)}<p class="who"><strong>Best for:</strong> ${s.who}</p></div><figure class="split-img"><img src="${im.src}" alt="${esc(im.alt)}" width="640" height="480" loading="lazy"></figure></section>
${s.slug === "quantity-takeoff" ? liveTakeoff() : ""}<section class="audience-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">TRADES</p><h2>Available for every trade we cover.</h2></div><a class="line" href="/trades">All trades →</a></div>${tradeCards(trades.slice(0, 6))}</div></section>
<section class="shell content"><div class="section-head"><div><p class="kicker">MORE SERVICES</p><h2>Related services.</h2></div></div>${serviceCards(others)}</section>
${ctaBand()}` });
}

// ---- Trades ----
out["trades.html"] = page({ path: "/trades", active: "trades", title: "Trades We Estimate | Quantity Takeoffs by Trade | Quick Takeoff",
  description: "Concrete, carpentry, painting, fit-out, tiling, flooring, plastering, waterproofing and render takeoffs for Australian subcontractors.",
  schema: [crumbSchema([["/", "Home"], ["/trades", "Trades"]])],
  body: `${pageHero({ kicker: "TRADE COVERAGE", h1: "Trades we cover.", lead: "Nine residential and light commercial trades, each measured the way that trade prices its work.", image: "hero-3" })}
${crumbs([["/", "Home"], ["/trades", "Trades"]])}
${ticker()}
<section class="shell content">${tradeCards(trades)}<p class="caption">Trade images are illustrative. Need a trade that isn’t listed? <a href="/get-quote">Ask us</a>.</p></section>
${ctaBand()}` });

for (const t of trades) {
  const others = trades.filter((x) => x !== t).slice(0, 3);
  out["trades/" + t.slug + ".html"] = page({ path: "/trades/" + t.slug, active: "trades", title: `${t.name} Takeoff & Estimating Services | Quick Takeoff`, description: `${t.name} quantity takeoffs and estimates for Australian subcontractors. ${t.intro}`, ogImage: tradeImg(t),
    schema: [crumbSchema([["/", "Home"], ["/trades", "Trades"], ["/trades/" + t.slug, t.name]]), { "@context": "https://schema.org", "@type": "Service", name: t.name + " estimating", serviceType: "Quantity takeoff", description: t.intro, areaServed: "AU", provider: { "@type": "ProfessionalService", name: "Quick Takeoff", url: ORIGIN } }],
    body: `<section class="page-hero"><div class="page-hero-bg" style="background-image:url('${tradeImg(t)}')" role="img" aria-label="${esc(t.name)} work"></div><div class="shell page-hero-inner">${target}<p class="kicker">TRADE ESTIMATING</p><h1>${t.name} estimating.</h1><p class="lead">${t.intro}</p><div class="actions"><a class="button" href="/get-quote?trade=${t.slug}">Price a ${t.name.toLowerCase()} job</a><a class="line" href="#pricing">How it’s priced</a></div></div></section>
${crumbs([["/", "Home"], ["/trades", "Trades"], ["/trades/" + t.slug, t.name]])}
<section class="shell content split"><div><p class="kicker">WHAT WE MEASURE</p><h2>Measured the way you price.</h2>${checks(t.measures)}<dl class="facts"><div><dt>Units</dt><dd>${t.units}</dd></div><div><dt>Typical jobs</dt><dd>${t.jobs}</dd></div><div><dt>Turnaround</dt><dd>48 hours for eligible small jobs</dd></div></dl></div>
<aside class="side-card"><p class="kicker">FIXED FEES</p><h3>${t.name} packages</h3><ul class="mini-prices">${onceOff.map(([n, p, , std]) => `<li><span>${n}</span><strong><s>${std}</s> ${p}</strong></li>`).join("")}</ul><p class="caption">Prices ex GST and include the 15% first-job offer.</p><a class="button" href="/get-quote?trade=${t.slug}">Get a fixed fee</a><a class="line side-jump" href="#pricing">How ${t.name.toLowerCase()} is priced ↓</a></aside></section>
${tradePriced(t)}
${t.slug === "concrete" ? calcBand : ""}
<section class="audience-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">WHAT YOU GET</p><h2>Every ${t.name.toLowerCase()} estimate includes.</h2></div></div>${checks(["Marked-up drawings showing every measured item", "Quantity schedule in Excel", "Editable estimate using your rates or labelled allowances", "Quote in your branding with inclusions and exclusions", "Questions for the builder before you lock in the price"])}</div></section>
<section class="shell content"><div class="section-head"><div><p class="kicker">OTHER TRADES</p><h2>Related trades.</h2></div><a class="line" href="/trades">All trades →</a></div>${tradeCards(others)}</section>
${ctaBand()}` });
}

// ---- Service areas ----
{ const im = img("areas");
out["service-areas.html"] = page({ path: "/service-areas", active: "areas", title: "Service Areas | Trade Estimating Across Australia | Quick Takeoff",
  description: "Quick Takeoff works from drawings for subcontractors in every Australian state and territory, from our base in Melbourne.", ogImage: im.src,
  schema: [crumbSchema([["/", "Home"], ["/service-areas", "Service areas"]])],
  body: `${pageHero({ kicker: "SERVICE AREAS", h1: "Australia-wide, from Melbourne.", lead: "We work from your drawings, so location doesn’t matter. Send plans from any state or territory.", image: "areas" })}
${crumbs([["/", "Home"], ["/service-areas", "Service areas"]])}
<section class="shell content"><ul class="area-grid">${areas.map(([n, d]) => `<li><strong>${n}</strong><span>${d}</span></li>`).join("")}</ul></section>
<section class="shell content split"><div><p class="kicker">REMOTE BY DESIGN</p><h2>Why location doesn’t slow us down.</h2>${checks(["Plans arrive by upload or email, so there’s no travel time", "Quotes in Australian dollars with GST shown separately", "Melbourne business hours, with tender deadlines agreed up front", "Site-specific items listed as assumptions for you to check"])}</div><figure class="split-img"><img src="${im.src}" alt="${esc(im.alt)}" width="640" height="480" loading="lazy"></figure></section>
${ctaBand()}` }); }

// ---- About ----
{ const im = img("about");
out["about.html"] = page({ path: "/about", active: "about", title: "About Quick Takeoff | Melbourne Trade Estimating", description: "Quick Takeoff is a Melbourne-based estimating service that measures and prices trade packages for Australian subcontractors.", ogImage: im.src,
  schema: [crumbSchema([["/", "Home"], ["/about", "About"]])],
  body: `${pageHero({ kicker: "COMPANY", h1: "About Quick Takeoff.", lead: "We measure and price trade packages so subcontractors can spend their time on the tools, not on the drawings.", image: "about", cta: false })}
${crumbs([["/", "Home"], ["/about", "About"]])}
<section class="shell content split"><figure class="split-img"><img src="${im.src}" alt="${esc(im.alt)}" width="640" height="480" loading="lazy"></figure><div><p class="kicker">WHO WE ARE</p><h2>Estimating for the people who do the work.</h2><p class="body-copy">Quick Takeoff is based in Melbourne and works with trade subcontractors across Australia. We focus on one trade at a time, so every takeoff is measured the way that trade actually prices its work.</p><p class="body-copy">You get the quantities, the marked-up drawings and an editable estimate. You stay in control of the rates, the margin and the final price.</p></div></section>
<section class="included-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">HOW WE WORK</p><h2>What you can expect.</h2></div></div><div class="why-grid on-dark"><div><strong>01</strong><h3>Fee first</h3><p>We agree the scope, fee and deadline before work starts.</p></div><div><strong>02</strong><h3>Shown, not hidden</h3><p>Every quantity traces back to a marked-up drawing.</p></div><div><strong>03</strong><h3>Your numbers</h3><p>Your rates and margin, in a file you can edit.</p></div><div><strong>04</strong><h3>Plain English</h3><p>Clear inclusions, exclusions and questions for the builder.</p></div></div></div></section>
${ctaBand()}` }); }

// ---- Pricing ----
out["pricing.html"] = page({ path: "/pricing", active: "pricing", title: "Pricing | Fixed-Fee Takeoffs from A$165.75 | Quick Takeoff", description: "Fixed-fee trade takeoffs and estimates from A$165.75 ex GST, plus monthly plans for busy trades. 15% off your first job.",
  schema: [crumbSchema([["/", "Home"], ["/pricing", "Pricing"]])],
  body: `${pageHero({ kicker: "PRICING", h1: "Fixed fees. No surprises.", lead: "Choose a once-off package or a monthly plan. We confirm the fee before any work starts.", image: "hero-2", cta: false })}
${crumbs([["/", "Home"], ["/pricing", "Pricing"]])}
<section class="shell content offer-wrap">${offerBanner()}</section>
<section class="shell content"><div class="section-head"><div><p class="kicker">ONCE-OFF PACKAGES</p><h2>Price a single job.</h2></div><span class="offer">15% off your first job</span></div>${priceCards(onceOff)}<p class="caption">Prices include the 15% first-job offer. All prices in AUD, ex GST.</p></section>
<section class="audience-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">MONTHLY PLANS</p><h2>For trades that quote every week.</h2></div><span class="offer">15% off launch pricing</span></div>${priceCards(monthly)}<p class="caption">Monthly fees include 15% launch pricing. All prices in AUD, ex GST.</p></div></section>
<section class="shell content faq-wrap"><div><p class="kicker">PRICING QUESTIONS</p><h2>Good to know.</h2></div>${faqBlock(faqs.filter(([q]) => /package|revised|Is the fee|rates/.test(q)))}</section>
${ctaBand()}` });

// ---- Samples ----
{ const im = img("samples");
out["samples.html"] = page({ path: "/samples", active: "", title: "Sample Takeoffs & Estimates | Quick Takeoff", description: "See what a Quick Takeoff deliverable looks like: marked-up drawings, a quantity schedule, an editable estimate and a branded quote.", ogImage: im.src,
  schema: [crumbSchema([["/", "Home"], ["/samples", "Samples"]])],
  body: `${pageHero({ kicker: "SAMPLES", h1: "See what you’ll receive.", lead: "Illustrative examples of the files that land in your inbox. Real jobs follow your drawings and scope.", image: "samples", cta: false })}
${crumbs([["/", "Home"], ["/samples", "Samples"]])}
<section class="shell content sample-grid">
<figure><img src="/sample-floor-plan.webp" alt="Sample floor plan used for a takeoff" loading="lazy" width="800" height="600"><figcaption><strong>Drawings in</strong> A floor plan as received from the builder.</figcaption></figure>
<figure><img src="/slab-takeoff-isometric.svg" alt="Illustrative slab takeoff showing measured layers" loading="lazy" width="800" height="600"><figcaption><strong>Takeoff</strong> Measured layers for a slab: area, edges, thickenings and mesh.</figcaption></figure>
<figure><img src="${im.src}" alt="${esc(im.alt)}" loading="lazy" width="800" height="600"><figcaption><strong>Markup</strong> Colour-coded drawings showing every measured item.</figcaption></figure>
</section>
${liveTakeoff()}
<section class="audience-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">FILES YOU GET</p><h2>Every job includes.</h2></div></div>${checks(["PDF marked-up drawings", "XLSX editable estimate", "PDF quote in your branding", "CSV quantity schedule on request"])}</div></section>
${ctaBand()}` }); }

// ---- FAQ ----
out["faq.html"] = page({ path: "/faq", active: "", title: "Frequently Asked Questions | Quick Takeoff", description: "Answers about turnaround, what to send, revisions, rates and how Quick Takeoff prices trade takeoffs.",
  schema: [crumbSchema([["/", "Home"], ["/faq", "FAQ"]]), faqSchema(faqs)],
  body: `${pageHero({ kicker: "FAQ", h1: "Questions, answered.", lead: "Everything subcontractors usually ask before sending their first job.", image: "hero-4", cta: false })}
${crumbs([["/", "Home"], ["/faq", "FAQ"]])}
<section class="shell content faq-wrap"><div><p class="kicker">GOOD TO KNOW</p><h2>Before you start.</h2><p class="body-copy">Can’t see your question? <a href="/get-quote">Send your plans</a> with a note and we’ll answer it with your fee.</p></div>${faqBlock(faqs)}</section>
${ctaBand()}` });

// ---- Get a quote ----
{ const im = img("contact");
const form = readFileSync(join(studio, "index.html"), "utf8").match(/<form id="request-form"[\s\S]*?<\/form>/)[0];
out["get-quote.html"] = page({ path: "/get-quote", active: "", title: "Get a Quote | Send Your Plans | Quick Takeoff", description: "Send your drawings and get a fixed fee and turnaround for your trade takeoff before any work starts.", scripts: ["/studio/request.js"], ogImage: im.src,
  schema: [crumbSchema([["/", "Home"], ["/get-quote", "Get a quote"]])],
  body: `${pageHero({ kicker: "GET A QUOTE", h1: "Send your plans.", lead: "Tell us about the job and upload your drawings or share a cloud link. We reply with a fixed fee and turnaround before any work starts.", image: "contact", cta: false })}
${crumbs([["/", "Home"], ["/get-quote", "Get a quote"]])}
<section class="request-wrap flat"><div class="shell content request"><div class="request-copy"><p class="kicker">WHAT HAPPENS NEXT</p><h2>No obligation.</h2><div class="mail-card"><p class="kicker">PREFER EMAIL?</p><p>Email your drawings, trade and deadline to</p><a class="mail-link" href="${MAILTO}">${EMAIL}</a><p class="mail-or">Or call or text <a href="${TEL}">${PHONE}</a></p><p class="caption">Or use the form below to attach your drawings. We reply with a fixed fee and turnaround.</p></div>${checks(["We check your drawings and scope", "You get a fixed fee and turnaround", "Nothing is charged until you accept", "First job 15% off"])}<figure class="split-img small"><img src="${im.src}" alt="${esc(im.alt)}" width="640" height="420" loading="lazy"></figure></div>${form}</div></section>` }); }

// ---- Concrete cost calculator ----
{
const money = (n) => "A$" + Math.round(n).toLocaleString("en-AU");
const examples = [
  ["House slab, 150 m², class M", { type: "house", area: 150, siteClass: "M" }],
  ["House slab, 200 m², class M", { type: "house", area: 200, siteClass: "M" }],
  ["House slab, 300 m², class H1", { type: "house", area: 300, siteClass: "H1" }],
  ["Double garage slab, 36 m²", { type: "shed", area: 36 }],
  ["Driveway, 50 m², 100 mm", { type: "driveway", area: 50 }],
  ["Exposed aggregate driveway, 50 m²", { type: "driveway", area: 50, finish: "exposed" }],
].map(([label, i]) => { const r = estimate({ grade: 25, finish: "standard", access: "easy", thickness: 0.1, ...i }); const q = new URLSearchParams({ type: i.type, area: i.area, ...(i.siteClass ? { class: i.siteClass } : {}), ...(i.finish ? { finish: i.finish } : {}) }); return { label, r, href: "/concrete-cost-calculator?" + q.toString() }; });
const calcFaqs = [
  ["How accurate is the calculator?", "It gives a budget range to check whether a job is in the right ballpark. It doesn’t see your drawings, soil report or site, so a real price can land outside the range. Use it for early planning only, never to quote or sign a contract."],
  ["Why do I get a range and not one price?", "Every slab has unknowns: beam layout, set-downs, site cut, access and the day’s concrete price. We show the mid-point less 10% up to plus 20%, because those unknowns usually push prices up, not down."],
  ["Where do the rates come from?", `From our own estimating rate library for ${RATES.region}, last reviewed ${RATES.reviewed}. It uses the same supply rates, crew day rates, wastage, supervision, overheads, contingency and margin we use on full estimates. Prices in other cities and regional areas differ.`],
  ["What is a site class and where do I find mine?", "Site class describes how much the soil moves (AS 2870). It’s on the soil report and the engineer’s slab drawings. Reactive clay needs deeper, more heavily reinforced beams, so the class changes the price a lot. If you don’t know it, M is a middle starting point, but check the report."],
  ["Why is the cost per m² so high on small jobs?", "Some costs are the same whatever the size: steel delivery, plant hire, a minimum concrete load, the crew’s first day and the pump. On a small slab those fixed costs are spread over fewer square metres."],
  ["Does the price include GST?", "The range is shown ex GST, like trade quotes. The mid-point is also shown inc GST (10%)."],
  ["Can I send this number to a builder or client?", "No. It isn’t a quote and it isn’t based on your job. For a price you can stand behind, send the drawings and we’ll measure the actual slab, beams and edges."],
];
const included = ["Concrete supply with 5% waste", "Mesh with laps and offcuts, trench mesh for beams", "Bar chairs, tie wire and steel delivery", "Edge formwork, sand or rock base, vapour barrier", "Concreters, steel fixers (house slabs), plant and pump", "Curing, washout, bin, test and inspections where needed", "Supervision, overheads, contingency and margin"];
const excluded = ["Site cut, fill, retaining and rock removal", "Demolition and removal of old concrete", "Piers, piles and engineering for class P sites", "Stormwater, drainage and plumbing under the slab", "Termite protection and waterproofing", "Set-downs, steps, rebates and insulation (waffle pods)", "Engineering, permits, soil tests and surveys", "Decorative finishes beyond exposed aggregate"];
const radio = (name, list, checked) => list.map(([v, l, hint]) => `<label class="seg"><input type="radio" name="${name}" value="${v}"${v === checked ? " checked" : ""}><span>${l}${hint ? `<small>${hint}</small>` : ""}</span></label>`).join("");

out["concrete-cost-calculator.html"] = page({ path: "/concrete-cost-calculator", active: "calc", title: "Concrete Slab Cost Calculator Australia | Rough Budget Range | Quick Takeoff",
  description: "Free concrete cost calculator for house slabs, garage slabs and driveways. Enter the floor area for an approximate budget range in AUD. A rough guide, not a quote.",
  modules: ["/studio/concrete-calc.js"], ogImage: tradeImg(trades.find((t) => t.slug === "concrete")),
  schema: [crumbSchema([["/", "Home"], ["/concrete-cost-calculator", "Concrete cost calculator"]]), faqSchema(calcFaqs), { "@context": "https://schema.org", "@type": "WebApplication", name: "Concrete slab cost calculator", applicationCategory: "BusinessApplication", operatingSystem: "Any", url: ORIGIN + "/concrete-cost-calculator", offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" }, description: "Approximate budget range for concrete slabs and driveways from floor area." }],
  body: `${pageHero({ kicker: "FREE TOOL · ROUGH GUIDE", h1: "Concrete cost calculator.", lead: "Enter a floor area and get an approximate budget range for a house slab, garage slab or driveway. It uses the rates and steps from our full estimates, but it can’t see your job, so treat it as a starting point only.", image: "hero-1", cta: false })}
${crumbs([["/", "Home"], ["/concrete-cost-calculator", "Concrete cost calculator"]])}
<section class="shell content calc-wrap" aria-labelledby="calc-h">
<div class="approx-banner" role="note"><strong>Approximate only.</strong> This is not a quote. It assumes a typical slab layout and ${RATES.region} rates reviewed ${RATES.reviewed}. Real prices depend on your drawings, soil report, site and contractor.</div>
<h2 id="calc-h" class="sr">Calculator</h2>
<div class="calc">
<form id="calc-form" class="calc-form" data-type="house" novalidate>
<fieldset><legend><span>01</span> What are you pouring?</legend><div class="seg-row seg-3">${radio("type", Object.entries(JOB_TYPES).map(([v, l]) => [v, l.replace(/ \(.*\)/, ""), v === "house" ? "Stiffened raft" : v === "shed" ? "Thickened edges" : "Paths too"]), "house")}</div></fieldset>
<fieldset><legend><span>02</span> Floor area</legend>
<div class="area-row"><label class="area-input"><span class="sr">Floor area in square metres</span><input id="area" name="area" type="number" inputmode="decimal" min="5" max="2000" step="1" value="200" aria-describedby="area-err area-help"><b>m²</b></label><input id="area-range" type="range" min="5" max="600" step="1" value="200" aria-label="Floor area slider"></div>
<p id="area-err" class="field-err" hidden>Enter an area between 5 and 2,000 m².</p>
<details class="lw"><summary>Don’t know the area? Use length × width</summary><div class="lw-row"><label>Length (m)<input id="len" type="number" inputmode="decimal" min="0" step="0.1"></label><span aria-hidden="true">×</span><label>Width (m)<input id="wid" type="number" inputmode="decimal" min="0" step="0.1"></label></div><p class="caption">For an L-shaped slab, add the two rectangles together. A house slab is usually the ground-floor area including the garage and porch.</p></details>
<p id="area-help" class="caption">The slab footprint, not the total floor area of a double-storey house.</p></fieldset>
<fieldset data-show="house"><legend><span>03</span> Site class</legend><div class="seg-row seg-5">${radio("siteClass", Object.entries(SITE_CLASSES).map(([k, c]) => [k, k === "A" ? "A / S" : k === "E" ? "E / P" : k, c.label.replace(/^[^(]*\(|\)$/g, "")]), "M")}</div><p class="caption">It’s on the soil report or engineer’s drawings. Not sure? Leave it on M and check later. Class P sites need an engineer, so treat the range as a minimum.</p></fieldset>
<fieldset data-show="slab"><legend><span>03</span> Thickness</legend><div class="seg-row seg-2">${radio("thickness", [["0.1", "100 mm", "Paths, sheds, cars"], ["0.125", "125 mm", "Heavier vehicles"]], "0.1")}</div></fieldset>
<fieldset><legend><span>04</span> Details</legend>
<div class="detail-grid">
<label class="sel">Concrete strength<select name="grade"><option value="20">20 MPa</option><option value="25" selected>25 MPa (most common)</option><option value="32">32 MPa</option></select></label>
<div class="mini-seg" role="radiogroup" aria-label="Finish"><span class="mini-label">Finish</span>${radio("finish", [["standard", "Standard"], ["exposed", "Exposed aggregate"]], "standard")}</div>
<div class="mini-seg" role="radiogroup" aria-label="Site access"><span class="mini-label">Access</span>${radio("access", [["easy", "Easy, truck can reach"], ["tight", "Tight or sloping"]], "easy")}</div>
<label class="tick"><input type="checkbox" name="pump" value="1"><span>Add a concrete pump <small>Always included for house slabs and tight access</small></span></label>
</div></fieldset>
<label class="ack"><input type="checkbox" name="ack" value="1" required><span><strong>I understand this is a rough guide, not a quote.</strong> The real price can be higher or lower.</span></label>
<button class="button" type="submit">Show my range</button>
</form>
<aside class="calc-side"><div id="calc-result" class="calc-result locked" aria-live="polite"><p class="kicker">YOUR BUDGET RANGE</p><p class="lock-msg">The calculator needs JavaScript. You can still <a href="/get-quote?trade=concrete">send your plans</a> for a measured price.</p></div></aside>
</div></section>

<section class="audience-wrap"><div class="shell content incl-grid">
<div><p class="kicker">ALLOWED FOR</p><h2>What the range includes.</h2>${checks(included)}</div>
<div><p class="kicker">NOT INCLUDED</p><h2>What it leaves out.</h2><ul class="crosses">${excluded.map((x) => `<li>${x}</li>`).join("")}</ul><p class="caption">These items often cost more than the slab itself on sloping or reactive sites.</p></div>
</div></section>

<section class="shell content"><div class="section-head"><div><p class="kicker">HOW IT WORKS</p><h2>Built like a real estimate, just with guesses.</h2></div><p class="body-copy">A full estimate measures every beam on the drawings. The calculator replaces those measurements with typical allowances, then runs the same steps.</p></div>
<ol class="method"><li><span>1</span><h3>Assume the shape</h3><p>From the area and site class we estimate edge length, beam length and concrete volume per m².</p></li><li><span>2</span><h3>Count the materials</h3><p>Concrete, mesh sheets, trench mesh, chairs, formwork and base, with standard waste added.</p></li><li><span>3</span><h3>Price the crew</h3><p>Crew days from typical output rates, plus plant and pump. Exposed finishes and tight access take longer.</p></li><li><span>4</span><h3>Add the markups</h3><p>Supervision ${RATES.supervision * 100}% on labour, overheads ${RATES.overheads * 100}%, contingency ${RATES.contingency * 100}% and margin ${RATES.margin * 100}%. Then a −10% to +20% range.</p></li></ol>
<div class="buildup class-table"><table><caption>House slab allowances by site class</caption><thead><tr><th scope="col">Site class</th><th scope="col">Concrete per m² of slab</th><th scope="col">Beams per m²</th><th scope="col">Reinforcement</th></tr></thead><tbody>${Object.entries(SITE_CLASSES).map(([k, c]) => `<tr><th scope="row">${c.label}</th><td>${c.thk.toFixed(2)} m³</td><td>${c.beams.toFixed(2)} lm + edges</td><td>${c.mesh} mesh, ${c.trench} trench mesh</td></tr>`).join("")}</tbody></table><p class="caption">Typical allowances only. Your engineer’s design sets the real beam sizes and spacing.</p></div>
</section>

<section class="audience-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">WORKED EXAMPLES</p><h2>Typical ranges.</h2></div><p class="body-copy">Calculated with the same tool, at 25 MPa, easy access, ${RATES.region} rates. Tap a row to load it.</p></div>
<div class="buildup"><table class="examples"><thead><tr><th scope="col">Job</th><th scope="col">Range, ex GST</th><th scope="col">Per m²</th><th scope="col">Concrete</th></tr></thead><tbody>${examples.map((e) => `<tr><th scope="row"><a href="${e.href}">${e.label}</a></th><td>${money(e.r.low)} – ${money(e.r.high)}</td><td>${money(e.r.perM2Low)} – ${money(e.r.perM2High)}</td><td>${e.r.quantities.concreteM3.toFixed(1)} m³</td></tr>`).join("")}</tbody></table></div></div></section>

<section class="shell content faq-wrap"><div><p class="kicker">CALCULATOR QUESTIONS</p><h2>Before you rely on it.</h2><p class="body-copy">Need a measured price? <a href="/trades/concrete">See how we price concrete</a>.</p></div>${faqBlock(calcFaqs)}</section>
${ctaBand("Want a number you can quote from?", "Send the drawings. We measure the actual slab, beams, set-downs and edges, and price them with your rates or ours.")}` });
}

// ---- Search engines ----
const sitemapPaths = ["/", ...Object.keys(out).map((f) => "/" + f.replace(/\.html$/, ""))];
writeFileSync(join(root, "public/sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(root, "public/robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

for (const [file, html] of Object.entries(out)) {
  const p = join(studio, file);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, html);
}

// Keep the hand-written homepage and written-quote page on the shared header and footer.
for (const [file, active] of [["index.html", "home"], ["quote.html", ""]]) {
  const p = join(studio, file);
  let html = readFileSync(p, "utf8");
  if (file === "index.html") html = html.replace('<meta name="robots" content="noindex,nofollow">', '<meta name="robots" content="index,follow">');
  html = html.replace(/<!--HEADER-->[\s\S]*?<!--\/HEADER-->/, header(active)).replace(/<!--FOOTER-->[\s\S]*?<!--\/FOOTER-->/, footer());
  html = html.replace(/(<!--HERO-SLIDES-->)[\s\S]*?(<!--\/HERO-SLIDES-->)/, (_, a, b) => a + ["hero-1", "hero-2", "hero-3", "hero-4"].map((s, i) => { const im = img(s); return `<div class="hero-slide${i ? "" : " is-on"}" style="background-image:url('${im.src}')" role="img" aria-label="${esc(im.alt)}"></div>`; }).join("") + b);
  html = html.replace(/(<!--LIVE-->)[\s\S]*?(<!--\/LIVE-->)/, (_, a, b) => a + liveTakeoff() + b);
  html = html.replace(/(<!--TICKER-->)[\s\S]*?(<!--\/TICKER-->)/, (_, a, b) => a + ticker() + b);
  html = html.replace(/(<!--HERO-VIDEO-->)[\s\S]*?(<!--\/HERO-VIDEO-->)/, (_, a, b) => a + heroVideo() + b);
  html = html.replace(/(<!--SERVICE-CARDS-->)[\s\S]*?(<!--\/SERVICE-CARDS-->)/, (_, a, b) => a + serviceCards(services) + b);
  writeFileSync(p, html);
}

// Prompt sheet for the image generator.
const sheet = ["# Image prompts", "", "Generate each image at 16:9, at least 1600 px wide. Save it as WebP at the path shown, then run `npm run pages` and commit.", ""];
for (const [slot, s] of Object.entries(imageSlots)) sheet.push(`## ${slot}`, "", `- Save as: \`public/studio/img/site/${slot}.webp\``, `- Alt text: ${s.alt}`, "", "```text", s.prompt, "```", "");
writeFileSync(join(root, "KREA-PROMPTS.md"), sheet.join("\n"));
console.log("Built " + Object.keys(out).length + " pages.");
