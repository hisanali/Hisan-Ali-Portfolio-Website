// The review page: one self-contained HTML document with every drawing inlined.
import { esc, signed } from './lib.mjs';
import { ZONES, STEPS, CAMERAS, STAND, WORLD, GATES } from './data.mjs';
import { PLAN } from './a01-plan.mjs';

const inline = svg => svg.replace(/<\?xml[^>]*>/, '');
const viewer = (id, svg, { kind = 'sheet', label, caption, upm = 0, bg = '#f5f3ec', extra = '' }) => `<figure class="viewer" id="${id}" data-kind="${kind}" data-upm="${upm}">
<div class="stage" tabindex="0" role="application" aria-label="${esc(label)}. Drag to move, pinch or scroll to zoom, arrow keys to move, plus and minus to zoom." style="--stage:${bg}">
${inline(svg)}
<div class="hud" aria-hidden="true"><span class="coord"></span><span class="bar"><i></i><b></b></span></div>
<div class="ctrl"><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="fit" aria-label="Fit the whole drawing">Fit</button><button type="button" data-z="full" aria-label="Full screen">⛶</button></div>
${extra}</div>
<figcaption>${caption}</figcaption></figure>`;

export function page({ map, plan, v1, v2, d1, d2, d3, lq, sizes, p1 }) {
  const zoneBtns = ZONES.map(z => `<li><button type="button" class="zone" data-zone="${z.id}" data-box="${z.box.join(',')}"><b>${z.id}</b><span><strong>${esc(z.name)}</strong><em lang="ar" dir="rtl">${z.ar}</em><small>${esc(z.does)}</small></span></button></li>`).join('');
  const stepItems = STEPS.map(s => `<li><button type="button" class="step" data-at="${s.at.join(',')}"><b>${s.n}</b><span><strong>${esc(s.t)}</strong>${esc(s.d)}<small>${esc(s.use)}</small></span></button></li>`).join('');
  const camItems = CAMERAS.map(c => `<li><button type="button" class="step cam" data-at="${c.at.join(',')}"><b>${c.id}</b><span><strong>${esc(c.name)} · ${c.fov}° field of view</strong>${esc(c.note)}</span></button></li>`).join('');
  const mb = n => (n / 1048576).toFixed(2) + ' MB', kb = n => Math.round(n / 1024) + ' KB';
  const gateCount = GATES.length;

  const css = `
:root{ /* layout: one reading column of drawings, each in a pan and zoom stage, with a sticky section bar */
  --bg:#eef1ee; --surface:#ffffff; --ink:#12303a; --muted:#516b74; --line:#d3dad6; --accent:#0f7c82; --gold:#a8771a; --path:#c61f6e; --warn:#a2470f;
  --display:'Readex Pro','IBM Plex Sans Arabic',system-ui,sans-serif; --body:'IBM Plex Sans','Readex Pro',system-ui,-apple-system,'Segoe UI',sans-serif; --mono:'IBM Plex Mono',ui-monospace,Menlo,Consolas,monospace;
  color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0c1d23; --surface:#13282f; --ink:#e7f0ef; --muted:#9bb3b8; --line:#27434c; --accent:#58c7c9; --gold:#e5c476; --path:#ff78b4; --warn:#f0a05c; color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0c1d23; --surface:#13282f; --ink:#e7f0ef; --muted:#9bb3b8; --line:#27434c; --accent:#58c7c9; --gold:#e5c476; --path:#ff78b4; --warn:#f0a05c; color-scheme:dark}
*{box-sizing:border-box} html{scroll-behavior:smooth;scroll-padding-top:64px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 var(--body);-webkit-text-size-adjust:100%}
h1,h2,h3{font-family:var(--display);text-wrap:balance;line-height:1.15;margin:0}
h1{font-size:clamp(1.9rem,4.6vw,3rem);font-weight:600;letter-spacing:-.01em}
h2{font-size:clamp(1.4rem,3vw,1.9rem);font-weight:600}
h3{font-size:1.05rem;font-weight:600;margin-top:1.6rem}
p{margin:.6rem 0;max-width:68ch} a{color:var(--accent)} small{color:var(--muted)}
[lang="ar"]{font-family:var(--display)}
.wrap{max-width:1280px;margin:0 auto;padding:0 clamp(16px,3vw,32px)}
header.top{padding:40px 0 22px}
.kicker{font:500 .8rem var(--mono);color:var(--accent);letter-spacing:.06em;text-transform:uppercase}
.sub{font-family:var(--display);color:var(--gold);font-size:1.25rem;margin:.3rem 0 0}
.lede{font-size:1.08rem;color:var(--muted)}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0;padding:0;list-style:none}
.pills li{font:500 .8rem var(--mono);padding:5px 11px;border:1px solid var(--line);border-radius:99px;background:var(--surface)}
.pills li.on{border-color:var(--gold);color:var(--gold)}
nav.bar{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-block:1px solid var(--line)}
nav.bar .wrap{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
nav.bar a{flex:none;padding:13px 11px;font:500 .86rem var(--body);color:var(--muted);text-decoration:none;border-bottom:2px solid transparent}
nav.bar a:hover,nav.bar a:focus-visible{color:var(--ink);border-color:var(--accent)}
section{padding:44px 0 8px} section>.wrap>p:first-of-type{color:var(--muted)}
.viewer{margin:18px 0 0}
.stage{position:relative;height:min(74vh,820px);min-height:420px;background:var(--stage);border:1px solid var(--line);border-radius:10px;overflow:hidden;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}
.stage:active{cursor:grabbing} .stage:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.stage>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.viewer[data-kind="sheet"] .stage{max-height:min(80vh,860px)}
.stage:fullscreen{height:100vh;border-radius:0}
.hud{position:absolute;left:10px;bottom:10px;display:flex;gap:10px;align-items:flex-end;pointer-events:none;font:500 12px var(--mono);color:#12303a}
.hud span{background:rgba(255,255,255,.9);padding:4px 8px;border-radius:6px;border:1px solid rgba(18,48,58,.25)}
.hud .coord:empty,.hud .bar:not(.on){display:none}
.hud .bar{display:flex;flex-direction:column;gap:3px;align-items:flex-start} .hud .bar i{display:block;height:6px;border:1.5px solid #12303a;border-top:0}
.ctrl{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px}
.ctrl button,.chip,.zone,.step{font:inherit;color:inherit;cursor:pointer}
.ctrl button{width:40px;height:40px;border-radius:8px;border:1px solid rgba(18,48,58,.35);background:rgba(255,255,255,.94);color:#12303a;font:600 16px var(--body)}
.ctrl button[data-z="fit"]{font-size:12px}
.ctrl button:focus-visible,.chip:focus-visible,.zone:focus-visible,.step:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
figcaption{font-size:.86rem;color:var(--muted);padding:8px 2px 0;max-width:90ch}
.tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:16px}
.tools .lab{font:500 .78rem var(--mono);color:var(--muted);margin-right:2px;text-transform:uppercase;letter-spacing:.05em}
.chip{padding:8px 13px;border-radius:99px;border:1px solid var(--line);background:var(--surface);font-size:.88rem;display:inline-flex;gap:7px;align-items:center;min-height:40px}
.chip i{width:12px;height:12px;border-radius:3px;background:var(--c,var(--muted))}
.chip[aria-pressed="true"]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.chip[aria-pressed="false"]{color:var(--muted)} .chip[aria-pressed="false"] i{opacity:.3}
.split{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;align-items:start}
.side{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px;margin-top:18px;max-height:min(74vh,820px);overflow:auto}
.side h3{margin:0 0 8px} .side ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.zone,.step{display:grid;grid-template-columns:34px 1fr;gap:10px;width:100%;text-align:left;padding:9px;border:1px solid transparent;border-radius:8px;background:none;align-items:start}
.zone:hover,.step:hover,.zone.on,.step.on{border-color:var(--line);background:var(--bg)}
.zone b,.step b{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#12303a;color:#fff;font:700 .95rem var(--display)}
.step b{background:#d6247a} .step.cam b{background:#7a4fd0;border-radius:7px;font:700 .75rem var(--mono)}
.zone strong,.step strong{display:block;font-family:var(--display);font-weight:600}
.zone em{font-style:normal;color:var(--gold);display:block;text-align:left} .zone small,.step small{display:block;line-height:1.35;margin-top:2px} .step span{font-size:.9rem;line-height:1.4}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:20px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px}
.card h3{margin-top:0}
.tw{overflow-x:auto;margin-top:12px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
table{border-collapse:collapse;width:100%;font-size:.9rem;font-variant-numeric:tabular-nums}
th,td{padding:9px 12px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)} tr:last-child td{border-bottom:0}
th{font:600 .76rem var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--muted);white-space:nowrap}
td.n{font-family:var(--mono);white-space:nowrap}
.tag{display:inline-block;font:600 .72rem var(--mono);padding:2px 8px;border-radius:99px;border:1px solid currentColor;white-space:nowrap}
.tag.t{color:var(--warn)} .tag.m{color:var(--accent)} .tag.o{color:var(--gold)} .tag.p{color:var(--muted)}
ul.check{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:7px} ul.check li{padding-left:28px;position:relative;font-size:.93rem}
ul.check li::before{content:"";position:absolute;left:2px;top:.28em;width:14px;height:14px;border:1.5px solid var(--muted);border-radius:3px}
.sw{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:12px}
.sw div{border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--surface);font-size:.82rem}
.sw i{display:block;height:54px;background:var(--c)} .sw b{display:block;padding:7px 9px 0;font-family:var(--display);font-weight:600} .sw span{display:block;padding:0 9px 8px;color:var(--muted);line-height:1.35}
.light{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:12px}
.light div{border-radius:8px;padding:12px;color:#fff;min-height:120px;display:flex;flex-direction:column;justify-content:flex-end;font-size:.82rem;line-height:1.35;border:1px solid var(--line)}
.light b{font-family:var(--display);font-size:1rem}
.signs{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.sign{display:flex;align-items:center;gap:12px;background:#12303a;color:#fff;border-radius:6px;padding:8px 14px 8px 8px;font-family:var(--display);font-weight:500}
.sign i{display:grid;place-items:center;min-width:38px;height:38px;padding:0 6px;border-radius:4px;background:#c8962e;color:#1b1305;font:700 .95rem var(--display);font-style:normal}
.sign span[lang="ar"]{color:#e5c476}
.timeline{display:grid;gap:0;margin-top:14px;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--surface)}
.timeline div{display:grid;grid-template-columns:110px 150px 1fr;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line);font-size:.9rem;align-items:baseline}
.timeline div:last-child{border:0} .timeline b{font-family:var(--mono);font-weight:500} .timeline strong{font-family:var(--display);font-weight:600}
.phase{display:grid;grid-template-columns:64px 1fr;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}
.phase>b{font:600 1.5rem var(--mono);color:var(--muted)} .phase.now>b{color:var(--gold)} .phase h3{margin:0 0 2px} .phase p{margin:.2rem 0;font-size:.93rem}
.phase .gate{color:var(--muted);font-size:.86rem} .rule{border-left:4px solid var(--gold);padding:10px 16px;background:var(--surface);border-radius:0 8px 8px 0;margin:16px 0;max-width:80ch}
.dec{counter-reset:d;list-style:none;padding:0;margin:14px 0 0;display:grid;gap:10px}
.dec li{counter-increment:d;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 14px 14px 56px;position:relative;font-size:.93rem}
.dec li::before{content:counter(d);position:absolute;left:14px;top:13px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--gold);color:#1b1305;font:700 .85rem var(--mono)}
.dec strong{font-family:var(--display);display:block} .dec em{font-style:normal;color:var(--muted);display:block;margin-top:3px}
.assist{max-width:420px;width:100%;height:auto;border:1px solid var(--line);border-radius:10px;background:#cfd0cb;display:block}
footer{padding:40px 0 60px;color:var(--muted);font-size:.86rem}
code{font-family:var(--mono);font-size:.88em;background:color-mix(in srgb,var(--ink) 8%,transparent);padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}
/* map detail by zoom level */
svg[data-lod="0"] .t1,svg[data-lod="0"] .l2,svg[data-lod="0"] .l2x,svg[data-lod="0"] .l2c,svg[data-lod="0"] .l3,svg[data-lod="1"] .l2,svg[data-lod="1"] .l3,svg[data-lod="2"] .l3{display:none}
svg[data-lod="0"] .pin-small,svg[data-lod="4"] .zname{display:none}
svg .pin a{cursor:pointer} #a01-link{cursor:pointer}
@keyframes pulse{50%{stroke-opacity:.35}} #a01-link>rect{animation:pulse 2.2s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto} #a01-link>rect{animation:none}}
@media (max-width:900px){table:has(th:nth-child(3)){min-width:620px}.viewer[data-kind="sheet"] .ctrl{flex-direction:row}.viewer[data-kind="sheet"] .ctrl button{width:34px;height:34px}.viewer[data-kind="sheet"] .hud{display:none}.tools{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:calc(-1*clamp(16px,3vw,32px));padding-inline:clamp(16px,3vw,32px)}.tools>*{flex:none}.split{grid-template-columns:1fr}.side{max-height:none}.side ul.zones{grid-auto-flow:column;grid-auto-columns:min(78vw,300px);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.side ul.zones li{scroll-snap-align:start}
 .stage{height:64vh;min-height:360px}.timeline div{grid-template-columns:86px 1fr}.timeline div span{grid-column:1/-1}.phase{grid-template-columns:44px 1fr}.phase>b{font-size:1.15rem}}
`;

  const js = `
const fmt=n=>(n<0?'\\u2212':'+')+Math.abs(n).toFixed(1);
class Viewer{
  constructor(fig){this.fig=fig;this.stage=fig.querySelector('.stage');this.svg=this.stage.querySelector('svg');this.kind=fig.dataset.kind;this.upm=+fig.dataset.upm||0;
    const b=this.svg.getAttribute('viewBox').split(/\\s+/).map(Number);this.base={x:b[0],y:b[1],w:b[2],h:b[3]};this.svg.setAttribute('preserveAspectRatio','xMidYMid meet');
    this.pins=[...this.svg.querySelectorAll('.pin')].map(el=>({el,x:+el.dataset.x,z:+el.dataset.z,small:el.classList.contains('pin-small')}));
    if(this.kind==='sheet'){this.stage.style.aspectRatio=this.base.w+' / '+this.base.h;this.stage.style.height='auto';this.stage.style.minHeight='0'}this.coord=fig.querySelector('.coord');this.bar=fig.querySelector('.bar');this.ptr=new Map();this.moved=0;this.v={cx:0,cy:0,k:1};
    new ResizeObserver(()=>{const first=!this.ready;this.size();if(first){this.ready=true;this.home()}else this.draw()}).observe(this.stage);this.bind()}
  size(){const r=this.stage.getBoundingClientRect();this.cw=r.width;this.ch=r.height;this.fitK=Math.min(this.cw/this.base.w,this.ch/this.base.h)}
  home(){const h=this.fig.dataset.home,m=this.fig.dataset.homeMobile;const box=(this.cw<700&&m?m:h);if(box)this.toBox(box.split(',').map(Number),false);else this.fit(false)}
  fit(anim=true){this.go({cx:this.base.x+this.base.w/2,cy:this.base.y+this.base.h/2,k:this.fitK},anim)}
  toBox(b,anim=true,pad=1.12){const w=(b[2]-b[0])*pad,h=(b[3]-b[1])*pad;this.go({cx:(b[0]+b[2])/2,cy:(b[1]+b[3])/2,k:Math.min(this.cw/w,this.ch/h)},anim)}
  clamp(v){const k=Math.max(this.fitK*.85,Math.min(v.k,this.fitK*(this.kind==='map'?90:14)));return{k,cx:Math.max(this.base.x,Math.min(this.base.x+this.base.w,v.cx)),cy:Math.max(this.base.y,Math.min(this.base.y+this.base.h,v.cy))}}
  go(t,anim){t=this.clamp(t);cancelAnimationFrame(this.raf);if(!anim||matchMedia('(prefers-reduced-motion:reduce)').matches){this.v=t;return this.draw()}
    const a={...this.v},t0=performance.now(),d=520,step=n=>{let u=Math.min(1,(n-t0)/d);u=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;const lk=Math.exp(Math.log(a.k)+(Math.log(t.k)-Math.log(a.k))*u);this.v={cx:a.cx+(t.cx-a.cx)*u,cy:a.cy+(t.cy-a.cy)*u,k:lk};this.draw();if(u<1)this.raf=requestAnimationFrame(step)};this.raf=requestAnimationFrame(step)}
  zoomAt(px,py,f){const w=this.toWorld(px,py),k=this.clamp({...this.v,k:this.v.k*f}).k;this.v=this.clamp({k,cx:w.x-(px-this.cw/2)/k,cy:w.y-(py-this.ch/2)/k});this.draw()}
  toWorld(px,py){return{x:this.v.cx+(px-this.cw/2)/this.v.k,y:this.v.cy+(py-this.ch/2)/this.v.k}}
  draw(){if(this.q)return;this.q=requestAnimationFrame(()=>{this.q=0;const{cx,cy,k}=this.v,w=this.cw/k,h=this.ch/k;this.svg.setAttribute('viewBox',(cx-w/2)+' '+(cy-h/2)+' '+w+' '+h);
    if(this.kind==='map'){this.svg.dataset.lod=k<.1?0:k<.33?1:k<1.05?2:k<1.25?3:4;const ps=Math.max(.6,Math.min(1,k/.16))/k;for(const p of this.pins)p.el.setAttribute('transform','translate('+p.x+' '+p.z+') scale('+(p.small?ps*.86:ps)+')')}
    if(this.upm){const kk=k*this.upm;let L=1;for(const c of [1,2,5,10,20,50,100,200,500,1000,2000])if(c*kk<=130)L=c;this.bar.classList.add('on');this.bar.firstElementChild.style.width=(L*kk)+'px';this.bar.lastElementChild.textContent=L>=1000?(L/1000)+' km':L+' m'}
    this.readout()})}
  readout(px=this.lx??this.cw/2,py=this.ly??this.ch/2){if(!this.coord)return;const w=this.toWorld(px,py);
    if(this.kind==='map')this.coord.textContent='X '+fmt(w.x)+'  Z '+fmt(w.y);
    else if(this.kind==='plan'){const X=(${PLAN.x0})+(w.x-${PLAN.ox})/${PLAN.s},Z=(${PLAN.z0})+(w.y-${PLAN.oy})/${PLAN.s};this.coord.textContent=(X>=(${PLAN.x0})&&X<=(${PLAN.x1})&&Z>=(${PLAN.z0})&&Z<=(${PLAN.z1}))?'X '+fmt(X)+'  Z '+fmt(Z):''}}
  bind(){const s=this.stage,pos=e=>{const r=s.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    s.addEventListener('pointerdown',e=>{if(e.target.closest('.ctrl'))return;const[x,y]=pos(e);this.ptr.set(e.pointerId,{x,y});this.moved=0;cancelAnimationFrame(this.raf)});
    s.addEventListener('pointermove',e=>{const[x,y]=pos(e);this.lx=x;this.ly=y;const p=this.ptr.get(e.pointerId);if(!p){this.readout(x,y);return}
      if(this.ptr.size===1){const dx=x-p.x,dy=y-p.y;this.moved+=Math.abs(dx)+Math.abs(dy);if(this.moved>5){if(!s.hasPointerCapture(e.pointerId))s.setPointerCapture(e.pointerId);this.v=this.clamp({k:this.v.k,cx:this.v.cx-dx/this.v.k,cy:this.v.cy-dy/this.v.k});this.draw()}p.x=x;p.y=y}
      else if(this.ptr.size===2){const o=[...this.ptr.entries()].find(q=>q[0]!==e.pointerId)[1],d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(x-o.x,y-o.y),mx=(x+o.x)/2,my=(y+o.y)/2,m0x=(p.x+o.x)/2,m0y=(p.y+o.y)/2;this.moved+=9;
        this.v=this.clamp({k:this.v.k,cx:this.v.cx-(mx-m0x)/this.v.k,cy:this.v.cy-(my-m0y)/this.v.k});if(d0>0)this.zoomAt(mx,my,d1/d0);p.x=x;p.y=y}});
    const up=e=>{this.ptr.delete(e.pointerId)};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);s.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){this.lx=this.ly=undefined;this.readout()}});
    s.addEventListener('click',e=>{if(this.moved>5){e.preventDefault();e.stopPropagation()}},true);
    s.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=pos(e);this.zoomAt(x,y,Math.exp(-e.deltaY*(e.ctrlKey ? 0.01 : 0.0016)))},{passive:false});
    s.addEventListener('dblclick',e=>{if(e.target.closest('.ctrl'))return;const[x,y]=pos(e);const w=this.toWorld(x,y);this.go({cx:w.x,cy:w.y,k:this.v.k*2},true)});
    s.addEventListener('keydown',e=>{const st=60/this.v.k,m={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(m){e.preventDefault();this.v=this.clamp({k:this.v.k,cx:this.v.cx+m[0],cy:this.v.cy+m[1]});this.draw()}else if(e.key==='+'||e.key==='='){e.preventDefault();this.zoomAt(this.cw/2,this.ch/2,1.4)}else if(e.key==='-'){e.preventDefault();this.zoomAt(this.cw/2,this.ch/2,1/1.4)}else if(e.key==='0'){e.preventDefault();this.fit()}});
    this.fig.querySelectorAll('.ctrl button').forEach(b=>b.addEventListener('click',()=>{const z=b.dataset.z;if(z==='in')this.zoomAt(this.cw/2,this.ch/2,1.6);else if(z==='out')this.zoomAt(this.cw/2,this.ch/2,1/1.6);else if(z==='fit')this.fit();else if(z==='full'){try{(document.fullscreenElement?document.exitFullscreen():s.requestFullscreen()).catch(()=>{})}catch(_){}}}))}
}
const V={};document.querySelectorAll('.viewer').forEach(f=>V[f.id]=new Viewer(f));
const map=V['v-map'],plan=V['v-plan'],msvg=map.svg;
// layers
const L=id=>msvg.querySelector('#layer-'+id);
const base=['airfield','landside','buildings','stands'],themes=['scenery','connections','paths','future','grid','labels','pins'];
const veil=document.createElementNS('http://www.w3.org/2000/svg','rect');for(const[k,v]of Object.entries({x:${WORLD.x0},y:${WORLD.z0},width:${WORLD.x1 - WORLD.x0},height:${WORLD.z1 - WORLD.z0},fill:'#f5f3ec',opacity:.62}))veil.setAttribute(k,v);veil.style.display='none';L('stands').after(veil);
const state={scenery:true,connections:true,paths:true,future:true,grid:true,labels:true,pins:true};let solo='';
function apply(){const show=(id,on)=>{const g=L(id);if(g)g.style.display=on?'':'none'};
  if(!solo){veil.style.display='none';base.forEach(b=>show(b,true));themes.forEach(t=>show(t,state[t]));show('a01',true);show('cartouche',true)}
  else{const nat=solo==='scenery';veil.style.display=nat?'none':'';base.forEach(b=>show(b,!nat));themes.forEach(t=>show(t,t===solo||(t==='pins'&&!nat)));show('a01',solo==='paths');show('cartouche',false)}
  document.querySelectorAll('[data-layer]').forEach(b=>{b.setAttribute('aria-pressed',solo?String(b.dataset.layer===solo):String(state[b.dataset.layer]));b.disabled=!!solo&&b.dataset.layer!==solo});
  document.querySelectorAll('[data-solo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.solo===solo)))}
document.querySelectorAll('[data-layer]').forEach(b=>b.addEventListener('click',()=>{state[b.dataset.layer]=!state[b.dataset.layer];apply()}));
document.querySelectorAll('[data-solo]').forEach(b=>b.addEventListener('click',()=>{solo=b.dataset.solo;apply()}));apply();
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>map.toBox(b.dataset.goto.split(',').map(Number))));
// zones
const zbtn=[...document.querySelectorAll('.zone')];
function zone(id,scroll){const b=zbtn.find(z=>z.dataset.zone===id);if(!b)return;zbtn.forEach(z=>z.classList.toggle('on',z===b));map.toBox(b.dataset.box.split(',').map(Number));if(scroll)b.scrollIntoView({block:'nearest',inline:'center'})}
zbtn.forEach(b=>b.addEventListener('click',()=>zone(b.dataset.zone)));
msvg.querySelectorAll('.pin-zone a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();zone(a.getAttribute('href').slice(6),true)}));
function openA01(e){if(e)e.preventDefault();document.getElementById('gate-a01').scrollIntoView();try{history.replaceState(null,'','#gate-a01')}catch(_){location.hash='gate-a01'}}
msvg.querySelector('#a01-link').addEventListener('click',openA01);document.querySelectorAll('[data-open-a01]').forEach(b=>b.addEventListener('click',openA01));
// plan: steps, cameras, layers
const P=(X,Z)=>[${PLAN.ox}+(X-(${PLAN.x0}))*${PLAN.s},${PLAN.oy}+(Z-(${PLAN.z0}))*${PLAN.s}];
document.querySelectorAll('.step').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.step').forEach(s=>s.classList.toggle('on',s===b));const[x,z]=b.dataset.at.split(',').map(Number),c=P(x,z),r=b.classList.contains('cam')?260:170;plan.toBox([c[0]-r,c[1]-r,c[0]+r,c[1]+r],true,1);if(innerWidth<900)plan.fig.scrollIntoView({block:'nearest'})}));
document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.dataset.plan.split(' ').forEach(id=>{const g=plan.svg.querySelector('#'+id);if(g)g.style.display=on?'':'none'})}));
document.querySelectorAll('[data-pgoto]').forEach(b=>b.addEventListener('click',()=>{const q=b.dataset.pgoto.split(',').map(Number),a=P(q[0],q[1]),c=P(q[2],q[3]);plan.toBox([a[0],a[1],c[0],c[1]])}));
`;

  const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&family=Readex+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">`;
  const d = STAND.detail;
  const assist = `<svg class="assist" viewBox="0 0 420 300" role="img" aria-label="Parking assist overlay for camera C4"><rect width="420" height="300" fill="#cfd0cb"/><path d="${Array.from({ length: 9 }, (_, i) => `M${i * 50 + 10} 0V300`).join('')}${Array.from({ length: 6 }, (_, i) => `M0 ${i * 50 + 25}H420`).join('')}" stroke="#b7b7ae" stroke-width="1"/>
<rect x="60" y="120" width="300" height="52" fill="#fff" fill-opacity=".15" stroke="#f7f6f0" stroke-width="3"/><path d="M60 140V120H80M360 140V120H340M60 152V172H80M360 152V172H340" stroke="#f2c230" stroke-width="5" fill="none"/>
<path d="M352 104V188" stroke="#f2c230" stroke-width="4"/><path d="M376 84V208" stroke="#d8402f" stroke-width="5"/><text x="382" y="80" font-size="11" fill="#8f1f14" font-family="var(--mono)">wing line</text>
<g transform="rotate(-2.2 250 146)"><rect x="92" y="131" width="56" height="30" rx="3" fill="#e8e9e5" stroke="#59636a"/><rect x="164" y="131" width="56" height="30" rx="3" fill="#e8e9e5" stroke="#59636a"/><rect x="236" y="131" width="56" height="30" rx="3" fill="#e8e9e5" stroke="#59636a"/><rect x="304" y="131" width="60" height="30" rx="5" fill="#f6f6f2" stroke="#59636a"/><rect x="352" y="131" width="12" height="30" rx="4" fill="#f2c230"/><rect x="318" y="135" width="26" height="22" rx="3" fill="#0f7c82"/></g>
<path d="M30 146H390" stroke="#d6247a" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M352 50v22m-6 -8l6 8l6 -8" stroke="#12303a" stroke-width="2" fill="none"/>
<rect x="12" y="12" width="210" height="62" rx="8" fill="#12303a" opacity=".92"/><text x="24" y="34" font-size="12" fill="#e5c476" font-family="var(--mono)">STOP LINE  +0.42 m</text><text x="24" y="50" font-size="12" fill="#fff" font-family="var(--mono)">SIDE  0.08 m   ANGLE  2.2°</text><text x="24" y="66" font-size="12" fill="#7fe0a0" font-family="var(--mono)">INSIDE THE BOX</text>
<text x="210" y="286" font-size="11" text-anchor="middle" fill="#12303a" font-family="var(--mono)">C4 parking overhead · wireframe, not final art</text></svg>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ground Control Phase 00 master plan</title>
<meta name="claude:search" content="Planning package for Ground Control, a browser game set at the fictional Al Noor International Airport on an Arabian coast. It holds a zoomable aerial master map with zones A to N, named gates and switchable layers, an enlarged plan and human-scale views of Gate A01, design sheets for an airliner, ground vehicles and uniforms, a first mission walkthrough, loading budgets and a staged roadmap. Drag and pinch to explore the drawings.">
<meta name="robots" content="noindex,nofollow">
${fonts}
<style>${css}</style>
</head>
<body>
<header class="top"><div class="wrap">
<div class="kicker">Ground Control · Phase 00 · master plan</div>
<h1>Al Noor International Airport</h1>
<p class="sub" lang="ar" dir="rtl" style="text-align:left">مطار النور الدولي</p>
<p class="lede">The plan for a browser game about working an airport apron on an Arabian coast, drawn before any game code is written. Everything here is fictional: the airport, Noor Airways, the Aster 360 and the working rules. The drawings are scale-true vector illustrations. The finished game aims for a photorealistic look, and that look is a target for later phases.</p>
<ul class="pills"><li class="on">Approved 24 December 2026</li><li>Phase 03 art pass 1 built on Mission 01</li><li>Private, not merged, not published</li><li>No Magnific used</li><li>${ZONES.length} zones · ${gateCount} gates and stands</li></ul>
</div></header>

<nav class="bar" aria-label="Sections"><div class="wrap">
<a href="#master-map">Master map</a><a href="#gate-a01">Gate A01</a><a href="#views">Views</a><a href="#mission">Mission 01</a><a href="#sheets">Design sheets</a><a href="#standards">Standards</a><a href="#checks">Checks</a><a href="#loading">Loading</a><a href="#roadmap">Roadmap</a><a href="#decisions">Open decisions</a><a href="#package">Package</a>
</div></nav>

<main>
<section id="master-map"><div class="wrap">
<h2>Master map</h2>
<p>An aerial plan of the whole site in game coordinates. One unit is one metre, +X is east, +Z is south, and the origin is the datum marker in the forecourt plaza. North is up. Zoom in for gate numbers, taxiway names and the 100 m grid. The gold frame is Gate A01: select it to open the enlarged drawing.</p>
<div class="tools" role="group" aria-label="Map views"><span class="lab">Go to</span>
<button type="button" class="chip" data-goto="${WORLD.x0},${WORLD.z0},${WORLD.x1},${WORLD.z1}">Whole site</button><button type="button" class="chip" data-goto="-1000,-900,1000,460">Terminal area</button><button type="button" class="chip" data-goto="${d.x[0] - 30},${d.z[0] - 20},${d.x[1] + 30},${d.z[1] + 10}">Gate A01 on the map</button><button type="button" class="chip" data-open-a01>Open the A01 drawing</button></div>
<div class="tools" role="group" aria-label="Layers"><span class="lab">Layers</span>
<button type="button" class="chip" data-layer="connections" style="--c:#2d7fd3"><i></i>Connections</button><button type="button" class="chip" data-layer="paths" style="--c:#d6247a"><i></i>Player paths</button><button type="button" class="chip" data-layer="scenery" style="--c:#3f7a45"><i></i>Scenery</button><button type="button" class="chip" data-layer="future" style="--c:#7a4fd0"><i></i>Future expansion</button><button type="button" class="chip" data-layer="labels" style="--c:#12303a"><i></i>Names</button><button type="button" class="chip" data-layer="grid" style="--c:#9aa7ab"><i></i>Grid</button><button type="button" class="chip" data-layer="pins" style="--c:#12303a"><i></i>Zone markers</button></div>
<div class="tools" role="group" aria-label="Show one layer alone"><span class="lab">Show alone</span>
<button type="button" class="chip" data-solo="">Everything</button><button type="button" class="chip" data-solo="connections">Connections</button><button type="button" class="chip" data-solo="paths">Player paths</button><button type="button" class="chip" data-solo="scenery">Scenery</button><button type="button" class="chip" data-solo="future">Future expansion</button></div>
<div class="split">
${viewer('v-map', map, { kind: 'map', upm: 1, bg: '#2f8ea3', label: 'Master map of Al Noor International Airport', caption: 'Sheet GC-00-MAP. Scale bar and coordinates follow the view. The legend, title, north arrow and a printed scale bar are drawn on the map itself, in the sea at the top.' }).replace('<figure class="viewer"', `<figure class="viewer" data-home="${WORLD.x0},${WORLD.z0},${WORLD.x1},${WORLD.z1}" data-home-mobile="-720,-1260,720,520"`)}
<aside class="side" aria-label="Zones"><h3>Zones A to N</h3><ul class="zones">${zoneBtns}</ul></aside>
</div>
<h3>What each separate layer shows</h3>
<div class="tw"><table><thead><tr><th>Layer</th><th>Contents</th></tr></thead><tbody>
<tr><td><strong>Connections</strong></td><td>Public roads in orange, airside service roads in blue, aircraft taxi routes in yellow, pedestrian links in green, bus routes in purple, and the four security gates SG1 to SG4.</td></tr>
<tr><td><strong>Player paths</strong></td><td>P01 is the Mission 01 route at Gate A01, drawn solid. P02 to P09 are routes planned for later phases, drawn dashed, each tagged with its phase in the roadmap.</td></tr>
<tr><td><strong>Scenery</strong></td><td>Shown alone, the airport is removed: the Gulf of Dhiya, Mina Al Fanar harbour and lighthouse, Khor Al Noor mangroves, Wadi Al Lulu and its date farms, the solar park, Madinat Al Noor, the dunes and the Jibal Al Sahab range.</td></tr>
<tr><td><strong>Future expansion</strong></td><td>FX1 to FX9, hatched in violet: concourse, apron, cargo and hangar growth, a metro line and station, a runway extension, a business district, parking and an executive terminal. None of it is built in the first release.</td></tr>
</tbody></table></div>
</div></section>

<section id="gate-a01"><div class="wrap">
<h2>Gate A01, enlarged</h2>
<p>The Phase 01 play space at ten drawing units per metre, generated from the same coordinate file as the master map. Level 0 shows the apron, the stand, the service road and the ground floor of the terminal. The strip below it is the glass lounge on Level 1, lined up in X with the plan above.</p>
<div class="tools" role="group" aria-label="Plan views"><span class="lab">Go to</span>
<button type="button" class="chip" data-pgoto="112,-404,170,-340">Aircraft and equipment</button><button type="button" class="chip" data-pgoto="54,-360,118,-306">Crew room and dock</button><button type="button" class="chip" data-pgoto="108,-404,136,-370">Cart box</button>
<span class="lab" style="margin-left:8px">Layers</span>
<button type="button" class="chip" data-plan="layer-mission" aria-pressed="true" style="--c:#d6247a"><i></i>Mission path</button><button type="button" class="chip" data-plan="layer-cameras" aria-pressed="true" style="--c:#7a4fd0"><i></i>Cameras</button><button type="button" class="chip" data-plan="lighting" aria-pressed="true" style="--c:#e9c84a"><i></i>Light pools</button><button type="button" class="chip" data-plan="wear" aria-pressed="true" style="--c:#6f716c"><i></i>Wear</button><button type="button" class="chip" data-plan="lettering" aria-pressed="true" style="--c:#12303a"><i></i>Notes</button></div>
<div class="split">
${viewer('v-plan', plan, { kind: 'plan', upm: PLAN.s, label: 'Gate A01 enlarged plan', caption: 'Sheet GC-00-A01. Shown: facade line and ground floor, furnished lounge, boarding bridge, Aster 360, tractor T-07 with three carts, belt loader, catering truck, crew, light pools, 5 m concrete joints with 25 m expansion joints, wear and painted markings.' }).replace('<figure class="viewer"', `<figure class="viewer" data-home="${PLAN.ox - 40},${PLAN.oy - 40},${PLAN.ox + (PLAN.x1 - PLAN.x0) * PLAN.s + 40},${PLAN.oy + (PLAN.z1 - PLAN.z0) * PLAN.s + 30}"`)}
<aside class="side" id="mission" aria-label="Mission 01"><h3>Mission 01: first baggage run</h3><p style="margin:0 0 8px;font-size:.88rem;color:var(--muted)">Select a step to move the plan to it.</p><ul>${stepItems}</ul><h3 style="margin-top:16px">Camera views</h3><ul>${camItems}</ul></aside>
</div>
<div class="grid2" style="margin-top:20px">
<div class="card"><h3>How Mission 01 is judged</h3><p>These rules are invented for play. They are not real airport procedure and the game will say so.</p>
<div class="tw"><table><thead><tr><th>Measure</th><th>Design value</th></tr></thead><tbody>
<tr><td>Stop line</td><td class="n">within 0.30 m</td></tr><tr><td>Side offset in the box</td><td class="n">within 0.25 m</td></tr><tr><td>Heading</td><td class="n">within 4°</td></tr><tr><td>Road limit</td><td class="n">25 km/h</td></tr><tr><td>Lane and stand limit</td><td class="n">5 km/h</td></tr><tr><td>Red wing line</td><td>crossing it ends the attempt</td></tr><tr><td>Restraint line</td><td>each touch costs points</td></tr><tr><td>Par time</td><td class="n">4 min 30 s</td></tr>
</tbody></table></div></div>
<div class="card"><h3>Parking assist</h3><p>Camera C4 opens when the tractor is within 20 m of the cart box. It shows distance to the stop line, side offset and angle. It can be switched off for a harder run.</p>${assist}</div>
</div>
<h3>Interactions</h3>
<div class="tw"><table><thead><tr><th>Where</th><th>Prompt</th><th>Keyboard</th><th>Touch</th><th>What the player sees and hears</th></tr></thead><tbody>
<tr><td>Crew room</td><td>Take radio, put on vest</td><td class="n">E</td><td>Use button</td><td>Vest and ear defenders appear on the body. Room sound softens.</td></tr>
<tr><td>Crew door</td><td>Open</td><td class="n">E</td><td>Use button</td><td>Hand reaches the bar, door swings, apron sound and light come in.</td></tr>
<tr><td>Tractor T-07</td><td>Four check points, then unplug</td><td class="n">E at each</td><td>Tap each marker</td><td>Each point ticks on the tablet. Charger cable returns to its post.</td></tr>
<tr><td>Seat</td><td>Sit, release brake</td><td class="n">E, then B</td><td>Use, brake button</td><td>Camera eases to the chase view. Beacon starts.</td></tr>
<tr><td>Driving</td><td>Steer, drive, brake, horn</td><td class="n">W A S D, Space, H</td><td>Left thumb steers, right pedals</td><td>Speed and limit on the dial. Tyre and motor sound follow load.</td></tr>
<tr><td>Baggage dock</td><td>Reverse to couple, drop pin</td><td class="n">S, then E</td><td>Reverse pedal, Use</td><td>Guide lines on the ground, a clunk, the pin light turns green.</td></tr>
<tr><td>Cart box</td><td>Stop, set brake, uncouple</td><td class="n">Space, B, E</td><td>Brake, Use</td><td>Assist panel reads the result. Loader crew wave and start the belt.</td></tr>
<tr><td>Anywhere</td><td>Change camera, open tablet</td><td class="n">C, Tab</td><td>Camera and tablet buttons</td><td>C1 to C5 as listed. The tablet holds the task list and map.</td></tr>
</tbody></table></div>
</div></section>

<section id="views"><div class="wrap">
<h2>Human-scale views</h2>
<p>Two elevations taken straight from the plan. Heights are in metres above the apron. People are 1.6 to 1.8 m tall, which makes the scale of the aircraft, the bridge and the 25 m masts easy to judge.</p>
${viewer('v-east', v1, { upm: 12, label: 'View east across Stand A01', caption: 'Sheet GC-00-V1. Looking east from the equipment lane. The terminal is cut through at the lounge. The catering truck and belt loader point away from the viewer, so they are seen from behind.' })}
${viewer('v-south', v2, { upm: 14, label: 'Facade view south', caption: 'Sheet GC-00-V2. Looking south from Taxilane T at the terminal facade and the furnished glass lounge, with the aircraft seen tail first and the mountains behind the roof.' })}
</div></section>

<section id="sheets"><div class="wrap">
<h2>Design sheets</h2>
<p>Each sheet fixes shape, size, colour and the points the player uses. Triangle and texture figures are targets for Phase 01.</p>
${viewer('v-d1', d1, { label: 'Aster 360 design sheet', caption: 'Sheet GC-00-D1. Noor Airways Aster 360: side, plan and front views, doors, holds, service points and livery colours.' })}
${viewer('v-d2', d2, { label: 'Ground vehicle design sheet', caption: 'Sheet GC-00-D2. Baggage tractor with three carts, belt loader and catering truck, with handling values.' })}
${viewer('v-d3', d3, { label: 'Uniform design sheet', caption: 'Sheet GC-00-D3. Nine roles from ramp agent to gate agent.' })}
</div></section>

<section id="standards"><div class="wrap">
<h2>Materials, lighting and wayfinding standards</h2>
<p>Art targets for the photorealistic pass. They set what Phase 03 has to reach at Gate A01 before any other part of the airport is built.</p>
<h3>Materials</h3>
<div class="sw">
<div><i style="--c:#d2d2cb"></i><b>Apron concrete</b><span>Broom finish, 5 m slabs, dark sealant joints, tyre polish on the centreline.</span></div>
<div><i style="--c:#646a71"></i><b>Road asphalt</b><span>Fine aggregate, patched repairs, worn white paint with glass bead sparkle.</span></div>
<div><i style="--c:#f2c230"></i><b>Marking paint</b><span>Yellow, red and white. Layered repaints, chipped edges, rubber scuffs.</span></div>
<div><i style="--c:#fcfcfa"></i><b>Aircraft skin</b><span>Gloss paint over panel lines and rivet rows, soot behind the outlets.</span></div>
<div><i style="--c:#7fb9cc"></i><b>Lounge glass</b><span>Low-iron with a faint green edge, soft reflections, gold patterned frit above 12 m.</span></div>
<div><i style="--c:#dccba6"></i><b>Base stone</b><span>Honed sand limestone in long courses, darker at the foot from wash-down.</span></div>
<div><i style="--c:#f7f6f1"></i><b>Roof and steel</b><span>White coated metal, satin, with a brushed gold edge trim.</span></div>
<div><i style="--c:#0f7c82"></i><b>Equipment paint</b><span>White and teal, chipped at corners, grease at hitches, dust on flat tops.</span></div>
<div><i style="--c:#ff7a1a"></i><b>Hi-vis cloth</b><span>Woven polyester with retroreflective tape that flares under floodlight.</span></div>
<div><i style="--c:#2f6f79"></i><b>Lounge seating</b><span>Teal and ochre wool blend on brushed steel beams, terrazzo floor.</span></div>
</div>
<div class="tw"><table><thead><tr><th>Rule</th><th>Target</th></tr></thead><tbody>
<tr><td>Workflow</td><td>Metal and roughness PBR. Base colour, normal and a packed occlusion, roughness, metal map.</td></tr>
<tr><td>Texel density</td><td class="n">512 px/m within 5 m of the player · 256 px/m on the stand · 64 px/m beyond 60 m</td></tr>
<tr><td>Ground</td><td>Tiling base plus a 2K stand-wide wear mask for stains, rubber and patching, so no slab repeats visibly.</td></tr>
<tr><td>Compression</td><td>KTX2 with Basis Universal. UASTC for normals, ETC1S for colour where it holds up.</td></tr>
<tr><td>Wear</td><td>Every surface carries at least one sign of use that matches how it is used.</td></tr>
<tr><td>Sources</td><td>Own photographs, CC0 libraries or hand authoring. No Magnific at any step. Every asset is logged with source and licence.</td></tr>
</tbody></table></div>
<h3>Lighting</h3>
<div class="light">
<div style="background:linear-gradient(#8fb4c8,#f1c9a0)"><b>Dawn, 05:40</b>Sun 4° over the sea. 2,800 K key, cool fill. Floodlights still on.</div>
<div style="background:linear-gradient(#3f8fd0,#bfe0ee);color:#0c2430"><b>Midday, 12:30</b>Sun 78°. 5,800 K, hard short shadows, heat shimmer over the concrete.</div>
<div style="background:linear-gradient(#3f6f93,#f5c58a)"><b>Golden hour, 17:20</b>Sun 9° from the west. 3,600 K, long shadows across the stand. The hero look for A01.</div>
<div style="background:linear-gradient(#0c1d2b,#27405a)"><b>Night, 21:00</b>Floodlights 4,000 K from 25 m masts. Lounge glows at 3,000 K. Beacons and wands read clearly.</div>
</div>
<div class="tw"><table><thead><tr><th>Rule</th><th>Target</th></tr></thead><tbody>
<tr><td>Method</td><td>One sun with cascaded shadows, image-based sky light, baked light volumes for fixed lamps, as Lantern Quarter does for its 450 lamps.</td></tr>
<tr><td>Apron at night</td><td>Even pools from two masts per stand with no black gaps between equipment. Stand centre about twice as bright as the lane.</td></tr>
<tr><td>Lounge</td><td>Warm pendants and daylight through the glass. People inside stay readable from the apron at every time of day.</td></tr>
<tr><td>Vehicle and safety lights</td><td>Amber beacons, red and green wingtip lights, marshalling wands and tape reflections stay visible in full sun.</td></tr>
<tr><td>Exposure and grade</td><td>Filmic tone map, auto exposure limited to 2 stops, mild warm grade. No crushed blacks on the apron.</td></tr>
</tbody></table></div>
<h3>Wayfinding in English and Arabic</h3>
<p>Every sign carries both languages at equal weight. English reads from the left, Arabic from the right, with the symbol or gate code on the leading edge. Dark teal panels, white English, gold Arabic, one typeface family that covers both scripts.</p>
<div class="signs">
<div class="sign"><i>A01</i><span>Gate</span><span lang="ar" dir="rtl">بوابة</span></div>
<div class="sign"><i>↑</i><span>Departures</span><span lang="ar" dir="rtl">المغادرة</span></div>
<div class="sign"><i>↓</i><span>Arrivals</span><span lang="ar" dir="rtl">الوصول</span></div>
<div class="sign"><i>→</i><span>Prayer rooms</span><span lang="ar" dir="rtl">مصلى</span></div>
<div class="sign"><i>B</i><span>North Concourse</span><span lang="ar" dir="rtl">الردهة الشمالية</span></div>
<div class="sign" style="background:#8f1f14"><i style="background:#fff">!</i><span>Staff only</span><span lang="ar" dir="rtl" style="color:#fff">للموظفين فقط</span></div>
</div>
<p><small>The Arabic on this page and on the drawings is a working draft and needs a review by a native speaker before it is used in the game.</small></p>
</div></section>

<section id="checks"><div class="wrap">
<h2>Animation and physics checks</h2>
<p>Pass or fail tests for Phase 02 and Phase 03. Each one is run at Gate A01 on desktop and on a phone.</p>
<div class="grid2">
<div class="card"><h3>Animation</h3><ul class="check">
<li>Feet stay planted: no sliding at walk, run, turn or stop.</li><li>Hands meet the door bar, the hitch pin, the charger plug and the wheel.</li><li>Getting on and off the tractor has no pop or clip through the frame.</li><li>The driver leans into turns and braces under braking.</li><li>Each cart follows on its own drawbar with visible hitch play.</li><li>Curtains sway and bags settle when the train stops.</li><li>Bridge, belt, scissor lift and aircraft doors move at believable speeds.</li><li>Marshaller signals match what the vehicle or aircraft is doing.</li><li>Lounge passengers sit, stand, queue and walk without crossing through each other.</li><li>All motion holds at 30 frames per second without visible stepping.</li>
</ul></div>
<div class="card"><h3>Physics</h3><ul class="check">
<li>Tractor reaches 25 km/h in about 6 s empty and 9 s with three full carts.</li><li>Braking distance grows with load, 4.5 m from 25 km/h when full.</li><li>Turning circle matches the sheet, 6.5 m at the outer wheel.</li><li>Each cart cuts about 0.25 m inside the one ahead in a full-lock turn.</li><li>Reversing a single coupled cart is possible. Reversing three folds the train, as intended.</li><li>No jitter when parked, on joints or on the road camber.</li><li>Collisions stop the vehicle cleanly. Nothing is launched or tunnelled through.</li><li>The stop line, side offset and angle readings agree with the plan to 0.02 m.</li><li>Results are the same at 30, 60 and 120 frames per second (fixed physics step).</li><li>A full train costs under 1 ms of physics per frame on the phone target.</li>
</ul></div>
</div>
</div></section>

<section id="loading"><div class="wrap">
<h2>Loading and performance plan</h2>
<p>The aim is the easy start Lantern Quarter has, with far heavier content behind it. Figures marked <span class="tag t">Target</span> are goals for Phase 01 onward: nothing of the game exists yet, so none of them has been measured. Figures marked <span class="tag m">Measured</span> were taken in this session.</p>
<h3>What Lantern Quarter does at startup <span class="tag m">Measured</span></h3>
<p>Read from <code>lantern-quarter/</code> on main without changing it, then loaded from a local server in a headless browser.</p>
<div class="tw"><table><thead><tr><th>Item</th><th>Finding</th></tr></thead><tbody>
<tr><td>Requests before the title screen</td><td class="n">${lq.count}</td></tr>
<tr><td>Bytes on disk</td><td class="n">${mb(lq.raw)}: scripts ${mb(lq.grp['.js'].raw)}, models ${mb(lq.grp['.glb'].raw)}</td></tr>
<tr><td>Compressed size, computed</td><td class="n">${mb(lq.br)} Brotli · ${mb(lq.gz)} gzip</td></tr>
<tr><td>Split between critical and later</td><td>None. All ${lq.grp['.glb'].n} models and all ${lq.grp['.js'].n} scripts load before the title appears.</td></tr>
<tr><td>Time to title in the test</td><td class="n">${(lq.title_ms / 1000).toFixed(0)} s</td></tr>
<tr><td>Why that time is not a field result</td><td>The test ran on a software renderer with no graphics card, from local disk. It shows the load sequence works. It says nothing about speed on a real device or network.</td></tr>
</tbody></table></div>
<div class="grid2" style="margin-top:16px">
<div class="card"><h3>Kept from Lantern Quarter</h3><ul class="check"><li>A page shell under 5 KB that paints at once, with a named progress bar.</li><li>Models fetched in parallel while textures are being prepared.</li><li>Surfaces generated in the browser where that costs fewer bytes than a download.</li><li>Lamp light baked into small volumes, so hundreds of lamps cost the same as none.</li><li>Three picture tiers, phones start on the lowest, and a <code>?q=</code> override.</li><li>Resolution drops first, then tier, when frames run slow, and climbs back when they recover.</li></ul></div>
<div class="card"><h3>Changed for Ground Control</h3><ul class="check"><li>Split the load: only what the first minute needs is critical. The rest streams.</li><li>Start the player in the crew room. A small closed room is cheap to show, and the apron streams in behind the door.</li><li>Compress geometry with Meshopt and textures with KTX2. Lantern Quarter ships plain GLB.</li><li>Three levels of detail per model, with flat stand-ins for the far airport.</li><li>Bundle and minify scripts, load them as one critical chunk plus lazy chunks.</li><li>Cache streamed assets so a second visit reaches control from local storage.</li></ul></div>
</div>
<h3>Critical transfer budget <span class="tag t">Target</span></h3>
<div class="tw"><table><thead><tr><th>Critical item, compressed</th><th>Budget</th><th>Notes</th></tr></thead><tbody>
<tr><td>Page shell, styles, boot script, poster</td><td class="n">40 KB</td><td>Paints before anything else arrives.</td></tr>
<tr><td>Engine and game core</td><td class="n">480 KB</td><td>One Brotli chunk. Lantern Quarter's scripts compress to ${kb(lq.grp['.js'].br)} with sounds included.</td></tr>
<tr><td>Crew room and the A01 service yard, near detail</td><td class="n">650 KB</td><td>Meshopt geometry.</td></tr>
<tr><td>Player character and core motion</td><td class="n">520 KB</td><td>One body, walk, run, idle, use, sit.</td></tr>
<tr><td>Tractor and carts</td><td class="n">380 KB</td><td>Needed inside the first minute.</td></tr>
<tr><td>Aster 360, mid detail</td><td class="n">620 KB</td><td>Seen from the crew door. Near detail streams.</td></tr>
<tr><td>Critical textures</td><td class="n">1,450 KB</td><td>KTX2. Concrete, paint, room, tractor, livery at 1K to 2K.</td></tr>
<tr><td>Sky and baked light</td><td class="n">330 KB</td><td>One time of day. Others stream.</td></tr>
<tr><td>Fonts for English and Arabic, icons</td><td class="n">130 KB</td><td>Subset to the glyphs used.</td></tr>
<tr><td>Core sound</td><td class="n">200 KB</td><td>Room tone, steps, door, motor.</td></tr>
<tr><td><strong>Total critical</strong></td><td class="n"><strong>4,800 KB</strong></td><td>200 KB kept free under the 5 MB limit.</td></tr>
<tr><td>Streamed after control</td><td class="n">18 to 25 MB</td><td>Lounge, passengers, belt loader, catering truck, near aircraft, far airport, other times of day.</td></tr>
</tbody></table></div>
<h3>From tap to control <span class="tag t">Target</span></h3>
<p>On a good connection, taken here as 25 Mbit/s or better with a mid-range laptop or a recent phone.</p>
<div class="timeline">
<div><b>0.0 to 0.3 s</b><strong>Shell</strong><span>Poster image, title and a named progress bar.</span></div>
<div><b>0.3 to 1.5 s</b><strong>Engine</strong><span>Game core starts. Critical models and textures download in parallel.</span></div>
<div><b>1.5 to 3.5 s</b><strong>First scene</strong><span>Crew room appears. Shaders compile behind the progress bar.</span></div>
<div><b>2 to 5 s</b><strong>Control</strong><span>The player can walk and use things in the crew room.</span></div>
<div><b>5 to 25 s</b><strong>Stream</strong><span>The apron fills in by distance and by what the mission needs next. The crew door opens once the yard is ready.</span></div>
<div><b>Later</b><strong>Background</strong><span>Lounge, far airport and other times of day arrive while the player works.</span></div>
</div>
<h3>Frame rate and adaptive detail <span class="tag t">Target</span></h3>
<div class="tw"><table><thead><tr><th>Budget</th><th>Desktop</th><th>Mobile</th></tr></thead><tbody>
<tr><td>Frame rate</td><td class="n">60 fps</td><td class="n">30 to 45 fps</td></tr>
<tr><td>Frame time</td><td class="n">16.6 ms</td><td class="n">22 to 33 ms</td></tr>
<tr><td>Draw calls</td><td class="n">250</td><td class="n">120</td></tr>
<tr><td>Triangles on screen</td><td class="n">1,200,000</td><td class="n">350,000</td></tr>
<tr><td>Texture memory</td><td class="n">512 MB</td><td class="n">192 MB</td></tr>
<tr><td>Render scale</td><td class="n">0.75 to 1.0 of the screen</td><td class="n">0.6 to 1.0, at most 2 physical pixels per point</td></tr>
<tr><td>Shadows</td><td>3 cascades, 2K</td><td>1 cascade, 1K, plus baked</td></tr>
<tr><td>People</td><td>40 animated</td><td>14 animated, the rest as still figures</td></tr>
</tbody></table></div>
<p>Detail adapts in this order: render scale, shadow size, people count, reflection quality, then model detail. The tier in use and the frame time are shown in a debug panel from the first Phase 01 build, so every later change is measured against these budgets.</p>
${p1 ? `<h3>Phase 03 art pass 1 <span class="tag m">Measured</span></h3>
<p>The current build of Gate A01 with Mission 01 playable and the art pass so far (code-built aircraft and vehicles, scanned surfaces, scanned people), served with Brotli from a local server on ${p1.date}. Sizes and behaviour are real. Frame rate here comes from a software renderer with no graphics card, so it says nothing about a real device: read it from the game's debug panel on your own desktop and phone.</p>
<div class="tw"><table><thead><tr><th>Run</th><th>Critical transfer</th><th>Streamed after control</th><th>Time to control</th><th>Triangles · draw calls</th></tr></thead><tbody>
${Object.entries(p1.runs).map(([k, r]) => `<tr><td>${k === 'desktop' ? 'Desktop, local' : k === 'mobile' ? 'Phone profile, 25 Mbit/s' : 'Desktop, 25 Mbit/s'}</td><td class="n">${kb(r.criticalBytes)}</td><td class="n">${kb(r.streamedBytes)}</td><td class="n">${r.timeToControlS} s</td><td class="n">${r.triangles.toLocaleString('en')} · ${r.drawCalls}</td></tr>`).join('')}
</tbody></table></div>
<p>Against the Phase 01 exit check: critical transfer and time to control are inside budget with a wide margin, as expected before art exists. The 60 and 30 frames per second check is still open until it is read on real devices.</p>` : ''}
<h3>This review page <span class="tag m">Measured</span></h3>
<div class="tw"><table><thead><tr><th>Item</th><th>Result</th></tr></thead><tbody>
<tr><td>Page size, all drawings inlined</td><td class="n">${mb(sizes.raw)} on disk · about ${kb(sizes.gz)} gzip</td></tr>
<tr><td>Master map</td><td class="n">${kb(sizes.map)} of SVG, ${sizes.mapEls.toLocaleString('en')} elements</td></tr>
<tr><td>Position check, map against A01 plan</td><td>CHECK_ALIGN</td></tr>
<tr><td>Desktop, 1440 px wide</td><td>CHECK_DESKTOP</td></tr>
<tr><td>Mobile, 390 px wide</td><td>CHECK_MOBILE</td></tr>
</tbody></table></div>
</div></section>

<section id="roadmap"><div class="wrap">
<h2>Staged development checklist</h2>
<div class="rule"><strong>Perfect A01 before expansion.</strong> Phases 01 to 04 all happen at Gate A01. No other gate, zone or system is started until A01 passes every check in Phase 04.</div>
${[
      ['00', 'Master plan', 'This package: map, A01 drawings, design sheets, standards, budgets and roadmap.', 'You approve the plan and settle the open decisions.', 'Approved'],
      ['01', 'A01 grey-box and loading shell', 'Scale-true block model of the stand, crew room and road from these coordinates. Walk, drive, the split loader and the debug panel.', 'Control in 2 to 5 s and critical transfer under 5 MB, both measured. 60 fps desktop and 30 fps phone on grey boxes.', 'Built, desktop frame rate unread'],
      ['02', 'Mission 01 playable', 'Coupling, towing, cart tracking, the parking box, cameras C1 to C5, tablet, touch controls and scoring.', 'Every physics check passes. Ten first-time players finish without help.', 'Built, awaiting play-test'],
      ['03', 'A01 art and light', 'Final Aster 360, vehicles, uniforms, lounge, materials and the four times of day, to the standards above.', 'Side-by-side review against these sheets. Every animation check passes. Budgets still met, measured.', 'Scanned surfaces and real people in, aircraft and vehicles still simple'],
      ['04', 'A01 complete turnaround', 'Belt loader, catering, bridge docking, pushback, passengers boarding, sound, saves. Day and night.', 'A01 sign-off: a full turnaround with no defect open. Only then does expansion start.'],
      ['05', 'Main terminal and north concourse', 'Gates A02 to A08 and B01 to B12 by streaming districts. Several flights at once, a timetable.', 'Walking or driving from A01 to B12 never shows a loading screen or drops below target.'],
      ['06', 'East, west, remote, cargo, maintenance', 'Zones C to G with buses, wide-body turnarounds, cargo runs and aircraft towing.', 'Each zone meets the same budgets as A01.'],
      ['07', 'Landside and interiors', 'Terminal halls, forecourt, boulevard, parking, hotel and staff centre. Passenger flow from kerb to gate.', 'A passenger can be followed from the boulevard to seat 14C.'],
      ['08', 'Living airfield', 'Taxiing and runway traffic, weather, a full day cycle, the equipment depot and flight kitchen at work.', 'A 24-hour game day runs without a stall or a stuck vehicle.'],
      ['09', 'Management', 'Rosters, fleet upkeep, contracts with airlines, budgets, upgrades and the FX expansions as choices.', 'A new player reaches a stable month without a guide.'],
      ['10', 'Career and economy', 'Licences, roles, progression, balance, cloud saves.', 'Thirty hours of play without a dead end.'],
      ['11', 'Multiplayer', 'Co-op shifts for 2 to 4 players first, then a shared airport for larger crews. Server keeps the truth.', 'Four players complete a turnaround on phone and desktop together at 150 ms latency.'],
      ['12', 'Release', 'Accessibility, full Arabic interface with right-to-left layout, device certification, public launch.', 'All budgets measured on the agreed device list. Your approval to publish.']
    ].map(p => `<div class="phase${p[4] ? ' now' : ''}"><b>${p[0]}</b><div><h3>${p[1]} ${p[4] ? `<span class="tag o">${p[4]}</span>` : '<span class="tag p">Not started</span>'}</h3><p>${p[2]}</p><p class="gate"><strong>Exit check:</strong> ${p[3]}</p></div></div>`).join('')}
</div></section>

<section id="decisions"><div class="wrap">
<h2>Open decisions</h2>
<p>The plan was approved on 24 December 2026 without changes, so Phase 01 uses the recommendation for each of the first six. Any of them can still be changed, and the rest stay open until the phase that needs them.</p>
<ol class="dec">
<li><strong>How the photorealistic art is made without Magnific.</strong>Recommended: models built by hand in Blender, CC0 scanned surfaces, own reference photographs, every asset logged with source and licence.<em>Settled in part on 24 December 2026: CC0 scanned surfaces from Poly Haven are in use. Real people from the MIT-licensed Rocketbox library are in. No CC0 aircraft or ramp vehicle was found, so those are still to be decided.</em></li>
<li><strong>Renderer and build.</strong>Recommended: three.js on WebGL 2, as Lantern Quarter uses, with a small build step for bundling and compression. WebGPU stays an option for later.<em>Lantern Quarter has no build step. Ground Control needs one to meet the 5 MB limit.</em></li>
<li><strong>Hero time of day for A01.</strong>Recommended: golden hour at 17:20, with night as the second look.</li>
<li><strong>Default camera.</strong>Recommended: tractor chase (C2), with the seat view one key away.</li>
<li><strong>The parking approach.</strong>Recommended: up the equipment lane and round behind the tail, as drawn. The alternative is a straight reverse into the box, which is harder and less readable.</li>
<li><strong>Phone floor.</strong>Recommended: a mid-range phone from 2022 at 30 fps, newer phones at 45. Please name the devices you want tested.</li>
<li><strong>Names.</strong>Al Noor International Airport, Noor Airways, Aster 360, Noor Ground Services, Noor Table, Zephyr Z-28. All invented here.<em>They have not been checked against existing trade marks. That check is needed before anything is public.</em></li>
<li><strong>Arabic.</strong>Who reviews the Arabic, and whether signs use Western numerals (A01) or Eastern Arabic numerals as well.</li>
<li><strong>Coordinates.</strong>Confirm 1 unit = 1 m, +X east, +Z south, origin at the forecourt datum. Changing this later moves every asset.</li>
<li><strong>Where streamed assets live.</strong>Recommended: static files in this repository while under 25 MiB each, moving to Cloudflare R2 if the total grows. Production settings stay untouched until you ask.</li>
<li><strong>People.</strong>Recommended: continue with the MIT-licensed Rocketbox bodies Lantern Quarter adapts, re-dressed to the uniform sheet, with dress for passengers reviewed for respect and accuracy.</li>
<li><strong>Game address and visibility.</strong>Recommended: <code>/ground-control/</code>, marked no-index and unlinked until Phase 12.</li>
</ol>
</div></section>

<section id="package"><div class="wrap">
<h2>What is in the package</h2>
<div class="tw"><table><thead><tr><th>File</th><th>What it is</th></tr></thead><tbody>
<tr><td class="n">index.html</td><td>This page, self-contained.</td></tr>
<tr><td class="n">master-map.svg</td><td>The master map with named layers: terrain, scenery, airfield, landside, buildings, stands, future, connections, paths, grid, labels.</td></tr>
<tr><td class="n">gate-a01-plan.svg</td><td>The enlarged plan, with mission path, cameras, lighting, wear and lettering as separate groups.</td></tr>
<tr><td class="n">gate-a01-view-east.svg<br>gate-a01-view-south.svg</td><td>The two human-scale views.</td></tr>
<tr><td class="n">sheet-aster-360.svg<br>sheet-vehicles.svg<br>sheet-uniforms.svg</td><td>The three design sheets.</td></tr>
<tr><td class="n">airport-data.json</td><td>Zones, every gate and stand, Stand A01 positions, mission route, steps and cameras, in game coordinates.</td></tr>
<tr><td class="n">src/*.mjs, build.mjs</td><td>The editable source. Change a position in <code>src/data.mjs</code>, run <code>node build.mjs</code>, and every drawing updates together.</td></tr>
<tr><td class="n">tests/check.cjs</td><td>The desktop and mobile readability and alignment check.</td></tr>
<tr><td class="n">ground-control/</td><td>The Phase 01 grey-box game, at the top of the repository. It reads its coordinates from this plan.</td></tr>
</tbody></table></div>
<p>All files sit in <code>docs/ground-control/phase-00/</code> on branch <code>claude/relaxed-lovelace-guby4f</code>, cut from the latest main. The site build leaves the <code>docs</code> folder out, so nothing here is served on hisanali.com. The SVG files open in Inkscape, Illustrator, Figma or any browser.</p>
<p>Every drawing was written as code for this package. No Magnific tool, asset, plugin or delegated service was used, and no image generator of any kind.</p>
</div></section>
</main>
<footer><div class="wrap">Ground Control · Phase 00 · Al Noor International Airport is fictional. Illustrative planning drawings, not for operational use.</div></footer>
<script>${js}</script>
</body>
</html>`;
}
