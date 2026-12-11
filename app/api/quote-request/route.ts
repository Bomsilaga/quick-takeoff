import { MAX_REQUEST_BYTES, validateIntake } from "@/lib/intake";
import { previewRetention } from "@/lib/retention";

export const runtime="nodejs";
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

    // TODO: Wire backend API before accepting real quotes. Use private storage,
    // spam protection, file scanning, a request record, and an email notification.
    // Never echo file bytes or contact data. The preview deliberately saves nothing.
    return json({ok:true,mode:"preview",submitted:false,retained:false,filesValidated:count,message:previewRetention.confirmation},200);
  }catch{
    return json({ok:false,message:"The form could not be read. Check the files and try again."},400);
  }
}
