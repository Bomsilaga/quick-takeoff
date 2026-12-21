import { MAX_REQUEST_BYTES, validateIntake } from "@/lib/intake";
import { mailConfigured, sendQuoteRequest } from "@/lib/mailer";

export const runtime="nodejs";
const CONTACT="contact@quicktakeoff.com.au";
const SENT="Thanks, your request is in. We’ll email you a fixed fee and turnaround before any work starts.";
// Best-effort limit per connection: 5 requests per 10 minutes on each warm server.
const hits=new Map<string,number[]>();
function limited(request:Request){
  const ip=(request.headers.get("x-forwarded-for")??"").split(",")[0].trim()||"unknown", now=Date.now();
  const recent=(hits.get(ip)??[]).filter(t=>now-t<600000);recent.push(now);hits.set(ip,recent);
  if(hits.size>5000)hits.clear();
  return recent.length>5;
}
function json(payload:unknown,status:number){
  return Response.json(payload,{status,headers:{"Cache-Control":"no-store"}});
}

export async function POST(request:Request){
  const type=request.headers.get("content-type")??"";
  if(!type.toLowerCase().startsWith("multipart/form-data;")){
    return json({ok:false,message:"Send the quote form as multipart form data."},415);
  }
  const advertised=Number(request.headers.get("content-length")??0);
  if(advertised>MAX_REQUEST_BYTES)return json({ok:false,message:"Use 3 MB or less for the combined plans."},413);
  if(!request.body)return json({ok:false,message:"No form data was received."},400);
  try {
    const stream=request.body.getReader();
    const chunks:Uint8Array<ArrayBuffer>[]=[];
    let size=0;
    try{
      for(;;){
        const {value,done}=await stream.read();
        if(done)break;
        size+=value.byteLength;
        if(size>MAX_REQUEST_BYTES){await stream.cancel();return json({ok:false,message:"Use 3 MB or less for the combined plans."},413);}
        chunks.push(new Uint8Array(value));
      }
    }finally{stream.releaseLock();}
    // Blob MIME types are lower-cased; preserve the browser's case-sensitive boundary.
    const form=await new Response(new Blob(chunks),{headers:{"Content-Type":type}}).formData();
    const {issues,count}=await validateIntake(form);
    if(Object.keys(issues).length)return json({ok:false,message:"Check the highlighted details and try again.",fields:issues},422);

    // Bots: a filled hidden field or a form sent within 3 s of loading gets a quiet "ok" and is dropped.
    const trap=form.get("website"), started=Number(form.get("t"));
    if((typeof trap==="string"&&trap.trim())||(started&&Date.now()-started<3000))return json({ok:true,message:SENT},200);
    if(limited(request))return json({ok:false,message:"Too many requests from this connection. Email "+CONTACT+" instead."},429);
    if(!mailConfigured())return json({ok:false,message:"Online requests aren’t switched on yet. Email your plans to "+CONTACT+" or call 0468 603 515."},503);
    try{await sendQuoteRequest(form);}
    catch(err){
      // Log only the failure reason (code, SMTP command and server reply), never credentials.
      const e=err as {code?:string;command?:string;responseCode?:number;response?:string;message?:string};
      console.error("quote-request mail failed",JSON.stringify({code:e.code,command:e.command,responseCode:e.responseCode,response:e.response?.slice(0,200),message:e.message?.slice(0,200)}));
      return json({ok:false,message:"We couldn’t send your request just now. Email your plans to "+CONTACT+" or call 0468 603 515."},502);}
    return json({ok:true,filesSent:count,message:SENT},200);
  }catch{
    return json({ok:false,message:"The form could not be read. Check the files and try again."},400);
  }
}
