// Builds the static multi-page site into public/studio from scripts/site-data.mjs.
// Run with: npm run pages
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { imageSlots, services, trades, areas, onceOff, monthly, faqs, tradePricing, serviceOptions, serviceFaqs, placeholderReviews } from "./site-data.mjs";
import { liveTakeoff } from "./live-takeoff.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const studio = join(root, "public/studio");
const ORIGIN = "https://quick-takeoff.vercel.app";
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
  return `<!--HEADER--><header class="site-header"><div class="shell nav"><a class="brand" href="/" aria-label="Quick Takeoff home"><img class="logo" src="/studio/img/logo.webp" alt="Quick Takeoff" width="132" height="44"></a>
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><b class="sr">Menu</b></button>
<nav id="site-nav" aria-label="Main navigation"><ul class="menu">
<li><a href="/"${a("home")}>Home</a></li>
${drop("services", "Services", "/services", services.map((s) => ["/services/" + s.slug, s.name]), "All services")}
${drop("trades", "Trades", "/trades", trades.map((t) => ["/trades/" + t.slug, t.name]), "All trades")}
<li><a href="/service-areas"${a("areas")}>Service Areas</a></li>
<li><a href="/pricing"${a("pricing")}>Pricing</a></li>
<li><a href="/about"${a("about")}>Company</a></li>
<li class="menu-cta"><a class="button compact" href="/get-quote">Get a quote</a></li>
</ul></nav></div></header><!--/HEADER-->`;
}

export function footer() {
  const col = (h, items) => `<div><h2>${h}</h2><ul>${items.map(([href, l]) => `<li><a href="${href}">${l}</a></li>`).join("")}</ul></div>`;
  return `<!--FOOTER--><footer class="site-footer"><div class="shell foot-grid">
<div class="foot-brand"><img class="logo" src="/studio/img/logo.webp" alt="Quick Takeoff" width="132" height="44"><p>Quantity takeoffs, editable estimates and builder-ready quotes for Australian trade subcontractors.</p><p class="foot-meta">Melbourne · Australia-wide</p><a class="button compact" href="/get-quote">Send your plans</a></div>
${col("Company", [["/about", "About us"], ["/pricing", "Pricing"], ["/samples", "Samples"], ["/faq", "FAQ"], ["/service-areas", "Service areas"], ["/get-quote", "Get a quote"]])}
${col("Services", [...services.map((s) => ["/services/" + s.slug, s.name]), ["/services", "All services"]])}
${col("Trades", [...trades.map((t) => ["/trades/" + t.slug, t.name]), ["/trades", "All trades"]])}
</div><div class="shell foot-base"><span>© Quick Takeoff</span><span>Design preview · No live enquiries</span></div></footer><!--/FOOTER-->`;
}

function page({ path, title, description, active, body, schema = [], scripts = [], ogImage }) {
  const url = ORIGIN + path;
  const og = ORIGIN + (ogImage || img("hero-1").src);
  const ld = schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("");
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}"><meta name="theme-color" content="#0c2340">
<meta property="og:type" content="website"><meta property="og:locale" content="en_AU"><meta property="og:site_name" content="Quick Takeoff"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta name="twitter:card" content="summary_large_image">
${ld}<link rel="stylesheet" href="/studio/main.css"><link rel="stylesheet" href="/studio/theme.css"><link rel="stylesheet" href="/studio/motion.css"><link rel="preload" href="/fonts/big-shoulders-display-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin><script src="/studio/package-data.js" defer></script><script src="/studio/site.js" defer></script>${scripts.map((s) => `<script src="${s}" defer></script>`).join("")}</head><body class="studio-home inner">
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
const priceCards = (rows, pkgParam = true) => `<div class="price-grid">${rows.map(([n, p, d]) => `<article class="price-card"><h3>${n}</h3><strong>${p}</strong><p>${d}</p><a class="button compact ghost" href="/get-quote${pkgParam ? "?package=" + encodeURIComponent(n) : ""}">Choose ${n}</a></article>`).join("")}</div>`;
const faqBlock = (list) => `<div class="faq-list">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
const faqSchema = (list) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const steps = `<div class="tape" aria-hidden="true"><span>0</span><span>12</span><span>24</span><span>36</span><span>48 H</span></div><ol class="steps"><li><span>1</span><h3>Send the drawings</h3><p>Upload plans and tell us your trade and deadline.</p></li><li><span>2</span><h3>Confirm the scope</h3><p>We check the drawings and agree a fixed fee and turnaround.</p></li><li><span>3</span><h3>Measure and price</h3><p>We mark up quantities and price them with agreed rates.</p></li><li><span>4</span><h3>Review and send</h3><p>Check the markup and estimate, then send your quote.</p></li></ol>`;

// How a trade is priced: our fee by package, what moves it, and the trade's own build-up.
const tradePriced = (t) => { const tp = tradePricing[t.slug]; return `<section class="priced" id="pricing" aria-labelledby="priced-h"><div class="shell content">
<div class="section-head"><div><p class="kicker">HOW IT’S PRICED</p><h2 id="priced-h">How ${t.name.toLowerCase()} is priced.</h2></div><p class="body-copy">Two prices matter: our fixed fee to measure the job, and the price you send the builder. Here’s how both work for ${t.name.toLowerCase()}.</p></div>
<h3 class="priced-sub"><span>01</span> Our fee for the takeoff</h3>
<div class="fee-grid">${onceOff.map(([n, p], i) => `<article class="fee-card"><p class="fee-size">${n}</p><strong>${p}</strong><p>${tp.sizes[i]}</p><a class="line" href="/get-quote?trade=${t.slug}&amp;package=${n}">Choose ${n} →</a></article>`).join("")}</div>
<div class="drivers"><p class="kicker">WHAT MOVES THE FEE</p><ul>${tp.drivers.map((d) => `<li>${d}</li>`).join("")}</ul><p class="caption">Prices in AUD, ex GST, with the 10% first-job offer. Large jobs get a fixed fee after we review the drawings.</p></div>
<h3 class="priced-sub"><span>02</span> Your price to the builder</h3>
<div class="buildup"><table><caption class="sr">How a ${t.name.toLowerCase()} estimate is built</caption><thead><tr><th scope="col">Measured item</th><th scope="col">Unit</th><th scope="col">Your rate covers</th></tr></thead><tbody>
${tp.buildup.map(([a, u, c]) => `<tr><th scope="row">${a}</th><td>${u}</td><td>${c}</td></tr>`).join("")}
</tbody><tfoot><tr><td colspan="3"><div class="sum"><span>Quantity × your rate</span><span>+ waste shown separately</span><span>+ your margin</span><span>+ GST shown separately</span><b>= your quote</b></div></td></tr></tfoot></table>
<p class="caption">Use your own rate card, or we add labelled benchmark allowances for you to check. Every number stays editable.</p></div>
</div></section>`; };

const statBand = `<div class="stat-band shell"><div><strong>48 h</strong><span>Eligible small jobs</span></div><div><strong>9</strong><span>Trades covered</span></div><div><strong>A$175.50</strong><span>Fixed fees from, ex GST</span></div><div><strong>8</strong><span>States and territories</span></div></div>`;

const quickQuote = `<form class="quick-quote" action="/get-quote" method="get"><p class="kicker">NEED A PRICE FAST?</p><h2>Get a fixed fee.</h2>
<label>Trade<select name="trade" required><option value="">Choose a trade</option>${trades.map((t) => `<option value="${t.slug}">${t.name}</option>`).join("")}</select></label>
<label>Package<select name="package"><option value="">Not sure</option>${onceOff.map(([n]) => `<option>${n}</option>`).join("")}<option value="monthly">Monthly plan</option></select></label>
<button class="button" type="submit">Continue to your plans</button><p class="caption">Next step: attach drawings. Preview only, nothing is sent.</p></form>`;

const reviews = (list) => `<section class="reviews-wrap" aria-labelledby="rev-h"><div class="shell content"><div class="section-head"><div><p class="kicker">CLIENT REVIEWS</p><h2 id="rev-h">What trades say.</h2></div><p class="placeholder-flag">Placeholder content: swap in real reviews before launch</p></div>
<div class="review-grid">${list.map(([n, r, q]) => `<figure class="review placeholder"><span class="ph-tag">PLACEHOLDER</span><blockquote>${q}</blockquote><figcaption><strong>${n}</strong><span>${r}</span></figcaption></figure>`).join("")}</div></div></section>`;

const out = {};

// ---- Services ----
out["services.html"] = page({ path: "/services", active: "services", title: "Estimating Services for Australian Trades | Quick Takeoff",
  description: "Quantity takeoffs, trade estimating, tender pricing and builder-ready quotes for Australian subcontractors. Fixed fees from A$175.50 ex GST, editable Excel files.",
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
  out["services/" + s.slug + ".html"] = page({ path: "/services/" + s.slug, active: "services", title: `${s.name} Services Australia | Quick Takeoff`, description: `${s.intro} Fixed fees from A$175.50 ex GST.`, ogImage: im.src,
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
<aside class="side-card"><p class="kicker">FIXED FEES</p><h3>${t.name} packages</h3><ul class="mini-prices">${onceOff.map(([n, p]) => `<li><span>${n}</span><strong>${p}</strong></li>`).join("")}</ul><p class="caption">Prices ex GST and include the 10% first-job offer.</p><a class="button" href="/get-quote?trade=${t.slug}">Get a fixed fee</a><a class="line side-jump" href="#pricing">How ${t.name.toLowerCase()} is priced ↓</a></aside></section>
${tradePriced(t)}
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
out["pricing.html"] = page({ path: "/pricing", active: "pricing", title: "Pricing | Fixed-Fee Takeoffs from A$175.50 | Quick Takeoff", description: "Fixed-fee trade takeoffs and estimates from A$175.50 ex GST, plus monthly plans for busy trades. 10% off your first job.",
  schema: [crumbSchema([["/", "Home"], ["/pricing", "Pricing"]])],
  body: `${pageHero({ kicker: "PRICING", h1: "Fixed fees. No surprises.", lead: "Choose a once-off package or a monthly plan. We confirm the fee before any work starts.", image: "hero-2", cta: false })}
${crumbs([["/", "Home"], ["/pricing", "Pricing"]])}
<section class="shell content"><div class="section-head"><div><p class="kicker">ONCE-OFF PACKAGES</p><h2>Price a single job.</h2></div><span class="offer">10% off your first job</span></div>${priceCards(onceOff)}<p class="caption">Prices include the 10% first-job offer. All prices in AUD, ex GST.</p></section>
<section class="audience-wrap"><div class="shell content"><div class="section-head"><div><p class="kicker">MONTHLY PLANS</p><h2>For trades that quote every week.</h2></div></div>${priceCards(monthly)}</div></section>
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
  body: `${pageHero({ kicker: "GET A QUOTE", h1: "Send your plans.", lead: "Tell us about the job and attach the drawings. We reply with a fixed fee and turnaround before any work starts.", image: "contact", cta: false })}
${crumbs([["/", "Home"], ["/get-quote", "Get a quote"]])}
<section class="request-wrap flat"><div class="shell content request"><div class="request-copy"><p class="kicker">WHAT HAPPENS NEXT</p><h2>No obligation.</h2>${checks(["We check your drawings and scope", "You get a fixed fee and turnaround", "Nothing is charged until you accept", "First job 10% off"])}<figure class="split-img small"><img src="${im.src}" alt="${esc(im.alt)}" width="640" height="420" loading="lazy"></figure></div>${form}</div></section>` }); }

for (const [file, html] of Object.entries(out)) {
  const p = join(studio, file);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, html);
}

// Keep the hand-written homepage and written-quote page on the shared header and footer.
for (const [file, active] of [["index.html", "home"], ["quote.html", ""]]) {
  const p = join(studio, file);
  let html = readFileSync(p, "utf8");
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
