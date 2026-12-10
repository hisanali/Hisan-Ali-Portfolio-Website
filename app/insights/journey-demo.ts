import { sourceFields, serviceInfo } from './enquiry-sources';
import { muscatDate } from './followups';
// Local preview only. These fictional records never reach production storage or Google.
export function demoJourneys(visit:string|null){
 const now=Date.now(),id='10101010-1010-4010-8010-101010101010',other='20202020-2020-4020-8020-202020202020';
 const events=[['page_view','/gcc/','Page opened',180000],['scroll_depth','/gcc/','75% of page',150000],['cta_contact','/gcc/','Start a conversation',100000],['page_view','/contact/','Page opened',95000],['lead_form','/contact/','Contact brief sent',15000]].map(([event_name,page,label,age],i)=>({id:String(i),session_id:id,event_name,page,label,target:'',received_at:new Date(now-Number(age)).toISOString()}));
 return{mode:'demo',generatedAt:new Date().toISOString(),sessions:[{session_id:id,started_at:new Date(now-180000).toISOString(),last_seen:new Date(now-1000).toISOString(),current_page:'/contact/',last_action:'lead_form',device:'mobile',context:{state:'active',browser:'Safari',os:'iOS',language:'en-OM',city:'Muscat',country:'OM',source:'google',medium:'organic'},page_views:2,clicks:4,leads:1,frustration:0,active_seconds:125,max_scroll:75},{session_id:other,started_at:new Date(now-400000).toISOString(),last_seen:new Date(now-40000).toISOString(),current_page:'/seo-expert-oman/',last_action:'site_click',device:'desktop',context:{state:'idle',browser:'Chrome',os:'Windows',language:'en',city:'Seeb',country:'OM',source:'linkedin',medium:'social'},page_views:3,clicks:8,leads:0,frustration:1,active_seconds:230,max_scroll:100}],events:visit===id?events:[],popular:[{page:'/gcc/',label:'Start a conversation',target:'/contact/',clicks:4}]};
}
export function demoActivity() {
  const {sessions, generatedAt} = demoJourneys(null);
  const [mobile, desktop] = sessions;
  const mobileEvents = demoJourneys(mobile.session_id).events.map(event => ({
    ...event, device:mobile.device, metadata:mobile.context, area:'content',
  }));
  const desktopEvent = {id:'sample-desktop', session_id:desktop.session_id, device:desktop.device, metadata:desktop.context,
    received_at:desktop.last_seen, event_name:'site_click', page:desktop.current_page, label:'View services', target:'/services/', area:'content'};
  return {mode:'demo', generatedAt, rows:[...mobileEvents, desktopEvent].sort((a,b) => b.received_at.localeCompare(a.received_at)), counts:[]};
}
export function demoEnquiries() {
 const examples = [
  ['Alya N.','Kinetic Press for our studio','We’re opening a small print and identity studio in Muscat. Could we use Kinetic Press for a bilingual portfolio?','/templates/kinetic-press/','websites','OM','en','new'],
  ['Omar S.','Google Ads for clinic bookings','We want more appointment bookings. Could you review our search campaigns before we increase spend?','/google-ads-oman/','google-ads','OM','en','read'],
  ['مريم ع.','متابعة خطة التسويق','أكملت فحص التسويق وأرغب في مناقشة أولويات الشهر القادم. أفضّل أن نبدأ بتحسين تجربة الموقع.','/growth-diagnostic/','strategy','AE','ar','contacted'],
  ['Ravi K.','A reporting app for our shops','We have three shops and want to see visits and sales together. Could we build something like the showroom staff app?','/work/showroom-staff-app/','apps','OM','en','qualified'],
  ['Hana A.','Saudi launch campaign','We are launching a new line in Riyadh and would like help with our first four weeks of paid social.','/gcc/ksa/','meta-ads','SA','en','new'],
  ['Sam P.','Local search for a new branch','We would like our new branch to show up in map searches before opening week.','','seo','','en','won']
 ];
 const now = Date.now();
 const plans:Record<number,[string,number]>={1:['Send campaign estimate',1],2:['مراجعة أولويات التسويق',0],3:['Call about the shop reporting brief',-1]};
 const rows = examples.map(([name,subject,message,source_page,service,market,language,status],i) => {
  const timestamp = new Date(now - (i * 690 + 15) * 60000).toISOString();
  const plan=plans[i],due=plan?muscatDate(new Date(now+plan[1]*86400000)):null;
  const replied=[2,3].includes(i)?new Date(Date.parse(timestamp)+600000).toISOString():null;
  const legacy = i===1 ? 'The clinic prefers an email estimate.' : '';
  const history:{recorded_at:string|null;changes:Record<string,unknown>}[]=[];
  if(plan) history.push({recorded_at:new Date(Date.parse(timestamp)+900000).toISOString(),changes:{next_action:plan[0],due_on:due,...(i===3?{status_from:'contacted',status_to:'qualified'}:{})}});
  if(replied) history.push({recorded_at:replied,changes:{channel:'Email',sent_at:replied,status_from:'read',status_to:'contacted'}});
  if(status==='won') history.push({recorded_at:new Date(Date.parse(timestamp)+1800000).toISOString(),changes:{status_from:'qualified',status_to:'won'}});
  if(legacy) history.push({recorded_at:null,changes:{legacy_note:legacy}});
  const quote = [2,3].includes(i) ? {quote_amount:i===3?685.125:3200, quote_currency:i===3?'OMR':'AED', quote_sent_on:muscatDate(new Date(timestamp))} : {};
  if (quote.quote_sent_on) history.unshift({recorded_at:new Date(Date.parse(timestamp)+1200000).toISOString(),changes:quote});
  return {...quote,next_action:plan?.[0]||null,due_on:due,first_replied_at:replied,history,id:'30303030-3030-4030-8030-'+String(303030303030+i),created_at:timestamp,updated_at:history[0]?.recorded_at||timestamp,
   details:{...sourceFields({source_item:i===0||i===2?source_page:''},source_page),service_name:serviceInfo(service)?.[0],name,subject,message,source_page,service,market,language,email:['alya','omar','maryam','ravi','hana','sam'][i]+'@example.com',phone:'',reply:'Email',budget:i===0?'OMR 800–1,200':''},
   status,notes:legacy,sheet_delivery:i===4?'unconfirmed':'accepted', session_id:i===0?'10101010-1010-4010-8010-101010101010':null};
 });
 return {mode:'demo',generatedAt:new Date().toISOString(),rows};
}
