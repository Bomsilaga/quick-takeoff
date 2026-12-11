"use client";
import { useState } from "react";
import { ArrowDownRight, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function Brand() {
  return <a className="brand" href="#top" aria-label="Quick Takeoff home">
    <svg className="brand-icon" aria-hidden="true" viewBox="0 0 40 40">
      <rect width="40" height="40" rx="8" fill="#f59e0b"/>
      <path d="M10 10h17v17H10zM23 23l8 8M14 18l4 4 6-7" stroke="#0f172a" strokeWidth="2.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="brand-name">Quick<span> Takeoff</span><small>TRADE ESTIMATING</small></span>
  </a>;
}

export function Header() {
  const [open,setOpen]=useState(false);
  return <header className="header">
    <div className="wrap header-inner">
      <Brand/>
      <nav id="main-navigation" aria-label="Main navigation" className={"main-nav" + (open?" open":"")}>
        {nav.map(([label,url])=><a key={url} href={url} onClick={()=>setOpen(false)}>{label}</a>)}
        {(site.whatsapp || site.phone) && <a className="mobile-contact" href={site.whatsapp || "tel:"+site.phone.replace(/[ ()-]/g,"")}><Phone size={17}/>{site.whatsapp?"WhatsApp":"Call us"}</a>}
      </nav>
      <div className="header-actions">
        {site.phone && <a className="icon-button phone-link" aria-label="Call Quick Takeoff" href={"tel:"+site.phone.replace(/[ ()-]/g,"")}><Phone size={17}/></a>}
        <a href="#upload" className="button primary header-cta" onClick={()=>setOpen(false)}>Upload Plans <ArrowDownRight size={17}/></a>
        <button type="button" className="icon-button menu-button" aria-controls="main-navigation" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(o=>!o)}>{open?<X size={22}/>:<Menu size={22}/>}</button>
      </div>
    </div>
  </header>;
}
