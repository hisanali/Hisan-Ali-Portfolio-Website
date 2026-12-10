import { empireRooms } from './empire-rooms.mjs';
export { EmpireRoom } from './empire-rooms.mjs';
import { lawhaDesigns } from './lawha-designs.mjs';
export { LawhaDesign } from './lawha-designs.mjs';
import realtime from './realtime-public.json';
import { GET, POST } from '../scripts/portfolio-admin-entry';
import { ownerAlertRequest, recordVisits } from './visit-alerts.mjs';
export { VisitAlerts } from './visit-alerts.mjs';
import { collectActivityAndNotify } from '../app/insights/activity';
import { collectEnquiry } from '../app/insights/enquiries';

// Production uses the existing backend, preserving data continuity and rollback.
export default {
 async fetch(request:Request, env:{ASSETS?:{fetch(request:Request):Promise<Response>}}, ctx:{waitUntil(promise:Promise<unknown>):void}) {
  const url=new URL(request.url);
  if(url.hostname==='www.hisanali.com'){
   url.hostname='hisanali.com';return Response.redirect(url.toString(),308);
  }
  if (['/gcc/oman/', '/services/', '/blog/local-seo-muscat-businesses/'].includes(url.pathname) && env.ASSETS) {
   if (url.searchParams.get('lang') === 'ar') {
    url.pathname = '/ar' + url.pathname;
    url.searchParams.delete('lang');
    return Response.redirect(url.toString(), 301);
   }
   return env.ASSETS.fetch(request);
  }
  if (url.pathname.startsWith('/api/empire/rooms')) return empireRooms(request, env);
  if (url.pathname.startsWith('/api/lawha/designs')) return lawhaDesigns(request, env);
  const geo = (request as Request & {cf?: {city?:string; region?:string; country?:string}}).cf ?? {};
  const headers=new Headers(request.headers);
  headers.set('x-forwarded-for',request.headers.get('cf-connecting-ip')||'unknown');
  request=new Request(request,{headers});
  let response:Response;
  if(/^\/api\/multiplayer\/config\/?$/.test(url.pathname))response=Response.json(realtime,{headers:{'Cache-Control':'no-store'}});
  else if(/^\/api\/site-activity\/?$/.test(url.pathname))response=request.method==='POST'?await collectActivityAndNotify(request, ids => ctx.waitUntil(recordVisits(env, ids)), geo):new Response('Method not allowed',{status:405});
  else if(/^\/api\/contact-enquiry\/?$/.test(url.pathname))response=request.method==='POST'?await collectEnquiry(request):new Response('Method not allowed',{status:405});
  else if(/^\/admin\/visit-alerts\/?$/.test(url.pathname))response=await ownerAlertRequest(request, env);
  else if(/^\/admin(?:\/|$)/.test(url.pathname))response=request.method==='GET'?await GET(request):request.method==='POST'?await POST(request):new Response('Method not allowed',{status:405});
  else response=await notFound(request,env);
  const result=new Response(response.body,response);
  result.headers.set('X-Robots-Tag','noindex, nofollow');
  return result;
 }
};

// Addresses with no page get the site's error page (404.html, built from 404-desk.html), still with a 404 status.
async function notFound(request:Request, env:{ASSETS?:{fetch(request:Request):Promise<Response>}}) {
 try{
  if(env?.ASSETS&&request.method==='GET'){
   for(const path of ['/404','/404.html']){
    const page=await env.ASSETS.fetch(new Request(new URL(path,request.url)));
    if(page.ok&&(page.headers.get('content-type')||'').includes('text/html'))return new Response(page.body,{status:404,headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}});
   }
  }
 }catch{}
 return new Response('Not found',{status:404});
}
