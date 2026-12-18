// Animated SVG: a floor plan that measures itself, with a schedule that counts up.
// Illustrative only. Played by site.js (class "play"), static final frame for reduced motion.
const rows = [
  ["Slab area · 100 mm", 142.6, "m²", 0],
  ["Edge beam 300 × 600", 48.2, "lm", 1],
  ["Concrete N25", 21.4, "m³", 2],
  ["Mesh SL82", 151.0, "m²", 3],
];

export function liveTakeoff() {
  const dim = (x1, y1, x2, y2, label, lx, ly, i, vertical = false) => `
    <g class="lt-dim" style="--i:${i}">
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="1"/>
      ${vertical
        ? `<line x1="${x1 - 6}" y1="${y1}" x2="${x1 + 6}" y2="${y1}"/><line x1="${x2 - 6}" y1="${y2}" x2="${x2 + 6}" y2="${y2}"/>`
        : `<line x1="${x1}" y1="${y1 - 6}" x2="${x1}" y2="${y1 + 6}"/><line x1="${x2}" y1="${y2 - 6}" x2="${x2}" y2="${y2 + 6}"/>`}
      <text x="${lx}" y="${ly}" ${vertical ? `transform="rotate(-90 ${lx} ${ly})"` : ""}>${label}</text>
    </g>`;
  return `<section class="live-wrap" id="live" aria-labelledby="live-h"><div class="shell content live">
<div class="live-copy"><p class="kicker">LIVE TAKEOFF</p><h2 id="live-h">Watch a slab get measured.</h2>
<p class="body-copy">Every area, length and volume is traced on the drawing first, then scheduled and priced. You see the working, not just the total.</p>
<p class="caption">Illustrative example. Real jobs follow your drawings.</p></div>
<div class="live-stage" data-live>
<svg class="lt" viewBox="0 0 640 420" role="img" aria-label="Animated example: a house slab plan is measured and the quantities are added to a schedule">
  <defs>
    <pattern id="lt-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#9fc3ff" stroke-opacity=".12"/></pattern>
    <pattern id="lt-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#ff6a13" stroke-width="2" stroke-opacity=".55"/></pattern>
    <linearGradient id="lt-laser" x1="0" x2="1"><stop offset="0" stop-color="#ff6a13" stop-opacity="0"/><stop offset=".85" stop-color="#ff6a13" stop-opacity=".25"/><stop offset="1" stop-color="#ff6a13"/></linearGradient>
  </defs>
  <rect width="640" height="420" fill="url(#lt-grid)"/>
  <g class="lt-rooms">
    <rect class="lt-room" style="--i:0" x="80" y="70" width="230" height="160"/>
    <rect class="lt-room" style="--i:1" x="310" y="70" width="170" height="110"/>
    <rect class="lt-room" style="--i:2" x="310" y="180" width="170" height="160"/>
    <rect class="lt-room" style="--i:3" x="80" y="230" width="230" height="110"/>
  </g>
  <path class="lt-edge" pathLength="1" d="M80 70H480V340H80Z" fill="url(#lt-hatch)" fill-opacity="0"/>
  <path class="lt-walls" pathLength="1" d="M80 70H480V340H80ZM310 70V340M80 230H310M310 180H480M200 230V340M400 180V240"/>
  <g class="lt-doors"><path d="M200 300a30 30 0 0 1 30-30" /><path d="M340 180a26 26 0 0 0 26 26"/></g>
  ${dim(80, 40, 480, 40, "16 200", 280, 32, 0)}
  ${dim(510, 70, 510, 340, "10 800", 528, 205, 1, true)}
  ${dim(80, 372, 310, 372, "9 200", 195, 392, 2)}
  <g class="lt-scan"><rect x="-120" y="60" width="120" height="290" fill="url(#lt-laser)"/><line x1="0" y1="56" x2="0" y2="354"/></g>
  <g class="lt-cursor"><circle r="12"/><line x1="-20" y1="0" x2="20" y2="0"/><line x1="0" y1="-20" x2="0" y2="20"/><circle class="lt-ping" r="12"/></g>
  <g transform="translate(470 360)"><g class="lt-stamp"><rect x="-86" y="-24" width="172" height="48" rx="2"/><text x="0" y="7">QUOTE READY</text></g></g>
</svg>
<ol class="lt-schedule" aria-hidden="true">
${rows.map(([label, value, unit, i]) => `<li style="--i:${i}"><span>${label}</span><b data-count="${value}">${value.toFixed(1)}</b><em>${unit}</em></li>`).join("\n")}
<li class="lt-total"><span>Estimate (your rates)</span><b data-count="18940" data-money>A$18,940</b><em>ex GST</em></li>
</ol>
</div></div></section>`;
}
