import { serviceInfo, sourceFields } from './enquiry-sources';
import { createHash } from 'node:crypto';
export const SHEET_ID = '1DJQG8YA4keIZ7mB8Esd6zrrapjdUwPTZk9Xfioe7hNA';
export const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit#gid=599293004`;
const FORM = 'https://docs.google.com/forms/u/0/d/e/1FAIpQLSfJndk37Z7sfGsaS8Nn3ujDMIBhU75pl0FRnykxge4fwxFfcQ/formResponse';
const headers = { 'Cache-Control':'private, no-store', 'X-Content-Type-Options':'nosniff' };
const limits = new Map<string,{count:number;expires:number}>();
const uuid = (v:unknown) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(v));
const text = (v:unknown,max:number) => String(v||'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').trim().slice(0,max);
export const qaName = /^Website QA(?:$|\s*[-–—:])/i;
export const qaMessage = /^(Setup test for Hisan[’']s private enquiry inbox|Synthetic migration verification only|QA TEST ONLY\b)/i;
export function isTestEnquiry(details:Record<string,string>) {
 return qaName.test(details.name || '') || qaMessage.test(details.message || '');
}
export function enquiryFields(value:Record<string,unknown>) {
 const details:Record<string,string>={};
 for (const [key,max] of [['name',100],['email',254],['phone',50],['service',100],['budget',100],['message',5000],['website',300],['goal',1000],['reply',100]] as const) details[key]=text(value[key],max);
 if(!details.name || !details.message || (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) && !/\d{6}/.test(details.phone.replace(/\D/g,'')))) throw new Error('Please include your name, message and a valid email or phone number.');
 details.language = ['ar','en'].includes(String(value.language)) ? String(value.language) : '';
 details.market = ['OM','AE','SA','QA','KW','BH','GCC','other'].includes(String(value.market)) ? String(value.market) : '';
 const rawPath = text(value.source_page,400);
 const path = rawPath && !rawPath.endsWith('/') ? rawPath+'/' : rawPath;
 details.source_page = /^\/(?:[a-z0-9-]+\/)*$/i.test(path) && !/^\/(?:ar\/)?(?:contact|admin|api|insights)(?:\/|$)/i.test(path) ? path : '';
 Object.assign(details,sourceFields(value,details.source_page));
 const choice=serviceInfo(details.service);
 if(choice) details.service_name=choice[0];
 return details;
}
export async function portfolioRestResponse(resource:string,method='GET',body?:object,prefer?:string){
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_SECRET_KEY;
 if(!base||!key)throw new Error('Enquiry storage is not configured.');
 return fetch(`${base}/rest/v1/${resource}`,{method,headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},body:body?JSON.stringify(body):undefined,cache:'no-store',signal:AbortSignal.timeout(10000)});
}
export function enquiryResponse(path:string,method='GET',body?:object,prefer?:string){
 return portfolioRestResponse('portfolio_enquiries'+path,method,body,prefer);
}
export async function enquiryStore(path:string,method='GET',body?:object,prefer?:string){
 const result=await enquiryResponse(path,method,body,prefer);
 if(!result.ok)throw new Error('Enquiry storage is temporarily unavailable.');
 return result.status===204?null:result.json();
}
export async function collectEnquiry(request:Request){
 const json=(body:object,status=200)=>Response.json(body,{status,headers});
 const origin=request.headers.get('origin');
 if(origin!=='https://hisanali.com'&&origin!=='https://www.hisanali.com'&&!(process.env.NODE_ENV!=='production'&&origin===new URL(request.url).origin&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin||'')))return json({error:'Invalid origin.'},403);
 const now=Date.now(),key=createHash('sha256').update(request.headers.get('x-forwarded-for')?.split(',')[0]||'unknown').digest('hex');
 for(const [id,item]of limits)if(item.expires<now)limits.delete(id);
 const limit=limits.get(key)||{count:0,expires:now+600000};limits.set(key,limit);
 if(++limit.count>10||limits.size>10000)return json({error:'Please wait before sending another enquiry.'},429);
 try{
  let data='';const reader=request.body?.getReader();if(!reader)return json({error:'Missing enquiry.'},400);let size=0;const decoder=new TextDecoder();
  while(true){const chunk=await reader.read();if(chunk.done)break;size+=chunk.value.length;if(size>20000){await reader.cancel();return json({error:'Enquiry too large.'},413);}data+=decoder.decode(chunk.value,{stream:true});}data+=decoder.decode();
  const input=JSON.parse(data);if(!uuid(input.id))return json({error:'Invalid submission.'},400);
  if(input.company_website)return json({received:true},202); // honeypot: not stored or mirrored
  let details;try{details=enquiryFields(input);}catch(error){return json({error:(error as Error).message},400);}
  const rows=await enquiryStore('?on_conflict=id','POST',{id:input.id,details,session_id:input.link_journey===true&&uuid(input.session_id)?input.session_id:null},'resolution=ignore-duplicates,return=representation');
  if(rows.length){
   const body=new URLSearchParams({'entry.975940308':details.name,'entry.974041241':details.email,'entry.1031713771':details.phone,'entry.406911209':isTestEnquiry(details)?'Website QA':'','entry.1629603893':details.budget,'entry.1936083772':[details.message,details.language&&`Language: ${details.language}`,details.market&&`Market: ${details.market}`,details.source_page&&`Source page: ${details.source_page}`,details.service&&`Service: ${details.service_name || details.service} (${details.service})`,details.service_mix&&`Original service mix: ${details.service_mix}`,details.source_id&&`Source item: ${details.source_type} / ${details.source_id} · ${details.source_name}`,details.source_path&&`Source link: ${details.source_path}`,details.website&&`Website: ${details.website}`,details.goal&&`Primary goal: ${details.goal}`,details.reply&&`Preferred reply: ${details.reply}`,`Receipt ID: ${input.id}`].filter(Boolean).join('\n\n')});
   const choice=serviceInfo(details.service);
   if(choice) body.set('entry.427941684',choice[1]);
   let delivery='unconfirmed';
   try{const response=await fetch(FORM,{method:'POST',body,signal:AbortSignal.timeout(8000)});if(response.ok)delivery='accepted';}catch{}
   // Inbox receipt is authoritative; Google Form HTTP acceptance is separately labelled.
   try{await enquiryStore(`?id=eq.${input.id}`,'PATCH',{sheet_delivery:delivery});}catch{}
  }
  return json({received:true,id:input.id,is_test:isTestEnquiry(details)},202);
 }catch(error){return json({error:error instanceof SyntaxError?'Invalid enquiry.':'Could not save your enquiry. Please retry or contact Hisan directly.'},error instanceof SyntaxError?400:503);}
}
export async function loadEnquiries(){return{generatedAt:new Date().toISOString(),source:'Private website inbox',rows:(await enquiryStore('?select=*&order=created_at.desc&limit=500')).filter((row:{details:Record<string,string>})=>!isTestEnquiry(row.details||{})),limit:500,sheetUrl:SHEET_URL};}
export async function updateEnquiry(input:Record<string,unknown>){
 if(!uuid(input.id)||!['new','read','contacted','qualified','won','lost','spam'].includes(String(input.status)))throw new Error('Invalid enquiry update.');
 const query=new URLSearchParams({id:'eq.'+input.id});
 if(input.expectedUpdatedAt!==undefined){
  const version=String(input.expectedUpdatedAt);
  if(!/^\d{4}-\d{2}-\d{2}T[0-9:.+-]+Z?$/.test(version)||!Number.isFinite(Date.parse(version)))throw new Error('Invalid enquiry version.');
  query.set('updated_at','eq.'+version);
 }
 return enquiryStore('?'+query,'PATCH',{status:input.status,notes:text(input.notes,2000),updated_at:new Date().toISOString()},'return=representation');
}
export async function readSheetValues(token:string,cells:'A1:H1'|'A1:H5000'):Promise<string[][]>{
 const range=encodeURIComponent("'Form responses 1'!"+cells);
 const response=await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}`,{headers:{Authorization:`Bearer ${token}`},cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw new Error(response.status===403?'Check the Sheets API and read access to the response sheet, then reconnect Google.':response.status===401?'Sign in again to read the response sheet.':'The response sheet could not be read. Try again later.');
 const data=await response.json();
 if(!data.range&&!Array.isArray(data.values))throw new Error('Google Sheets returned an incomplete response.');
 return data.values||[];
}
export function sheetSnapshot(values:string[][]){
 const rows:string[][]=[],rowNumbers:number[]=[];
 values.slice(1).forEach((row,i)=>{if(row.some(value=>String(value??'').trim()!=='')){rows.push(row);rowNumbers.push(i+2);}});
 return {generatedAt:new Date().toISOString(),source:'Contacts Us 2 (Responses)',sheetUrl:SHEET_URL,headers:values[0]||[],rows,rowNumbers,limit:4999,range:'A1:H5000'};
}
export async function loadSheet(token:string){return sheetSnapshot(await readSheetValues(token,'A1:H5000'));}
