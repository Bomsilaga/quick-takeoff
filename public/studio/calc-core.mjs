// Concrete budget calculator: one engine used by the page (in the browser) and by
// scripts/build-pages.mjs (for the example table). Edit rates here only.
//
// Rates come from our estimating rate library (Melbourne). Wastage, output rates,
// supervision, overheads, contingency and margin follow the same conventions we use
// on full estimates. Results are a rough budget range, never a quote.

export const RATES = {
  reviewed: "December 2026",
  region: "Melbourne",
  concrete: { 20: 207.5, 25: 212.5, 32: 221.5 },   // A$ per m³ supplied
  exposedAgg: 400,                                  // A$ per m³, exposed aggregate mix
  smallLoad: 47.25,                                 // A$ per m³ short of a 4 m³ minimum
  concreteWaste: 0.05,
  mesh: { SL72: { cost: 74.62, kg: 41 }, SL82: { cost: 98.12, kg: 52 } }, // per 6.0 × 2.4 m sheet
  sheetArea: 14.4,
  meshLap: 0.15, meshOffcut: 0.05,
  trench: { "3-L11TM": { cost: 24.43, kg: 13.3 }, "3-L12TM": { cost: 30.07, kg: 16.3 }, "4-L12TM": { cost: 41.19, kg: 21.8 } }, // per 6 m length
  barWaste: 0.08,                                   // 5% offcuts + 3% laps
  chairsBag: 17.4, polyRoll: 89.4, polyRollArea: 200, tieWire: 5.15, steelDelivery: 300,
  edgeform: 50,                                     // A$ per lm
  sand: 50, rock: 63,                               // A$ per m³
  concreter: 500, steelfixer: 650, excavator: 900, bobcat: 900, // A$ per day
  pumpHour: 250, pumpM3: 7,
  concreteTest: 241.5, inspection: 130, bin: 600, curing: 100, sealer: 400, washoutPerTruck: 10.5, truckM3: 6,
  supervision: 0.15, overheads: 0.08, contingency: 0.05, margin: 0.12, gst: 0.1,
  rangeLow: -0.1, rangeHigh: 0.2,
};

export const SITE_CLASSES = {
  A: { label: "A or S (sand, rock, little movement)", thk: 0.16, beams: 0.35, trench: "3-L11TM", mesh: "SL72" },
  M: { label: "M (moderate clay)", thk: 0.19, beams: 0.4, trench: "3-L12TM", mesh: "SL82" },
  H1: { label: "H1 (high movement clay)", thk: 0.22, beams: 0.45, trench: "3-L12TM", mesh: "SL82" },
  H2: { label: "H2 (very high movement clay)", thk: 0.25, beams: 0.5, trench: "4-L12TM", mesh: "SL82" },
  E: { label: "E or P (extreme or problem site)", thk: 0.29, beams: 0.55, trench: "4-L12TM", mesh: "SL82" },
};

export const JOB_TYPES = {
  house: "House slab (stiffened raft)",
  shed: "Shed, garage or patio slab",
  driveway: "Driveway or path",
};

const halfUp = (n) => Math.ceil(n * 2) / 2;

/**
 * @param {{type:"house"|"shed"|"driveway", area:number, siteClass?:string, thickness?:number,
 *          grade?:20|25|32, finish?:"standard"|"exposed", access?:"easy"|"tight", pump?:boolean}} input
 */
export function estimate(input, R = RATES) {
  const type = JOB_TYPES[input.type] ? input.type : "house";
  const A = Math.max(1, Math.min(5000, Number(input.area) || 0));
  const grade = R.concrete[input.grade] ? input.grade : 25;
  const exposed = input.finish === "exposed";
  const tight = input.access === "tight";
  const thickness = input.thickness === 0.125 ? 0.125 : 0.1;
  const sc = SITE_CLASSES[input.siteClass] || SITE_CLASSES.M;

  // ---- Geometry ----
  let volume, perimeter, beamLm = 0, meshType, trenchType = null, baseM3, baseRate, outputM3h, prepDays, plantDays, plantRate, plantName;
  if (type === "house") {
    perimeter = 4 * Math.sqrt(A) * 1.25;                  // allows for an articulated house outline
    volume = A * sc.thk;                                    // slab plus stiffening beams, per site class
    beamLm = perimeter + A * sc.beams;
    meshType = sc.mesh; trenchType = sc.trench;
    baseM3 = A * 0.05; baseRate = R.sand;                   // 50 mm sand blinding
    outputM3h = 10; prepDays = 1.5 + A / 90;
    plantDays = halfUp(1 + A / 400); plantRate = R.excavator; plantName = "Excavator for beam trenches";
  } else if (type === "shed") {
    perimeter = 4 * Math.sqrt(A);
    volume = A * thickness + perimeter * 0.06;              // 300 × 200 mm edge thickening
    beamLm = perimeter;
    meshType = "SL72"; trenchType = "3-L11TM";
    baseM3 = A * 0.075; baseRate = R.rock;                   // 75 mm crushed rock
    outputM3h = 8; prepDays = 1 + A / 120;
    plantDays = 1; plantRate = R.bobcat; plantName = "Bobcat for site prep";
  } else {
    perimeter = 2 * Math.sqrt(3 * A);                       // long sides formed, ends against garage and kerb
    volume = A * (thickness + 0.01);                         // small allowance for thickened edges
    meshType = "SL72";
    baseM3 = A * 0.075; baseRate = R.rock;
    outputM3h = 8; prepDays = 0.5 + A / 120;
    plantDays = 1; plantRate = R.bobcat; plantName = "Bobcat for site prep";
  }
  const orderM3 = volume * (1 + R.concreteWaste);
  const usePump = type === "house" || tight || !!input.pump;

  const lines = [];
  const add = (group, item, qty, unit, rate, kind) => { const cost = qty * rate; lines.push({ group, item, qty, unit, rate, cost, kind }); return cost; };

  // ---- Materials ----
  const concreteRate = exposed ? R.exposedAgg : R.concrete[grade];
  add("Concrete", exposed ? "Exposed aggregate concrete" : `${grade} MPa concrete`, orderM3, "m³", concreteRate, "mat");
  if (orderM3 < 4) add("Concrete", "Small load charge", 4 - orderM3, "m³", R.smallLoad, "mat");

  const sheets = Math.ceil((A * (1 + R.meshLap + R.meshOffcut)) / R.sheetArea);
  add("Reinforcement", `${meshType} mesh`, sheets, "sheets", R.mesh[meshType].cost, "mat");
  let trenchLengths = 0;
  if (trenchType) { trenchLengths = Math.ceil((beamLm * (1 + R.barWaste)) / 6); add("Reinforcement", `${trenchType} trench mesh (6 m)`, trenchLengths, "lengths", R.trench[trenchType].cost, "mat"); }
  add("Reinforcement", "Bar chairs", Math.ceil(A / 40), "bags", R.chairsBag, "mat");
  add("Reinforcement", "Tie wire", Math.ceil(A / 100), "rolls", R.tieWire, "mat");
  add("Reinforcement", "Steel delivery", 1, "each", R.steelDelivery, "mat");

  add("Formwork & base", "Edge formwork", perimeter, "lm", R.edgeform, "mat");
  add("Formwork & base", type === "house" ? "Sand blinding (50 mm)" : "Crushed rock base (75 mm)", baseM3, "m³", baseRate, "mat");
  if (type !== "driveway") add("Formwork & base", "Vapour barrier (poly)", Math.ceil((A * 1.1) / R.polyRollArea), "rolls", R.polyRoll, "mat");

  // ---- Labour and plant ----
  const pourHours = orderM3 / outputM3h;
  const pourDays = Math.max(1, Math.ceil(pourHours / 6));
  let crewDays = (prepDays + pourDays) * 3;                 // crew of three concreters
  if (exposed) crewDays *= 1.25;
  if (tight) crewDays *= 1.2;
  crewDays = halfUp(crewDays);
  add("Labour", "Concreters (crew of 3)", crewDays, "person-days", R.concreter, "lab");
  let fixDays = 0;
  if (type === "house") {
    const meshT = (sheets * R.mesh[meshType].kg) / 1000;
    const barT = (trenchLengths * R.trench[trenchType].kg) / 1000;
    const hours = meshT / 0.45 + barT / 0.16;               // crew-of-two output rates
    fixDays = Math.max(1, halfUp(hours / 8)) * 2;
    add("Labour", "Steel fixers (crew of 2)", fixDays, "person-days", R.steelfixer, "lab");
  }
  add("Plant & pump", plantName, plantDays, "days", plantRate, "lab");
  let pumpHours = 0;
  if (usePump) {
    pumpHours = halfUp(2 + pourHours);
    add("Plant & pump", "Concrete pump hire", pumpHours, "hours", R.pumpHour, "lab");
    add("Plant & pump", "Pump volume charge", orderM3, "m³", R.pumpM3, "lab");
  }

  // ---- Site sundries ----
  const trucks = Math.ceil(orderM3 / R.truckM3);
  add("Site sundries", "Truck washout", trucks, "trucks", R.washoutPerTruck, "mat");
  add("Site sundries", "Curing compound", 1, "item", R.curing, "mat");
  if (exposed) add("Site sundries", "Sealer", 1, "item", R.sealer, "mat");
  if (type === "house") {
    add("Site sundries", "Skip bin", 1, "each", R.bin, "mat");
    add("Site sundries", "Concrete test", 1, "each", R.concreteTest, "mat");
    add("Site sundries", "Pre-pour inspections", 2, "each", R.inspection, "mat");
  } else if (type === "shed") {
    add("Site sundries", "Pre-pour inspection", 1, "each", R.inspection, "mat");
  }

  // ---- Totals: same ladder as a full estimate ----
  const materials = lines.filter((l) => l.kind === "mat").reduce((s, l) => s + l.cost, 0);
  const labourPlant = lines.filter((l) => l.kind === "lab").reduce((s, l) => s + l.cost, 0);
  const supervision = labourPlant * R.supervision;
  const direct = materials + labourPlant + supervision;
  const overheads = direct * R.overheads;
  const contingency = (direct + overheads) * R.contingency;
  const margin = (direct + overheads + contingency) * R.margin;
  const exGst = direct + overheads + contingency + margin;
  const round100 = (n) => Math.round(n / 100) * 100;

  return {
    type, area: A, lines,
    quantities: { concreteM3: orderM3, sheets, trenchLm: trenchLengths * 6, edgeLm: perimeter, crewDays, fixDays, pumpHours },
    ladder: { materials, labourPlant, supervision, direct, overheads, contingency, margin },
    exGst, gst: exGst * R.gst, incGst: exGst * (1 + R.gst),
    low: round100(exGst * (1 + R.rangeLow)), high: round100(exGst * (1 + R.rangeHigh)),
    perM2Low: Math.round((exGst * (1 + R.rangeLow)) / A), perM2High: Math.round((exGst * (1 + R.rangeHigh)) / A),
  };
}
