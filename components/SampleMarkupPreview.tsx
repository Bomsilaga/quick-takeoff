"use client";
import { useState } from "react";
import { Layers3 } from "lucide-react";
import { PlanDrawing, type Layer } from "./PlanDrawing";

const layers = [
  {id:"slab",label:"Concrete slab", colour:"#d38408", amount:"96.0 m²",note:"S01 / slab area; reinforcement and formwork measured separately."},
  {id:"floor",label:"Flooring m²",colour:"#059669",amount:"59.6 m²",note:"F01 / dry-area finishes. Wet area excluded from this layer."},
  {id:"tile",label:"Wet-area tiling",colour:"#0284c7",amount:"15.0 m²",note:"T01 / wet-area floor. Wall tiles and trims are separate lines."},
  {id:"paint",label:"Painting walls",colour:"#7c3aed",amount:"52.4 lm",note:"P01 / paintable wall lines before height and opening deductions."},
] as const;

export function SampleMarkupPreview() {
  const [layer,setLayer]=useState<Layer>("slab");
  const [revision,setRevision]=useState<"A"|"B">("A");
  const chosen=layers.find(l=>l.id===layer)!;
  const effectiveRevision=layer==="slab"?revision:"A";
  return <div className="sample-card" id="sample">
    <div className="sample-top"><span><Layers3 size={19}/> Explore a sample markup</span><span className="sample-tag">ORIGINAL SAMPLE / QT–101</span></div>
    <div className="sample-controls" aria-label="Drawing layers">
      {layers.map(item=><button type="button" key={item.id} className="sample-button" aria-pressed={item.id===layer} onClick={()=>setLayer(item.id)}><i style={{background:item.colour}}/>{item.label}</button>)}
    </div>
    <div className="sample-grid">
      <div className="sample-drawing"><PlanDrawing layer={layer} revision={effectiveRevision} light/></div>
      <div className="sample-metrics" aria-live="polite">
        <span className="micro">SELECTED / REV {effectiveRevision}</span>
        <strong>{layer==="slab"&&revision==="B"?"108.0 m²":chosen.amount}</strong>
        <h4>{chosen.label}</h4>
        <p>{chosen.note}</p>
        {layer==="slab" && <>
          <div className="revision-toggle" aria-label="Drawing revision">
            <button type="button" aria-pressed={revision==="A"} onClick={()=>setRevision("A")}>Rev A</button>
            <button type="button" aria-pressed={revision==="B"} onClick={()=>setRevision("B")}>Rev B</button>
          </div>
          <p className="revision-note">{revision==="B"?"+12.0 m² from Rev A. At an illustrative A$120/m², that adds A$1,440 ex GST.":"Switch to Rev B to see how a changed slab extent affects the quote."}</p>
        </>}
      </div>
    </div>
  </div>;
}
