import { tradeOptions } from "./catalog";
export const MAX_FILES=3;
export const MAX_FILE_BYTES=3*1024*1024;
export const MAX_REQUEST_BYTES=4*1024*1024;

export const intakeOptions = {
  packageType: [{id:"once-off",label:"Once-off job"},{id:"retainer",label:"Monthly retainer"}],
  jobSize: [{id:"small",label:"Small"},{id:"medium",label:"Medium"},{id:"large",label:"Large"},{id:"unsure",label:"Not sure — quote me"}],
  turnaround: [{id:"standard",label:"Standard · 48h on eligible jobs"},{id:"rush",label:"24h rush · subject to availability"}],
} as const;

const names: Record<string,{label:string; max:number; required?:boolean}> = {
  name:{label:"full name",max:100,required:true}, business:{label:"business name",max:120,required:true},
  phone:{label:"phone / WhatsApp",max:32,required:true}, email:{label:"email",max:254,required:true},
  notes:{label:"notes",max:1200}, plansLink:{label:"plans link",max:500}, deadline:{label:"deadline",max:10}, rateCard:{label:"rate card option",max:3}, retainerTier:{label:"retainer plan",max:7},
};
const allowedEnum: Record<string, readonly string[]>={
  trade:tradeOptions.map(t=>t.id),
  packageType:intakeOptions.packageType.map(t=>t.id),
  jobSize:intakeOptions.jobSize.map(t=>t.id),
  turnaround:intakeOptions.turnaround.map(t=>t.id),
};
const types={pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg"} as const;
function ext(file:File) {return file.name.split(".").at(-1)?.toLowerCase()??"";}
export function fileError(files:File[]) {
  if(!files.length) return "Add at least one plan.";
  if(files.length>MAX_FILES) return "Attach no more than three plans.";
  if(files.reduce((n,f)=>n+f.size,0)>MAX_FILE_BYTES) return "The combined file size must be 3 MB or less.";
  if(files.some(f=>!f.size)) return "One of the plans is empty.";
  if(files.some(f=>{const type=types[ext(f) as keyof typeof types];return !type || (!!f.type && f.type!=="application/octet-stream" && f.type!==type);})) return "Use PDF, PNG, JPG or JPEG plans.";
  return "";
}

async function signatureMatches(file:File) {
  const n=new Uint8Array(await file.slice(0,8).arrayBuffer());
  const match=(p:number[])=>p.every((b,i)=>b===n[i]);
  switch(ext(file)) {
    case "pdf":return match([37,80,68,70,45]);
    case "png":return match([137,80,78,71,13,10,26,10]);
    default:return match([255,216,255]);
  }
}

export function linkOk(v:string){try{const u=new URL(v);return (u.protocol==="https:"||u.protocol==="http:")&&u.hostname.includes(".");}catch{return false;}}
// Browsers send one empty File when no file is chosen; ignore it.
export function chosenFiles(form:FormData){return form.getAll("plans").filter((f):f is File=>f instanceof File&&f.size>0);}

export async function validateIntake(form:FormData) {
  const issues:Record<string,string>={};
  for(const [key,rule] of Object.entries(names)){
    const entries=form.getAll(key);
    const field=entries[0];
    if(entries.length>1 || (field!==undefined && typeof field!=="string")){
      issues[key]="Use one text value for "+rule.label+"."; continue;
    }
    const value=typeof field==="string"?field.trim():"";
    if(rule.required && !value) issues[key]="Enter your "+rule.label+".";
    else if(value.length>rule.max) issues[key]="Shorten the "+rule.label+".";
    else if(key==="email"&&value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) issues.email="Enter a valid email address.";
    else if(key==="phone"&&value&&(!/^\+?[\d ().-]+$/.test(value)||value.replace(/\D/g,"").length<8||value.replace(/\D/g,"").length>15)) issues.phone="Enter a valid phone number.";
    else if(key==="deadline"&&value&&(!/^\d{4}-\d{2}-\d{2}$/.test(value)||Number.isNaN(Date.parse(value))||new Date(value).toISOString().slice(0,10)!==value)) issues.deadline="Enter a valid date.";
    else if(key==="retainerTier"&&value&&!["starter","growing","partner"].includes(value)) issues.retainerTier="Choose a retainer plan.";
    else if(key==="plansLink"&&value&&!linkOk(value)) issues.plansLink="Paste a full link starting with https://";
    else if(key==="rateCard"&&value&&value!=="yes") issues.rateCard="Use the rate card checkbox.";
  }
  for(const [key,allowed] of Object.entries(allowedEnum)){
    const answers=form.getAll(key); const input=answers[0];
    if(answers.length!==1 || typeof input!=="string" || !allowed.includes(input)) issues[key]="Choose one of the listed options.";
  }
  const received=form.getAll("plans");
  const plans=chosenFiles(form);
  const link=String(form.get("plansLink")??"").trim();
  const invalid=received.some(f=>!(f instanceof File))?"Attach plans as files.":plans.length?fileError(plans):link?"":"Upload your drawings or paste a link to them.";
  if(invalid) issues.plans=invalid;
  else if((await Promise.all(plans.map(signatureMatches))).some(m=>!m)) issues.plans="A file’s contents don’t match its extension. Choose a valid PDF or image.";
  return {issues,count:plans.length};
}
