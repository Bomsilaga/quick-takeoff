"use client";
import { useState } from "react";
import { ArrowDownRight, Check, Clock3, Zap } from "lucide-react";
import { packages, retainers } from "@/lib/catalog";

export type PackageType="once-off"|"retainer";
export function PricingSection({onSelect}:{onSelect:(type:PackageType,size:string,tier:string)=>void}){
  const [plan,setPlan]=useState<PackageType>("once-off");
  const monthly=plan==="retainer";
  const offers=monthly?retainers:packages;
  return <section className="section surface" id="pricing"><div className="wrap">
    <div className="section-heading split-heading pricing-heading">
      <div><p className="eyebrow section-kicker">Launch pricing</p><h2>Pick your package.</h2></div>
      <div className="price-toggle" role="group" aria-label="Pricing type">
        <button type="button" aria-pressed={!monthly} onClick={()=>setPlan("once-off")}>Once-off jobs</button>
        <button type="button" aria-pressed={monthly} onClick={()=>setPlan("retainer")}>Monthly retainers</button>
      </div>
    </div>
    <p className="tax-note">Launch saving already applied. All prices in AUD, excluding GST.</p>
    <div className="price-grid" aria-live="polite">
      {offers.map((p,i)=>{
        const featured="featured" in p && p.featured;
        return <article className={"price-card"+(featured?" featured":"")} key={p.name}>
          <div className="price-meta"><span className="micro">{p.label}</span></div>
          <h3>{p.name}</h3>
          <div className="price-amount">{"prefix" in p&&<small>{p.prefix}</small>}{p.price}{monthly&&<small>/mo</small>}</div>
          <p>{p.detail}</p>
          <div className="price-time"><Clock3 size={16}/> {p.time}</div>
          <ul>{p.points.map(point=><li key={point}><Check size={17}/>{point}</li>)}</ul>
          <a className={"button "+(featured?"primary":"light-outline")} href="#upload" onClick={()=>onSelect(plan,p.size,monthly?["starter","growing","partner"][i]:"")}>{monthly?"Preview this plan":"Preview this package"} <ArrowDownRight size={17}/></a>
        </article>;
      })}
    </div>
    <p className="launch-pricing-note"><Zap size={17}/><span><strong>Need it tomorrow?</strong> Eligible 24-hour rush jobs are +50%, subject to availability. We confirm your fee and delivery time upfront.</span></p>
  </div></section>;
}
