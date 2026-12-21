const trades=[["concrete","Concrete & formwork","Slabs, footings and edges"],["carpentry","Carpentry","Framing, doors and fix-out"],["painting","Painting","Walls, ceilings, doors and trims"],["fitout","Commercial fit-out","Partitions, ceilings and joinery"],["tiling","Tiling","Floor and wall areas, trims"],["flooring","Flooring","Timber, vinyl, carpet and underlay"],["plaster","Plastering","Linings, bulkheads and cornices"],["waterproofing","Waterproofing","Wet areas, balconies and upstands"],["render","Render & cladding","Façades, openings and reveals"]];
const fees={once:[["Small","A$165.75","One simple area with a clear plan set. Examples: a ground-level house slab, one bathroom, or eligible paint, tiling or flooring up to 150 m².","A$195"],["Medium","A$335.75","Several rooms, levels or drawing sheets in one trade. Examples: a duplex with differing layouts or a small commercial tenancy fit-out.","A$395"],["Large","From A$675.75","Large or technically complex work. Examples: suspended slabs, basements, warehouses or larger multi-unit scopes. Fixed fee confirmed after review.","A$795"]],monthly:[["Starter Tradie","A$586.50 / month","Up to four small or medium single-trade jobs.","A$690"],["Growing Crew","A$1,266.50 / month","Up to ten single-trade jobs.","A$1,490"],["Estimating Partner","A$2,380 / month","Up to 20 jobs, one trade per job.","A$2,800"]]}; const everyFee=[...fees.once,...fees.monthly]; const inclusions={
  Small:["One trade, with a straightforward scope","Marked-up drawings showing the quantities measured","Editable Excel pricing and a PDF copy; we can use your rates","A quote in your branding, with inclusions and exclusions","Assumptions and questions to clarify before pricing","One revision round","48 hours for agreed small jobs"],
  Medium:["One trade across several areas, levels or drawing sheets","Marked-up drawings showing the quantities measured","Editable Excel pricing and a PDF copy; we can use your rates","A quote in your branding, with inclusions and exclusions","Assumptions and questions to clarify before pricing","Two revision rounds","Typically 48–72 hours once scope is agreed"],
  Large:["A scope call and a fixed fee agreed before work starts","Marked-up drawings showing the quantities measured","Editable Excel pricing and a PDF copy; we can use your rates","A quote in your branding, with inclusions and exclusions","Assumptions and questions to clarify before pricing","Revision allowance and deadline confirmed for the job","Allow from 72 hours, depending on complexity"],
  "Starter Tradie":["Up to four small or medium single-trade jobs per month","Saved company rate card","Priority queue for standard jobs","Priority 48 hours on eligible jobs","One unused job rolls over for 30 days"],
  "Growing Crew":["Up to ten single-trade jobs per month","Branded quotes and agreed revision updates","Priority 24–48 hours when confirmed","One eligible rush job per month","Two unused jobs roll over for 30 days"],
  "Estimating Partner":["Up to 20 jobs per month, one trade per job","Dedicated estimator workflow and tender-deadline priority","Help across trades as separate packages","Company rate-card review","Three eligible rush jobs"]
};
// What each package leaves out, shown next to the inclusions so the price is never a surprise.
const commonExclusions=["Site visits or measuring on site: we work from your drawings","Engineering, design or compliance checks","Material supply quotes or guaranteed supplier prices"];
const exclusions={
  Small:["A second trade (priced as its own package)","Several areas, levels or drawing sheets (that’s Medium)","More than one revision round","24-hour rush (50% on top, when available)",...commonExclusions],
  Medium:["A second trade (priced as its own package)","Complex scopes such as basements or suspended slabs (that’s Large)","More than two revision rounds","24-hour rush (50% on top, when available)",...commonExclusions],
  Large:["Work outside the scope agreed on the scope call","A second trade (priced as its own package)","24-hour rush (50% on top, when available)",...commonExclusions],
  "Starter Tradie":["More than four jobs a month","Large jobs (quoted separately)","Rush jobs (50% on top, when available)","Unused jobs after the 30-day rollover",...commonExclusions],
  "Growing Crew":["More than ten jobs a month","More than one rush job a month","Unused jobs after the 30-day rollover",...commonExclusions],
  "Estimating Partner":["More than 20 jobs a month","Multi-trade jobs as one job (each trade counts as a job)","More than three rush jobs",...commonExclusions]
};
const scope={
 "Concrete & formwork":"Slabs by thickness and finish, footings, piers, edges and steps, and reinforcement where shown. Pump, excavation and spoil allowances identified separately.",
 "Carpentry":"Framing and timber lengths, doors, skirting, architraves, decks and pergolas where in scope.",
 "Painting":"Walls, ceilings, doors, frames and trims by finish or coat; known prep and access allowances flagged.",
 "Commercial fit-out":"Partition lengths and heights, ceiling areas by system, doors and joinery counts. Interfaces with other trades flagged.",
 "Tiling":"Floor and wall areas by room and tile type, screeds, trims and junctions. Waterproofing boundaries noted.",
 "Flooring":"Timber, vinyl and carpet areas, underlay, transitions and scotia. Levelling, stairs and removals where in scope.",
 "Plastering":"Wall and ceiling linings by board type, bulkheads, cornices and wet-area board where in scope.",
 "Waterproofing":"Wet areas and balconies, membrane upstands, junctions and penetrations where shown.",
 "Render & cladding":"Façade areas less openings, reveals, corners, trims and panels. Access and substrate allowances flagged."
};
