"use client";
import { ArrowDownRight, Brush, Droplets, Grid2X2, Hammer, Layers3, PaintRoller, PanelsTopLeft, Ruler, SquareStack } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { trades } from "@/lib/catalog";
const icons = [Ruler,Hammer,PaintRoller,PanelsTopLeft,Grid2X2,Layers3,SquareStack,Droplets,Brush];

export function TradeSelector({onTrade}:{onTrade:(id:string)=>void}) {
  const [chosen,setChosen]=useState(0);
  const tabs=useRef<(HTMLButtonElement|null)[]>([]);
  const tr=trades[chosen];
  const Icon=icons[chosen];
  function keys(event:KeyboardEvent<HTMLButtonElement>,i:number) {
    let next=i;
    if(event.key==="ArrowRight"||event.key==="ArrowDown") next=(i+1)%trades.length;
    else if(event.key==="ArrowLeft"||event.key==="ArrowUp") next=(i+trades.length-1)%trades.length;
    else if(event.key==="Home") next=0;
    else if(event.key==="End") next=trades.length-1;
    else return;
    event.preventDefault(); setChosen(next); tabs.current[next]?.focus();
  }
  return <section id="trades" className="section surface">
    <div className="wrap">
      <div className="section-heading split-heading">
        <div><p className="eyebrow section-kicker"><span>01</span> Trades we measure</p><h2>One trade.<br/>The right scope.</h2></div>
        <p>Concrete, carpentry or the last coat of paint. Pick your trade to see exactly what gets measured and where the scope stops.</p>
      </div>
      <div className="trade-shell">
        <div className="trade-tabs" role="tablist" aria-label="Choose your trade">
          {trades.map((trade,i)=>{ const Ti=icons[i];return <button type="button" key={trade.id} ref={node=>{tabs.current[i]=node;}} role="tab" id={"trade-tab-"+trade.id} aria-selected={chosen===i} aria-controls={"trade-panel-"+trade.id} tabIndex={chosen===i?0:-1} onKeyDown={e=>keys(e,i)} onClick={()=>setChosen(i)}><Ti size={17}/>{trade.short}</button>; })}
        </div>
        {trades.map((trade,i)=><div key={trade.id} id={"trade-panel-"+trade.id} role="tabpanel" aria-labelledby={"trade-tab-"+trade.id} hidden={i!==chosen} className="trade-panel">
          {i===chosen && <>
            <div className="trade-main"><div className="feature-icon"><Icon size={25}/></div><p className="micro">{tr.label}</p><h3>{tr.name}</h3><p>{tr.summary}</p><span className="metric-pill">{tr.units}</span></div>
            <div className="trade-details"><h4>What we measure</h4><ul>{tr.measures.map(m=><li key={m}>{m}</li>)}</ul><div className="trade-scope"><strong>Typical jobs:</strong> {tr.jobs}. One trade per package.</div><a href="#upload" className="inline-link" onClick={()=>onTrade(tr.id)}>Request a {tr.short.toLowerCase()} takeoff <ArrowDownRight size={17}/></a></div>
          </>}
        </div>)}
      </div>
    </div>
  </section>;
}
