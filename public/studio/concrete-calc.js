import { estimate, RATES, SITE_CLASSES } from "/studio/calc-core.mjs";

const form = document.querySelector("#calc-form");
const out = document.querySelector("#calc-result");
if (form && out) {
  const $ = (s) => form.querySelector(s);
  const money = (n) => "A$" + Math.round(n).toLocaleString("en-AU");
  const num = (n, d = 1) => Number(n).toLocaleString("en-AU", { maximumFractionDigits: d, minimumFractionDigits: d });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Restore a shared link (?type=house&area=200&class=M ...)
  const q = new URLSearchParams(location.search);
  const setVal = (name, v) => { const els = form.querySelectorAll(`[name="${name}"]`); els.forEach((el) => { if (el.type === "radio") el.checked = el.value === v; else if (el.type === "checkbox") el.checked = v === "1"; else el.value = v; }); };
  for (const [k, n] of [["type", "type"], ["area", "area"], ["class", "siteClass"], ["thk", "thickness"], ["grade", "grade"], ["finish", "finish"], ["access", "access"], ["pump", "pump"]]) if (q.has(k)) setVal(n, q.get(k));
  $("#area-range").value = $("#area").value;

  const read = () => {
    const fd = new FormData(form);
    return { type: fd.get("type"), area: parseFloat(fd.get("area")), siteClass: fd.get("siteClass"), thickness: parseFloat(fd.get("thickness")), grade: Number(fd.get("grade")), finish: fd.get("finish"), access: fd.get("access"), pump: fd.get("pump") === "1", ack: fd.get("ack") === "1" };
  };

  // Length × width helper
  const lw = () => { const l = parseFloat($("#len").value), w = parseFloat($("#wid").value); if (l > 0 && w > 0) { $("#area").value = Math.round(l * w * 10) / 10; $("#area-range").value = $("#area").value; render(); } };
  $("#len").addEventListener("input", lw); $("#wid").addEventListener("input", lw);
  $("#area-range").addEventListener("input", (e) => { $("#area").value = e.target.value; render(); });
  $("#area").addEventListener("input", (e) => { $("#area-range").value = e.target.value; });

  function render() {
    const i = read();
    form.dataset.type = i.type;
    const areaOk = i.area >= 5 && i.area <= 2000;
    $("#area").setAttribute("aria-invalid", String(!areaOk && $("#area").value !== ""));
    $("#area-err").hidden = areaOk || $("#area").value === "";
    const share = new URLSearchParams({ type: i.type, area: i.area || "", ...(i.type === "house" ? { class: i.siteClass } : { thk: i.thickness }), grade: i.grade, finish: i.finish, access: i.access, ...(i.pump ? { pump: "1" } : {}) });
    history.replaceState(null, "", "?" + share.toString());

    if (!i.ack) { out.className = "calc-result locked"; out.innerHTML = `<p class="kicker">YOUR BUDGET RANGE</p><p class="lock-msg">Tick <strong>“I understand this is a rough guide”</strong> to see your range.</p><p class="caption">We ask because a number on a screen is easy to mistake for a price. This one isn’t a price.</p>`; return; }
    if (!areaOk) { out.className = "calc-result locked"; out.innerHTML = `<p class="kicker">YOUR BUDGET RANGE</p><p class="lock-msg">Enter a floor area between 5 and 2,000 m².</p>`; return; }

    const r = estimate(i);
    const qn = r.quantities;
    const groups = [...new Set(r.lines.map((l) => l.group))];
    const ladder = [["Materials and sundries", r.ladder.materials], ["Labour, plant and pump", r.ladder.labourPlant], [`Supervision (${RATES.supervision * 100}% of labour and plant)`, r.ladder.supervision], [`Overheads (${RATES.overheads * 100}%)`, r.ladder.overheads], [`Contingency (${RATES.contingency * 100}%)`, r.ladder.contingency], [`Margin (${RATES.margin * 100}%)`, r.ladder.margin]];
    const pkg = i.area > 250 || i.type === "house" && i.siteClass !== "A" && i.siteClass !== "M" ? "Medium" : "Small";
    out.className = "calc-result";
    out.innerHTML = `
      <p class="kicker">ROUGH BUDGET RANGE · EX GST</p>
      <p class="range" aria-live="polite"><span>${money(r.low)}</span><i>to</i><span>${money(r.high)}</span></p>
      <p class="per-m2">About ${money(r.perM2Low)}–${money(r.perM2High)} per m² · mid-point ${money(r.exGst)} ex GST, ${money(r.incGst)} inc GST</p>
      <p class="approx"><strong>Approximate only.</strong> Based on typical rates and an assumed slab layout, not your drawings, soil report or site. Your real price can land outside this range.</p>
      <ul class="qty-chips" aria-label="Estimated quantities">
        <li><b>${num(qn.concreteM3)}</b> m³ concrete</li><li><b>${qn.sheets}</b> mesh sheets</li>${qn.trenchLm ? `<li><b>${qn.trenchLm}</b> lm trench mesh</li>` : ""}<li><b>${num(qn.edgeLm, 0)}</b> lm edge form</li><li><b>${num(qn.crewDays + qn.fixDays, 1)}</b> person-days</li>${qn.pumpHours ? `<li><b>${num(qn.pumpHours)}</b> h pump</li>` : ""}
      </ul>
      <details class="calc-breakdown"><summary>See how we got there</summary>
        <table><thead><tr><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Rate</th><th scope="col">Cost</th></tr></thead>
        ${groups.map((g) => `<tbody><tr class="grp"><th colspan="4" scope="rowgroup">${esc(g)}</th></tr>${r.lines.filter((l) => l.group === g).map((l) => `<tr><th scope="row">${esc(l.item)}</th><td>${num(l.qty, l.qty % 1 ? 1 : 0)} ${esc(l.unit)}</td><td>${money(l.rate)}</td><td>${money(l.cost)}</td></tr>`).join("")}</tbody>`).join("")}
        <tfoot>${ladder.map(([k, v]) => `<tr><th scope="row" colspan="3">${k}</th><td>${money(v)}</td></tr>`).join("")}<tr class="tot"><th scope="row" colspan="3">Mid-point, ex GST</th><td>${money(r.exGst)}</td></tr></tfoot></table>
        <p class="caption">Range shown is −10% to +20% of the mid-point, because unknowns on real jobs usually push prices up, not down.</p>
      </details>
      <div class="calc-cta"><p><strong>Want a real number?</strong> Send the drawings. We measure the actual slab, beams and set-downs and price them properly.</p><a class="button" href="/get-quote?trade=concrete&amp;package=${pkg}">Get a measured takeoff</a></div>`;
  }

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => { e.preventDefault(); render(); out.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" }); });
  render();
}
