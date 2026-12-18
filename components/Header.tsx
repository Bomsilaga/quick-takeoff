"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function Brand() {
  return <a className="brand" href="#top" aria-label="Quick Takeoff home">
    <span className="brand-crop" aria-hidden="true">
      <Image className="approved-brand-art" src="/quick-takeoff-logo.png" width={1254} height={1254} alt="" sizes="(max-width: 660px) 150px, 190px" preload/>
    </span>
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
        <a href="#upload" className="button primary header-cta" onClick={()=>setOpen(false)}>Try quote preview <ArrowDownRight size={17}/></a>
        <button type="button" className="icon-button menu-button" aria-controls="main-navigation" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(o=>!o)}>{open?<X size={22}/>:<Menu size={22}/>}</button>
      </div>
    </div>
  </header>;
}
