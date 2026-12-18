"use client";
import { useState } from "react";
import Image from "next/image";
import { Layers3 } from "lucide-react";

export function SampleMarkupPreview() {
  const [marked,setMarked]=useState(true);
  return <section className="sample-card" id="sample" aria-label="Redacted floor-plan sample">
    <div className="sample-top"><span><Layers3 size={19}/> Real plan. Clear markup.</span><span className="sample-tag">FLOORING EXAMPLE / QT–101</span></div>
    <div className="sample-controls" role="group" aria-label="Drawing view">
      <button type="button" className="sample-button" aria-pressed={!marked} onClick={()=>setMarked(false)}>Redacted plan</button>
      <button type="button" className="sample-button" aria-pressed={marked} onClick={()=>setMarked(true)}>Takeoff markup</button>
    </div>
    <div className="sample-grid real-plan-grid">
      <div className="sample-drawing">
        <a className="sample-plan-link" href="/sample-floor-plan.webp" aria-label="Open the full-size redacted floor plan">
          <Image src="/sample-floor-plan.webp" width={808} height={440} alt="Measured residential floor plan with room names, wall outlines and original dimensions." unoptimized/>
          {marked && <svg viewBox="0 0 808 440" className="plan-overlay" aria-hidden="true">
            <path d="M100 118H254V235H100Z" className="zone-west"/>
            <path d="M325 116H474V243H325Z" className="zone-east"/>
            <g><circle cx="173" cy="203" r="20"/><text x="173" y="204">01</text></g>
            <g><circle cx="397" cy="205" r="20"/><text x="397" y="206">02</text></g>
          </svg>}
        </a>
      </div>
      <div className="sample-metrics" aria-live="polite">
        <span className="micro">{marked?"TAKEOFF MARKUP":"REDACTED SOURCE"}</span>
        <h4>{marked?"Flooring zones":"First-floor drawing"}</h4>
        {marked?<ol className="plan-legend"><li><b>01</b> Dining room</li><li><b>02</b> Drawing room</li></ol>:<p>Original room labels and dimensions remain readable. The title block and site inset have been removed.</p>}
        <p>The highlighted zones show how a takeoff is organised. No quantities or construction specifications are implied.</p>
      </div>
    </div>
    <p className="sample-source">Adapted from a <a href="https://commons.wikimedia.org/wiki/File:Wilson_House_Ann_Arbor_HABS_drg2.jpg">Historic American Buildings Survey measured drawing</a>. Cropped and annotated by Quick Takeoff. Sample only, not for construction.</p>
  </section>;
}
