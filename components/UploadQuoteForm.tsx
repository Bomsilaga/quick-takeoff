"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, FileText, LockKeyhole, MessageCircle, UploadCloud, X } from "lucide-react";
import { tradeOptions } from "@/lib/catalog";
import { fileError, intakeOptions } from "@/lib/intake";
import { site } from "@/lib/site";
import type { PackageType } from "./PricingSection";

type Props={
  trade:string; jobSize:string; packageType:PackageType; tier:string;
  onTrade:(s:string)=>void; onJobSize:(s:string)=>void; onPackageType:(s:PackageType)=>void; onTier:(s:string)=>void;
};
type Status={kind:"idle"|"pending"|"success"|"error"; message?:string};
type ResponseBody={ok?:boolean; submitted?:boolean; message?:string; fields?:Record<string,string>};

export function UploadQuoteForm({trade,jobSize,packageType,tier,onTrade,onJobSize,onPackageType,onTier}:Props){
  const fileInput=useRef<HTMLInputElement>(null);
  const [files,setFiles]=useState<File[]>([]);
  const [dragged,setDragged]=useState(false);
  const [fields,setFields]=useState<Record<string,string>>({});
  const [status,setStatus]=useState<Status>({kind:"idle"});
  const dragDepth=useRef(0);

  function add(next:File[]){
    if(!next.length)return;
    const merged=[...files];
    for(const file of next) if(!merged.some(f=>f.name===file.name&&f.size===file.size&&f.lastModified===file.lastModified)) merged.push(file);
    const invalid=fileError(merged);
    setStatus({kind:"idle"});
    setFields(f=>({...f,plans:invalid}));
    if(!invalid)setFiles(merged);
  }

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(status.kind==="pending")return;
    const uploadError=fileError(files);
    if(uploadError){setFields(f=>({...f,plans:uploadError}));setStatus({kind:"error",message:"Add a valid sample plan before checking the form."});fileInput.current?.focus();return;}
    const form=new FormData(event.currentTarget);
    for(const file of files)form.append("plans",file);
    setFields({});setStatus({kind:"pending"});
    try{
      // TODO: Wire backend API for live storage and notifications.
      // This route validates and discards these preview inputs.
      const res=await fetch("/api/quote-request",{method:"POST",body:form,cache:"no-store"});
      const result=(await res.json().catch(()=>({}))) as ResponseBody;
      if(!res.ok||!result.ok){
        setFields(result.fields??{});
        setStatus({kind:"error",message:result.message??(res.status===413?"Use 3 MB or less for the combined plans.":"The preview could not validate the form. Try again.")});return;
      }
      setStatus({kind:"success",message:result.message??"Preview validation passed. No enquiry was sent."});
    }catch{setStatus({kind:"error",message:"Couldn’t reach the preview checker. Check your connection and try again."});}
  }

  function error(key:string) {return fields[key]?<small className="field-error" id={"error-"+key}>{fields[key]}</small>:null;}
  function invalid(key:string) {return { "aria-invalid": fields[key] ? true : undefined,"aria-describedby":fields[key]?"error-"+key:undefined };}

  return <section className="section upload-section" id="upload"><div className="wrap upload-layout">
    <aside className="upload-intro">
      <p className="eyebrow section-kicker"><span>05</span> Start a trade quote</p>
      <h2>Send plans.<br/>Get moving.</h2>
      <p>Tell us what you’re pricing and when it needs to go out. We’ll confirm the scope, turnaround and a fixed fee before we start.</p>
      <div className="upload-aside"><LockKeyhole size={21}/><div><strong>Preview only</strong><span>Use a sample drawing. This form validates your inputs but doesn’t keep your plans or send an enquiry.</span></div></div>
      {site.whatsapp?<a href={site.whatsapp} className="inline-link"><MessageCircle size={17}/> Prefer WhatsApp? Message us <ArrowUpRight size={16}/></a>:<div className="upload-placeholder"><MessageCircle size={17}/> WhatsApp contact: [PHONE]</div>}
    </aside>
    <form className="quote-form" onSubmit={submit} encType="multipart/form-data">
      <div className="form-title"><div><h3>Request a quote</h3><p>One trade, one package. Start with the essentials.</p></div><span className="sample-tag">60-SEC FORM</span></div>
      <fieldset disabled={status.kind==="pending"}>
        <div className="form-grid">
          <label>Full name <span>*</span><input name="name" autoComplete="name" required placeholder="Sam Taylor" maxLength={100} {...invalid("name")}/>{error("name")}</label>
          <label>Business name <span>*</span><input name="business" autoComplete="organization" required placeholder="Your trade business" maxLength={120} {...invalid("business")}/>{error("business")}</label>
          <label>Phone / WhatsApp <span>*</span><input name="phone" type="tel" autoComplete="tel" required placeholder="04xx xxx xxx" maxLength={32} {...invalid("phone")}/>{error("phone")}</label>
          <label>Email <span>*</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" maxLength={254} {...invalid("email")}/>{error("email")}</label>
          <label>Trade <span>*</span><select name="trade" value={trade} onChange={e=>onTrade(e.target.value)} required {...invalid("trade")}><option value="" disabled>Choose your trade</option>{tradeOptions.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select>{error("trade")}</label>
          <label>Package type <span>*</span><select name="packageType" value={packageType} onChange={e=>onPackageType(e.target.value as PackageType)} required {...invalid("packageType")}>{intakeOptions.packageType.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select>{error("packageType")}</label>
          {packageType==="retainer" && <label className="field-wide">Retainer plan<select name="retainerTier" value={tier} onChange={e=>onTier(e.target.value)} {...invalid("retainerTier")}><option value="">Not sure</option><option value="starter">Starter Tradie</option><option value="growing">Growing Crew</option><option value="partner">Full Estimating Partner</option></select>{error("retainerTier")}</label>}
          <label>Job size <span>*</span><select name="jobSize" value={jobSize} onChange={e=>onJobSize(e.target.value)} required {...invalid("jobSize")}>{intakeOptions.jobSize.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select>{error("jobSize")}</label>
          <label>Turnaround <span>*</span><select name="turnaround" defaultValue="standard" required {...invalid("turnaround")}>{intakeOptions.turnaround.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select>{error("turnaround")}</label>
          <label>Tender deadline <small>(optional)</small><input name="deadline" type="date" {...invalid("deadline")}/>{error("deadline")}</label>
          <label className="checkbox rate-option"><input name="rateCard" value="yes" type="checkbox"/> I have a rate card to use</label>
        </div>
        <div className="file-field">
          <p className="field-label" id="plans-label">Plans <span>*</span></p>
          <label className={"drop-zone"+(dragged?" is-dragged":"")} htmlFor="plans-input"
            onDragEnter={e=>{e.preventDefault();dragDepth.current++;setDragged(true);}}
            onDragOver={e=>{e.preventDefault();e.dataTransfer.dropEffect="copy";}}
            onDragLeave={e=>{e.preventDefault();dragDepth.current=Math.max(0,dragDepth.current-1);if(!dragDepth.current)setDragged(false);}}
            onDrop={e=>{e.preventDefault();dragDepth.current=0;setDragged(false);add(Array.from(e.dataTransfer.files));}}>
            <input id="plans-input" ref={fileInput} className="visually-hidden input-overlay" type="file" multiple accept="application/pdf,image/png,image/jpeg,.pdf,.png,.jpg,.jpeg" aria-labelledby="plans-label plans-hint" {...invalid("plans")} onChange={e=>{add(Array.from(e.currentTarget.files??[]));e.currentTarget.value="";}}/>
            <UploadCloud size={25}/><strong>Drop your plans here or browse</strong><small id="plans-hint">PDF, PNG or JPG · up to 3 files, 3 MB combined</small>
          </label>
          {error("plans")}
          {files.length>0 && <ul className="file-list" aria-label="Selected plans">{files.map((f,i)=><li key={f.name+"-"+f.lastModified+"-"+i}><FileText size={17}/><span>{f.name}</span><small>{Math.max(1,Math.round(f.size/1024))} KB</small><button type="button" aria-label={"Remove "+f.name} className="icon-button" onClick={()=>{setFiles(list=>list.filter((_,n)=>n!==i));setFields(prev=>({...prev,plans:""}));setStatus({kind:"idle"});}}><X size={16}/></button></li>)}</ul>}
        </div>
        <label className="notes-label">Notes <small>(optional)</small><textarea rows={3} name="notes" maxLength={1200} placeholder="Scope, exclusions or a drawing revision we should know about…" {...invalid("notes")}/>{error("notes")}</label>
        <button type="submit" className="button primary form-submit" aria-busy={status.kind==="pending"}>{status.kind==="pending"?"Checking preview…":"Check quote request"} <ArrowUpRight size={19}/></button>
      </fieldset>
      {status.message && <p className={"form-status "+status.kind} role={status.kind==="error"?"alert":"status"}>{status.kind==="success"&&<CheckCircle2 size={19}/>} {status.message}</p>}
    </form>
  </div></section>;
}
