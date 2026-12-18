// Content for the generated pages. Edit here, then run: npm run pages
// Image slots: each page image has a slot name. Drop a file named
// public/studio/img/site/<slot>.webp to replace the stand-in shown today.
// KREA-PROMPTS.md lists the prompt for every slot.

export const imageSlots = {
  "hero-1": { fallback: "concrete.webp", alt: "Concreter finishing a fresh house slab", prompt: "Wide photo of an Australian concreter in grey work gloves finishing a freshly poured residential house slab with a bull float, timber formwork edges, suburban building site, soft late-afternoon light, shallow depth of field, editorial construction photography, no text, no logos" },
  "hero-2": { fallback: "fitout.webp", alt: "Commercial office fit-out with glass partitions", prompt: "Wide photo of a nearly finished commercial office fit-out in Melbourne, frameless glass partitions, suspended ceiling grid, polished concrete floor, a stepladder and a few materials still on site, calm natural daylight, architectural photography, no people, no text, no logos" },
  "hero-3": { fallback: "carpentry.webp", alt: "Carpenter framing a timber house", prompt: "Wide photo of a carpenter in hi-vis and gloves fixing a timber wall frame on a new Australian house, blue sky and scaffold in the background, warm morning light, documentary construction photography, face not visible, no text, no logos" },
  "hero-4": { fallback: "plan-lines.webp", alt: "Construction drawings marked up for a takeoff", prompt: "Overhead photo of architectural floor plans on a site office desk, areas shaded in translucent blue, green and amber highlighter showing a quantity takeoff, a scale ruler, a laptop showing a spreadsheet beside it, hard hat at the edge, soft daylight, no readable text, no logos" },
  "about": { fallback: "plan-lines.webp", alt: "Estimator reviewing marked-up drawings", prompt: "Photo of an estimator at a desk in a small Melbourne office reviewing marked-up construction drawings on a large monitor, a second screen with a spreadsheet, printed plans and a scale ruler on the desk, seen from over the shoulder, natural window light, face not visible, no readable text, no logos" },
  "svc-takeoff": { fallback: "plan-lines.webp", alt: "Floor plan with measured areas highlighted", prompt: "Close-up photo of a printed floor plan with rooms shaded in translucent colours and dimension lines traced in red pen, measuring wheel and scale ruler resting on it, soft daylight, shallow depth of field, no readable text, no logos" },
  "svc-estimate": { fallback: "fitout.webp", alt: "Laptop showing an estimating spreadsheet on site", prompt: "Photo of a laptop open on a timber workbench at a building site showing a pricing spreadsheet with columns of figures (unreadable), hard hat and tape measure beside it, blurred framing in background, golden hour, no readable text, no logos" },
  "svc-tender": { fallback: "concrete.webp", alt: "Builder and subcontractor reviewing a tender", prompt: "Photo of two tradespeople in hi-vis reviewing a set of plans spread on the tailgate of a ute at an Australian building site, hands pointing at the drawings, faces not visible, natural light, documentary style, no readable text, no logos" },
  "svc-quote": { fallback: "painting.webp", alt: "Printed branded quote on a desk", prompt: "Photo of a neatly printed two-page trade quote with a blank letterhead area and a totals table (unreadable), resting on a clipboard next to a pen and paint swatches, soft studio light, minimal, no readable text, no logos" },
  "areas": { fallback: "render.webp", alt: "Rendered townhouses in an Australian suburb", prompt: "Photo of newly built rendered townhouses in an Australian suburb with a construction crane in the distance, clear blue sky, eucalyptus trees, wide angle, architectural photography, no people, no text, no logos" },
  "contact": { fallback: "tiling.webp", alt: "Tradesperson sending plans from a phone on site", prompt: "Photo of a tradesperson's gloved hand holding a phone at a building site, the phone screen showing a generic email with a PDF attachment (unreadable), plans and a tape measure out of focus behind, natural light, no readable text, no logos" },
  "samples": { fallback: "plan-lines.webp", alt: "Example of a marked-up drawing", prompt: "Top-down photo of a marked-up construction drawing printed on A3 paper, slab areas shaded blue, edge beams traced in orange, footings circled in green, a printed quantity schedule beside it (unreadable), clean desk, soft daylight, no readable text, no logos" },
};

export const services = [
  { slug: "quantity-takeoff", img: "svc-takeoff", name: "Quantity takeoff", short: "Measured quantities and marked-up drawings for your trade.",
    intro: "We measure your trade from the drawings and show every area, length and count on a marked-up set, so you can see exactly where each number came from.",
    points: ["Areas, lengths, volumes and counts grouped by room, level or stage", "Colour-coded marked-up drawings in PDF", "Quantity schedule in Excel, ready for your rates", "Waste and allowances shown separately, never hidden in the quantity", "Unclear details listed as questions for the builder"],
    who: "Subcontractors who price their own jobs but don’t have time to measure them." },
  { slug: "trade-estimating", img: "svc-estimate", name: "Trade estimating", short: "Quantities priced with your labour and material rates.",
    intro: "We put rates against the measured quantities to reach a price for the job. Use your own rate card, supplier prices or our labelled benchmark allowances.",
    points: ["Editable Excel estimate with labour, materials, plant and margin separated", "Your rate card saved for future jobs", "Benchmark allowances clearly labelled for your review", "GST shown separately, prices in Australian dollars", "Totals you can change before you send"],
    who: "Trades who want a priced estimate they can check and adjust, not a black box." },
  { slug: "tender-estimating", img: "svc-tender", name: "Tender & bid estimating", short: "Fast pricing when a builder’s deadline is close.",
    intro: "When a tender closes soon, we price your package against the deadline and flag the risks and exclusions you need to state in your bid.",
    points: ["Deadline confirmed before work starts", "24-hour rush for suitable jobs, subject to capacity", "Addenda and drawing revisions tracked against the original price", "Inclusions, exclusions and assumptions ready to paste into your bid", "Questions to send the builder before the tender closes"],
    who: "Subcontractors tendering to builders who need clean numbers on short notice." },
  { slug: "quote-preparation", img: "svc-quote", name: "Builder-ready quotes", short: "A quote in your branding, ready to send.",
    intro: "We turn the estimate into a professional quote with your logo and details, so the builder gets a clear price with clear terms.",
    points: ["PDF quote in your branding", "Plain-English scope, inclusions and exclusions", "Validity period, payment terms and variations wording you choose", "Optional breakdown by stage or area", "Editable copy so you can change it later"],
    who: "Trades who win work on presentation as well as price." },
];

export const trades = [
  { slug: "concrete", img: "concrete.webp", name: "Concrete & formwork", short: "Slabs, footings and edges", units: "m² · m³ · lm · count",
    intro: "Know what you’re pouring, forming and fixing before you price it.",
    measures: ["Slabs by thickness and finish; footings, piers and driveways", "Formwork edges and steps; reinforcement mesh and bars where shown", "Pump, excavation and spoil allowances flagged separately"], jobs: "House slabs, driveways, footings and trade tenders" },
  { slug: "carpentry", img: "carpentry.webp", name: "Carpentry", short: "Framing, doors and fix-out", units: "lm · m² · count",
    intro: "From the framing schedule to the last length of skirting.",
    measures: ["Framing and decking lengths, areas and sizes", "Pergolas, fix-out, doors, skirting and architraves", "Material waste and hardware assumptions called out"], jobs: "Decks, framed additions, pergolas and fit-outs" },
  { slug: "painting", img: "painting.webp", name: "Painting", short: "Walls, ceilings, doors and trims", units: "m² · lm · count",
    intro: "Separate the walls, ceilings and trims before you apply your rates.",
    measures: ["Walls and ceilings by finish, colour and coat system", "Door, frame and trim counts or lengths", "Prep, access and exclusions called out"], jobs: "Residential repaints, new builds and commercial fit-outs" },
  { slug: "fit-out", img: "fitout.webp", name: "Commercial fit-out", short: "Partitions, ceilings and joinery", units: "lm · m² · count",
    intro: "Price the partitions, ceilings and joinery that belong to your package.",
    measures: ["Partition lengths by type and height", "Ceiling areas by system; door and joinery counts", "Interfaces with other trades flagged"], jobs: "Retail, office and commercial tenancy fit-outs" },
  { slug: "tiling", img: "tiling.webp", name: "Tiling", short: "Floor and wall areas, trims", units: "m² · lm · count",
    intro: "Room-by-room quantities with trims, cuts and wet-area junctions visible.",
    measures: ["Floor and wall tiling by room and tile type", "Screeds, trims, skirtings and junctions", "Cutting waste and waterproofing boundaries"], jobs: "Bathrooms, laundries, splashbacks and whole-floor tiling" },
  { slug: "flooring", img: "flooring.webp", name: "Flooring", short: "Timber, vinyl, carpet and underlay", units: "m² · lm · count",
    intro: "Measure the finish and the details between rooms.",
    measures: ["Timber, hybrid, vinyl and carpet areas by finish", "Levelling, underlay, transitions and scotia", "Stairs, removals and wastage where relevant"], jobs: "Homes, apartments and small commercial floors" },
  { slug: "plastering", img: "plaster.webp", name: "Plastering", short: "Linings, bulkheads and cornices", units: "m² · lm · count",
    intro: "Separate the board types, ceiling heights and extras that move your price.",
    measures: ["Wall and ceiling linings by board type", "Cornices, bulkheads, wet-area board and insulation", "Patching and junction details flagged"], jobs: "New linings, fit-out packages and renovations" },
  { slug: "waterproofing", img: "waterproofing.webp", name: "Waterproofing", short: "Wet areas, balconies and upstands", units: "m² · lm · count",
    intro: "See every measured membrane area and the details that need a decision.",
    measures: ["Wet areas, balconies, planters and retaining walls", "Upstands, junctions, set-downs and penetrations", "Unclear details and certification requirements flagged for review"], jobs: "Internal wet areas and external membrane packages" },
  { slug: "render-cladding", img: "render.webp", name: "Render & cladding", short: "Façades, openings and reveals", units: "m² · lm · count",
    intro: "Take off the façade without losing sight of reveals, corners and trims.",
    measures: ["Render or cladding area less openings", "Reveals, corners, trims and panel quantities", "Access, scaffold and substrate prep assumptions"], jobs: "Façades, extensions and external finish packages" },
];

export const areas = [
  ["Victoria", "Melbourne, Geelong, Ballarat, Bendigo, Shepparton and regional VIC"],
  ["New South Wales", "Sydney, Newcastle, Wollongong, Central Coast and regional NSW"],
  ["Queensland", "Brisbane, Gold Coast, Sunshine Coast, Townsville and regional QLD"],
  ["Western Australia", "Perth, Mandurah, Bunbury and regional WA"],
  ["South Australia", "Adelaide, Mount Gambier and regional SA"],
  ["Tasmania", "Hobart, Launceston and Devonport"],
  ["Australian Capital Territory", "Canberra and surrounds"],
  ["Northern Territory", "Darwin and Alice Springs"],
];

export const onceOff = [
  ["Small", "A$175.50", "One simple area with a clear plan set. Examples: a ground-level house slab, one bathroom, or eligible paint, tiling or flooring up to 150 m²."],
  ["Medium", "A$355.50", "Several rooms, levels or drawing sheets in one trade. Examples: a duplex with differing layouts or a small commercial tenancy fit-out."],
  ["Large", "From A$715.50", "Large or technically complex work. Examples: suspended slabs, basements, warehouses or larger multi-unit scopes. Fixed fee confirmed after review."],
];
export const monthly = [
  ["Starter Tradie", "A$621 / month", "Up to four small or medium single-trade jobs."],
  ["Growing Crew", "A$1,341 / month", "Up to ten single-trade jobs."],
  ["Estimating Partner", "A$2,520 / month", "Up to 20 jobs, one trade per job."],
];

export const faqs = [
  ["What if I don’t know which package to choose?", "Select “Not sure”. Complex jobs may need the drawings reviewed before a fee can be confirmed."],
  ["Can you price with my own labour and material rates?", "Yes. We can use your rate card or supplier rates. If a rate is missing, we flag any benchmark allowance for your review."],
  ["What happens if a drawing is revised?", "We update the affected quantities within your package’s agreed revision allowance. We confirm any extra fee before doing work outside that scope."],
  ["How long does a takeoff take?", "Eligible small jobs take 48 hours once the scope is agreed. Medium jobs usually take 48–72 hours. Large jobs get a deadline confirmed up front. A 24-hour rush is available for suitable jobs."],
  ["What do I need to send?", "The current drawings (architectural, plus structural or engineering if they apply to your trade), any specification or finishes schedule, your tender deadline, and your rate card if you want it used."],
  ["What is the difference between a takeoff and an estimate?", "A takeoff is the quantities: areas, lengths and counts measured from the drawings. An estimate puts rates against those quantities to reach a price. We do both, and you can edit the rates."],
  ["Do you visit the site?", "No. We work from drawings. Anything that needs a site check, such as access, existing conditions or substrate, is listed as an assumption or a question for the builder."],
  ["Can you price more than one trade on a job?", "Yes. Each trade is priced as its own package so the quantities and quote stay clean. We can agree a combined fee for related finishing trades."],
  ["Is the fee for construction work?", "No. Our fee is for estimating and takeoff services only. Your quote to the builder is your own price."],
  ["Can I send plans or make a payment here?", "Not yet. The request form checks your details and files, but in this preview nothing is saved or sent and no payment is taken."],
];
