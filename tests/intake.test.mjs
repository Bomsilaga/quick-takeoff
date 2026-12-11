import assert from 'node:assert/strict';
import test from 'node:test';
const base=process.env.QT_TEST_URL||'http://127.0.0.1:3000';
const endpoint=base+'/api/quote-request';
const closedPdf=() => new Blob(['%PDF-1.4\n% Validation fixture only\n%%EOF\n'],{type:'application/pdf'});
function sample(){
  const form=new FormData();
  for(const [key,value] of Object.entries({name:'Test User',business:'Sample Concreting',phone:'0400 000 000',email:'test@example.com',trade:'concrete',jobSize:'small',packageType:'once-off',turnaround:'standard',deadline:'2027-01-15'}))form.append(key,value);
  form.append('plans',closedPdf(),'sample.pdf');
  return form;
}
const send = (form)=>fetch(endpoint,{method:'POST',body:form});

test('homepage renders the agreed scope',async ()=>{
  const res=await fetch(base+'/');
  assert.equal(res.status,200);
  const body=await res.text();
  assert.match(body,/You build it/);
  assert.match(body,/We measure it/);
  assert.match(body,/quick-takeoff-logo\.png/);
  assert.doesNotMatch(body,/quick-takeoff-mark\.svg/);
  assert.match(body,/slab-takeoff-isometric\.svg/);
  assert.match(body,/Australian Subbies/);
  assert.doesNotMatch(body,/no whole-building|full-building estimates|head-contractor tenders/i);
  assert.match(body,/Check quote request/);
  assert.match(body,/The preview checks your plans and form details without saving them or sending an enquiry/);
  assert.match(body,/ABN 47 828 511 857/);
  assert.doesNotMatch(body,/\[(?:PHONE|ABN|EMAIL)\]|\(planned\)/i);
});

test('valid sample gets preview-only success without contact data',async ()=>{
  const res=await send(sample());
  assert.equal(res.status,200);
  assert.equal(res.headers.get('cache-control'),'no-store');
  const body=await res.json();
  assert.deepEqual({ok:body.ok,mode:body.mode,submitted:body.submitted,count:body.filesValidated},{ok:true,mode:'preview',submitted:false,count:1});
  assert.equal(body.retained,false);
  assert.doesNotMatch(JSON.stringify(body),/test@example.com|0400/);
});

test('browser-style mixed-case multipart boundaries are preserved',async ()=>{
  const boundary='----WebKitFormBoundaryQuickTakeoffFixture';
  const prefix='--'+boundary+'\r\n';
  const fields={name:'Test User',business:'Sample Concreting',phone:'0400000000',email:'test@example.com',trade:'tiling',jobSize:'unsure',packageType:'retainer',retainerTier:'starter',turnaround:'standard'};
  const parts=Object.entries(fields).map(([k,v])=>prefix+'Content-Disposition: form-data; name="'+k+'"\r\n\r\n'+v+'\r\n');
  parts.push(prefix+'Content-Disposition: form-data; name="plans"; filename="sample.pdf"\r\nContent-Type: application/pdf\r\n\r\n%PDF-1.4\n%%EOF\r\n','--'+boundary+'--\r\n');
  const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'multipart/form-data; boundary='+boundary},body:parts.join('')});
  assert.equal(res.status,200);
  const body=await res.json();
  assert.equal(body.retained,false);
  assert.equal(body.submitted,false);
});

test('required fields and arbitrary trade selections are rejected',async ()=>{
  const form=sample();
  form.delete('business');
  form.set('trade','whole-building');
  form.set('email','broken-address');
  form.set('retainerTier','unknown');
  const res=await send(form);
  assert.equal(res.status,422);
  const body=await res.json();
  assert.ok(body.fields.business && body.fields.trade && body.fields.email && body.fields.retainerTier);
});

test('a renamed non-PDF is rejected',async ()=>{
  const form=sample();
  form.delete('plans');
  form.append('plans',new Blob(['not a pdf'],{type:'application/pdf'}),'renamed.pdf');
  const res=await send(form);
  assert.equal(res.status,422);
  assert.match((await res.json()).fields.plans,/contents/);
});

test('more than three files are rejected',async ()=>{
  const form=sample();
  for(let n=0;n<3;n++)form.append('plans',closedPdf(),'extra-'+n+'.pdf');
  const res=await send(form);
  assert.equal(res.status,422);
  assert.match((await res.json()).fields.plans,/three/);
});

test('combined file size is limited',async ()=>{
  const form=sample();
  const longPdf=new Blob(['%PDF-1.4',new Uint8Array(3*1024*1024)],{type:'application/pdf'});
  form.append('plans',longPdf,'large.pdf');
  const res=await send(form);
  assert.equal(res.status,422);
  assert.match((await res.json()).fields.plans,/3 MB/);
});

test('a body larger than the parser limit is rejected',async ()=>{
  const form=sample();
  form.append('notes','x'.repeat(4*1024*1024));
  const res=await send(form);
  assert.equal(res.status,413);
});

test('non-multipart data is rejected',async ()=>{
  const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
  assert.equal(res.status,415);
});
