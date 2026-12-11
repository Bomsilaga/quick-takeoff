import { useId } from "react";
export type Layer = "slab" | "floor" | "tile" | "paint";
type Props = {layer?:Layer; revision?: "A"|"B"; light?: boolean};
export function PlanDrawing({layer="slab",revision="A",light=false}:Props) {
  const id=useId().replace(/:/g,"");
  const rev=revision==="B";
  return <svg className={"plan-drawing" + (light?" plan-light":"")} viewBox="0 0 520 338" role="img" aria-labelledby={id+"-title"}>
    <title id={id+"-title"}>{(layer==="slab"?"Concrete slab":layer==="floor"?"Flooring":layer==="tile"?"Wet area tiling":"Painting walls") + ", illustrative trade markup, revision " + revision}</title>
    <defs>
      <pattern id={id+"-grid"} width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0v14" className="drawing-grid" fill="none"/></pattern>
      <pattern id={id+"-hach"} width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0v11" stroke="#f59e0b" strokeOpacity=".34" strokeWidth="2"/></pattern>
      <pattern id={id+"-tile"} width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0H0v9" stroke="#38bdf8" strokeOpacity=".5" fill="none"/></pattern>
    </defs>
    <rect width="520" height="338" fill={"url(#"+id+"-grid)"}/>
    <g className="drawing-ticks" fill="none">
      <path d="M65 20v235M185 20v235M305 20v235M425 20v235M38 59h420M38 219h420"/>
      <path d="M65 38h360M65 33v10M425 33v10M47 59v160M42 59h10M42 219h10"/>
      <circle cx="65" cy="18" r="9"/><circle cx="185" cy="18" r="9"/><circle cx="305" cy="18" r="9"/><circle cx="425" cy="18" r="9"/>
    </g>
    <g className="drawing-caption" textAnchor="middle" fontSize="9">
      <text x="65" y="21">1</text><text x="185" y="21">2</text><text x="305" y="21">3</text><text x="425" y="21">4</text>
      <text x="245" y="34">12 000</text><text transform="translate(42 143) rotate(-90)">8 000</text>
    </g>
    {layer==="slab" && <g>
      <rect x="65" y="59" width="360" height="160" fill="#f59e0b" fillOpacity=".12"/>
      <rect x="65" y="59" width="360" height="160" fill={"url(#"+id+"-hach)"}/>
      {rev && <rect x="65" y="219" width="360" height="20" fill="#f59e0b" fillOpacity=".30" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4"/>}
      <path d="M65 59h360v160H65z" fill="none" stroke="#f59e0b" strokeWidth="2.4"/>
    </g>}
    {layer==="floor" && <g fill="#34d399" fillOpacity=".25" stroke="#34d399" strokeWidth="1.5">
      <path d="M66 60h239v158H66zM306 60h117v77H306z"/>
      <path d="M74 75h219M74 85h219M74 95h219M74 105h219M74 115h219M74 125h219M74 135h219M74 145h219M74 155h219M74 165h219M74 175h219M74 185h219M74 195h219M74 205h219" strokeOpacity=".35"/>
    </g>}
    {layer==="tile" && <g>
      <rect x="306" y="139" width="116" height="78" fill="#38bdf8" fillOpacity=".25" stroke="#38bdf8" strokeWidth="2"/>
      <rect x="306" y="139" width="116" height="78" fill={"url(#"+id+"-tile)"}/>
    </g>}
    <g className="drawing-walls" fill="none" strokeWidth="1.7">
      <path d="M69 63h352v152H69zM65 59h360v160H65z" />
      <path d="M185 63v53m0 28v71M305 63v58m0 24v70M305 137h53m24 0h39M69 137h59m25 0h32"/>
      <path d="M185 144a28 28 0 0 0 28-28h-28M305 145a24 24 0 0 0 24-24h-24M358 137a24 24 0 0 0 24 24v-24M128 137a25 25 0 0 0 25 25v-25" strokeWidth="1"/>
      <rect x="329" y="171" width="36" height="31" rx="1"/><path d="M329 171l36 31m-36 0 36-31"/>
      <rect x="393" y="167" width="17" height="40" rx="6"/><circle cx="401" cy="176" r="2"/>
      <path d="M99 60h53m74 0h44m76 0h45M98 217h57m64 0h49" strokeWidth="4"/>
    </g>
    {layer==="paint" && <path d="M70 64h350v150H70zM185 65v50m0 30v68M305 65v55m0 27v66M306 137h51m27 0h33M72 137h55m28 0h28" fill="none" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round"/>}
    <g className="drawing-caption small-room" textAnchor="middle" fontSize="10">
      <text x="124" y="105">STUDY</text><text x="126" y="187">LIVING</text>
      <text x="244" y="108">KITCHEN</text><text x="246" y="185">DINING</text>
      <text x="366" y="105">BED 01</text><text x="375" y="157">WET AREA</text>
    </g>
    <g className="drawing-caption" fontSize="9">
      <path d="M78 278h-23v-25h10" fill="none" stroke="currentColor"/>
      <circle cx="65" cy="253" r="2.8" fill="#f59e0b"/>
      <text x="85" y="276" className="drawing-annotation">{layer==="slab"?(rev?"S01 · REVISED SLAB EXTENT":"S01 · GROUND FLOOR SLAB"):layer==="floor"?"F01 · FLOOR FINISH AREAS":layer==="tile"?"T01 · WET AREA FLOOR":"P01 · WALL LINES"}</text>
      <text x="85" y="291">ILLUSTRATIVE ONLY · NOT FOR CONSTRUCTION</text>
      <path d="M461 89V54l-8 10m8-10 8 10" fill="none" stroke="currentColor"/>
      <text x="457" y="43">N</text>
      <text x="421" y="279">QT-101</text><text x="421" y="291">{"REV " + revision}</text>
    </g>
    <path d="M29 308h449" className="drawing-ticks"/>
    <text x="31" y="325" className="drawing-caption" fontSize="8.5">QUICK TAKEOFF / ORIGINAL SAMPLE DRAWING</text>
  </svg>;
}
