"use client";
import { useState } from "react";
import { ArrowDownRight, Check, Clock3, ShieldCheck, Tag, Zap } from "lucide-react";
import { packages, retainers } from "@/lib/catalog";
import { site } from "@/lib/site";

export type PackageType="once-off"|"retainer";
export function PricingSection({onSelect}:{onSelect:(type:PackageType,size:string,tier:string)=>void}){
  const [plan,setPlan]=useState<PackageType>("once-off");
  const monthly=plan==="retainer";
  const offers=monthly?retainers:packages;
  return <section className="section surface" id="pricing"><div className="wrap">
    <div className="section-heading split-heading pricing-heading">
      <div><p className="eyebrow section-kicker"><span>03</span> Straight-up pricing</p><h2>Know the fee upfront.</h2></div>
      <div className="price-toggle" role="group" aria-label="Pricing type">
        <button type="button" aria-pressed={!monthly} onClick={()=>setPlan("once-off")}>Once-off jobs</button>
        <button type="button" aria-pressed={monthly} onClick={()=>setPlan("retainer")}>Monthly retainers</button>
      </div>
    </div>
    <p className="tax-note">All prices in AUD, excluding GST, from {site.name} (<span className="abn">{site.abnLabel}</span>). We confirm your scope, fee and turnaround before work starts.</p>
    <div className="price-grid" aria-live="polite">
      {offers.map((p,i)=>{
        const featured="featured" in p && p.featured;
        return <article className={"price-card"+(featured?" featured":"")} key={p.name}>
          <div className="price-meta"><span className="micro">{p.label}</span>{featured&&<span className="price-badge">RECOMMENDED</span>}</div>
          <h3>{p.name}</h3>
          <div className="price-amount">{"prefix" in p&&<small>{p.prefix}</small>}{p.price}{monthly&&<small>/mo</small>}</div>
          <p>{p.detail}</p>
          <div className="price-time"><Clock3 size={16}/> {p.time}</div>
          <ul>{p.points.map(point=><li key={point}><Check size={17}/>{point}</li>)}</ul>
          <a className={"button "+(featured?"primary":"light-outline")} href="#upload" onClick={()=>onSelect(plan,p.size,monthly?["starter","growing","partner"][i]:"")}>{monthly?"Enquire about this plan":"Request this package"} <ArrowDownRight size={17}/></a>
        </article>;
      })}
    </div>
    <div className="price-extras"><div><Tag size={20}/><span><strong>First job: 50% off</strong><br/>On your first eligible once-off takeoff, up to A$250.</span></div><div><Zap size={20}/><span><strong>24-hour rush: +50%</strong><br/>Subject to capacity. Your own rate card setup is included.</span></div></div>
    <div className="scope-note"><ShieldCheck size={22}/><p><strong>Clear scope from the start.</strong> We confirm what to measure, what to price and what needs clarification before we begin.</p></div>
  </div></section>;
}
