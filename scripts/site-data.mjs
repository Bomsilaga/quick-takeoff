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
  ["Small", "A$165.75", "One simple area with a clear plan set. Examples: a ground-level house slab, one bathroom, or eligible paint, tiling or flooring up to 150 m².", "A$195"],
  ["Medium", "A$335.75", "Several rooms, levels or drawing sheets in one trade. Examples: a duplex with differing layouts or a small commercial tenancy fit-out.", "A$395"],
  ["Large", "From A$675.75", "Large or technically complex work. Examples: suspended slabs, basements, warehouses or larger multi-unit scopes. Fixed fee confirmed after review.", "A$795"],
];
export const monthly = [
  ["Starter Tradie", "A$586.50 / month", "Up to four small or medium single-trade jobs.", "A$690"],
  ["Growing Crew", "A$1,266.50 / month", "Up to ten single-trade jobs.", "A$1,490"],
  ["Estimating Partner", "A$2,380 / month", "Up to 20 jobs, one trade per job.", "A$2,800"],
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
  ["Can I send plans or make a payment here?", "You can send plans with the quote request form, by email to contact@quicktakeoff.com.au, or by calling 0468 603 515. We reply with a fixed fee and turnaround. No payment is taken online, and nothing is charged until you accept the fee."],
];

// How each trade is priced: which package a job usually falls into, what moves our fee,
// and how the trade's own price to the builder is built from the measured quantities.
export const tradePricing = {
  "concrete": {
    sizes: ["A single-storey slab on ground, or a driveway and paths from one clear plan", "A double-storey or split-level slab set, a duplex, or a slab with many thickenings and set-downs", "Suspended slabs, basements, retaining walls or multi-unit packages"],
    drivers: ["Number of pours, levels and slab types", "Footing, pier and thickening counts", "Set-downs, rebates and steps in the slab", "Whether reinforcement is fully scheduled on the drawings"],
    buildup: [["Slab place and finish", "m²", "Labour, finish type, curing"], ["Concrete supply", "m³", "Mix grade, pump, wastage"], ["Edge and step formwork", "lm", "Form, strip, re-use"], ["Mesh and bar", "m² · t", "Supply, chairs, laps, fixing"]] },
  "carpentry": {
    sizes: ["One deck or pergola, or a single-level fix-out", "A full house frame, or a two-storey fix-out", "Multi-unit framing or large joinery packages"],
    drivers: ["Wall heights, levels and roof form", "How detailed the framing schedule is", "Number of door, window and trim types", "Whether trusses and frames are supplied by others"],
    buildup: [["Wall framing", "lm", "Studs, plates, noggings, labour"], ["Decking and flooring", "m²", "Boards, joists, fixings"], ["Doors and hardware", "count", "Hang, hardware, adjust"], ["Skirting and architraves", "lm", "Profile, cuts, fixing"]] },
  "painting": {
    sizes: ["One apartment, or a house repaint up to about 150 m²", "A full new-build house, or a small commercial repaint", "Multi-unit or larger commercial painting"],
    drivers: ["Ceiling heights and access", "Number of colours and coat systems", "Door, frame and trim counts", "How much prep and repair is needed"],
    buildup: [["Walls", "m²", "Coat system, prep, labour"], ["Ceilings", "m²", "Height, access, coats"], ["Doors and frames", "count", "Both faces, edges, frames"], ["Trims", "lm", "Skirting, architraves, cut-ins"]] },
  "fit-out": {
    sizes: ["A small tenancy with one partition and one ceiling type", "A tenancy with several partition types, ceilings and joinery", "Multi-floor or large tenancies"],
    drivers: ["Partition types and heights", "Number of ceiling systems", "Door and hardware schedules", "Interfaces with services and other trades"],
    buildup: [["Partitions by type", "lm", "Track, stud, board, set"], ["Ceilings by system", "m²", "Grid or set, tiles, bulkheads"], ["Doors", "count", "Frame, leaf, hardware"], ["Joinery", "count · lm", "Units, benchtops, install"]] },
  "tiling": {
    sizes: ["One bathroom, laundry or splashback, or up to about 150 m² of floor", "Several wet areas, or floor tiling through a whole house", "Multi-unit wet areas or commercial tiling"],
    drivers: ["Number of tile types and sizes", "Feature walls, niches and set-outs", "Screeds and falls to drains", "Trim and junction types"],
    buildup: [["Floor tiles", "m²", "Tile, adhesive, grout, labour"], ["Wall tiles", "m²", "Set-out, cuts, labour"], ["Trims and junctions", "lm", "Trim type, mitres"], ["Niches and features", "count", "Forming, waterproofing, cuts"]] },
  "flooring": {
    sizes: ["One finish across one level, up to about 150 m²", "Mixed finishes across a house or apartment", "Multi-unit or commercial flooring"],
    drivers: ["Number of finishes and rooms", "Stairs and landings", "Levelling and floor prep", "Transitions between finishes"],
    buildup: [["Floor finish", "m²", "Product, laying, wastage"], ["Underlay and levelling", "m²", "Underlay, compound, prep"], ["Scotia and transitions", "lm", "Profiles, fixing"], ["Stair treads", "count", "Nosings, cuts, labour"]] },
  "plastering": {
    sizes: ["One room set or a small extension", "A full house lining", "Multi-unit or commercial linings"],
    drivers: ["Board types and fire or wet ratings", "Ceiling heights", "Bulkheads and cornice detail", "Insulation if in your scope"],
    buildup: [["Wall linings", "m²", "Board, fixing, setting"], ["Ceiling linings", "m²", "Battens, board, setting"], ["Cornice", "lm", "Profile, mitres"], ["Bulkheads", "lm", "Framing, board, set"]] },
  "waterproofing": {
    sizes: ["One or two wet areas, or a single balcony", "All wet areas in a house, or several balconies", "Podiums, planters, basements or multi-unit packages"],
    drivers: ["Membrane systems specified", "Upstand heights and set-downs", "Penetration and drain counts", "Certification requirements"],
    buildup: [["Membrane", "m²", "System, coats, primer"], ["Upstands and junctions", "lm", "Bond breaker, reinforcing"], ["Penetrations", "count", "Collars, sealing"], ["Puddle flanges and drains", "count", "Supply and install"]] },
  "render-cladding": {
    sizes: ["One elevation or a small extension", "A full house façade", "Multi-unit or commercial façades"],
    drivers: ["Storeys and access", "Number of render or cladding systems", "Openings and reveals", "Corner, trim and joint detail"],
    buildup: [["Render or cladding", "m²", "Net of openings, system, coats"], ["Reveals", "lm", "Window and door reveals"], ["Corners and trims", "lm", "Beads, flashings, trims"], ["Access", "item", "Scaffold or EWP allowance"]] },
};

// Services page: ways to buy, questions, and placeholder reviews.
// The reviews are PLACEHOLDERS for layout only. Replace them with real, verifiable reviews before launch.
export const serviceOptions = [
  { name: "Quantities only", tag: "TAKEOFF", gets: ["Marked-up drawings", "Quantity schedule in Excel", "Questions for the builder"], best: "You have your own rates and estimating sheet and just need the measuring done.", link: "/services/quantity-takeoff" },
  { name: "Quantities + pricing", tag: "ESTIMATE", gets: ["Everything in a takeoff", "Editable estimate with labour, materials and margin", "Your rate card saved for next time"], best: "You want a priced job you can check and adjust before you commit.", link: "/services/trade-estimating" },
  { name: "Full quote", tag: "QUOTE", gets: ["Everything in an estimate", "PDF quote in your branding", "Inclusions, exclusions and terms written up"], best: "You want something ready to send to the builder today.", link: "/services/quote-preparation" },
];
export const serviceFaqs = [
  ["Which service should I start with?", "If you already price your own work, start with a quantity takeoff. If you want a number to send, choose an estimate or a full quote. Pick “Not sure” on the form and we’ll suggest one."],
  ["Can I order quantities without pricing?", "Yes. A takeoff on its own gives you the marked-up drawings and the quantity schedule. You add your own rates."],
  ["Can I upgrade a takeoff to a quote later?", "Yes. We price the quantities we already measured, so you only pay the difference between the packages."],
  ["Do you work in every state?", "Yes. We work from drawings, so we can take jobs from any Australian state or territory."],
  ["How is the fee worked out?", "By the size and complexity of the drawings: how many areas, sheets and details need measuring. We confirm a fixed fee before work starts."],
];
export const placeholderReviews = [
  ["[Client name]", "[Trade] · [Suburb, State]", "Placeholder review. Replace with a real client quote about turnaround or accuracy before launch."],
  ["[Client name]", "[Trade] · [Suburb, State]", "Placeholder review. Replace with a real client quote about the marked-up drawings or the estimate."],
  ["[Client name]", "[Trade] · [Suburb, State]", "Placeholder review. Replace with a real client quote about winning a tender or saving time."],
];
