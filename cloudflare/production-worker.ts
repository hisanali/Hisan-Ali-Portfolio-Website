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
function previewResponse(response: Response) {
  const result = new Response(response.body, response);
  result.headers.set('X-Robots-Tag', 'noindex, nofollow, noimageindex');
  result.headers.set('Referrer-Policy', 'no-referrer');
  return result;
}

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
  if (url.pathname === '/templates/lawha-builder/demo/' && env.ASSETS) {
    const code = url.searchParams.get('d');
    const shell = await env.ASSETS.fetch(request);
    if (code === null) return shell;
    if (!/^[a-z0-9]{10}$/.test(code) || request.method !== 'GET' || !shell.ok) return previewResponse(shell);
    const api = new URL('/api/lawha/designs/' + code, url);
    const result = await lawhaDesigns(new Request(api), env);
    if (!result.ok) return previewResponse(shell);
    const { site } = await result.json() as {site: {name:string, tabBrand?:string, favicon?:{img:string}, pages: {seoTitle?:string, seoDescription?:string, sharePhoto?:{img:string}}[]}};
    const page = site.pages[0];
    const escape = (value:string) => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    const title = escape(page.seoTitle || site.name || 'Website');
    let tags = '<meta property="og:title" content="' + title + '">';
    if (page.seoDescription) tags += '<meta property="og:description" content="' + escape(page.seoDescription) + '">';
    const image = page.sharePhoto?.img;
    if (image && /^m[a-z0-9]{4,12}$/.test(image)) {
      const src = api.href + '/media/' + image;
      tags += '<meta property="og:image" content="' + src + '"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + src + '">';
    }
    const tab = typeof site.tabBrand === 'string' && site.tabBrand.trim() ? escape(site.tabBrand.trim()) : title;
    const icon = site.favicon?.img;
    const source = (await shell.text()).replace(/<link rel="canonical"[^>]*>/i, '');
    const branded = icon && /^m[a-z0-9]{4,12}$/.test(icon)
      ? source.replace('<link rel="icon" href="/templates/lawha-builder/icons/icon-64.png">', '<link rel="icon" href="' + api.href + '/media/' + icon + '">') : source;
    const html = branded.replace('</head>', () => tags + '</head>').replace(/<title>.*?<\/title>/, () => '<title>' + tab + '</title>');
    return previewResponse(new Response(html, {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store'}}));
  }
  if (/^\/api\/empire\/(?:rooms|city)(?:\/|$)/.test(url.pathname)) return empireRooms(request, env);
  if (url.pathname.startsWith('/api/lawha/designs')) return previewResponse(await lawhaDesigns(request, env));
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
