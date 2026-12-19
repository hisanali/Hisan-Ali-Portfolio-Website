// Compact illustrated overview. District maps use world coordinates instead.
export const stops=[[76,89],[214,105],[345,112],[285,226],[99,223],[159,352],[335,352]];
const repeat=(n:number,f:(i:number)=>string)=>Array.from({length:n},(_,i)=>f(i)).join('');
function grove(x:number,y:number,n:number){
  return repeat(n,i=>`<use href="#atlas-pine" transform="translate(${x+i%5*13+(i*7%9)} ${y+Math.floor(i/5)*13+i*13%11}) scale(${.52+i%4*.13})"/>`);
}
function house(x:number,y:number,c:string,s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#336e5b" opacity=".28" d="M-18 0h45l-8 5h-44Z"/>
    <path fill="#fff2cc" d="M-16 0v-20l10-11 11 11V0Z"/><path fill="#deaf78" d="M5 0h15v-20H5Z"/>
    <path fill="${c}" d="M-19-18-7-33h18l13 15H4L-7-29-16-18Z"/><path fill="#733e34" d="M4-18h20v3H4Z"/>
    <path fill="#355964" d="M-10 0v-12h7V0Zm19-5v-8h6v8Z"/><circle cx="-6" cy="-20" r="2.8" fill="#66afb4"/></g>`;
}
function tower(x:number,y:number,h:number,c:string){
  return `<g transform="translate(${x} ${y})"><rect width="23" height="${h}" y="-${h}" fill="${c}"/><path d="M16 0v-${h}h7V0" fill="#1e4961" opacity=".4"/>
  <path d="M-1 -${h}h25" stroke="#fff5dc" stroke-width="3"/>${repeat(Math.floor(h/9),i=>`<path d="M3 -${6+i*9}h4m2 0h4" stroke="#d8faff" stroke-width="4"/>`)}</g>`;
}
export function overview(){
  const road='M-5 99 Q30 55 80 68 T214 83 Q255 48 345 90 C449 122 378 214 285 204 S195 148 99 201 S102 289 159 330 Q220 360 258 317 T335 330 Q370 340 430 336';
  return `<svg aria-hidden="true" viewBox="0 0 420 410" preserveAspectRatio="none" class="atlas-art">
  <defs>
    <linearGradient id="atlas-bay" x2="0" y2="1"><stop stop-color="#67d5cf"/><stop offset="1" stop-color="#389dc0"/></linearGradient>
    <g id="atlas-pine"><ellipse cy="1" rx="9" ry="3" fill="#235445" opacity=".25"/><path stroke="#734932" stroke-width="3" d="M0 0v-8"/><path fill="#287c63" d="M-9-4 0-22 9-4Z"/><path fill="#42a371" d="M-7-10 0-25 7-10Z"/></g>
    <g id="atlas-palm"><path d="M0 0q-6-14 1-29" fill="none" stroke="#885839" stroke-width="3"/><path d="M1-27q-22-7-19 8Q-11-26 0-25Q-17-18-8-9Q-7-19 1-24Q15-14 12-9Q20-20 4-26Q17-30 21-21Q19-37 2-29Q-6-42-12-35Z" fill="#167b60"/></g>
  </defs>
  <rect width="420" height="410" fill="url(#atlas-bay)"/>
  ${repeat(76,i=>`<path d="M${i*131%420} ${i*73%410}q3 2 7 0t7 0" stroke="#c9ffef" opacity=".44" fill="none"/>`)}
  <path d="M-20-20H450V238Q402 243 397 290Q400 363 351 373Q266 347 230 414L112 427Q57 388 77 331Q80 292 39 267L-10 258Z" fill="#a5d586" stroke="#ffe6a5" stroke-width="12"/>
  <path fill="#7ebb79" d="M0 0H223Q170 36 165 79T75 149L0 185ZM420 153Q372 143 324 190T211 258Q316 285 420 228Z"/>
  <path d="M304-10Q304 29 268 37T239 116Q226 159 154 148T21 218L-5 228" fill="none" stroke="#65c9c7" stroke-width="16"/>
  ${grove(0,36,14)}${grove(104,30,15)}${grove(18,130,12)}${grove(333,37,9)}${grove(212,258,9)}${grove(334,195,12)}${grove(152,402,8)}
  ${['#bf9f67','#fff2cd'].map((c,i)=>`<path d="${road}" stroke="${c}" stroke-width="${i?10:14}" fill="none"/>`).join('')}
  <path d="${road}" stroke="#d7b674" stroke-dasharray="5 5" stroke-width="1.6" fill="none"/>
  <g fill="#53817a"><path d="M23 67 64 6 104 67Z"/><path d="M60 67 94 22 124 67Z" fill="#668c8b"/><path fill="#fffdf0" d="M41 40 64 6 84 36 70 29 63 39 57 30ZM80 41 94 22 109 45 96 38 91 44Z"/></g>
  ${house(73,72,'#b95130',.8)}
  <g transform="translate(214 54)" fill="none" stroke="#bb5535" stroke-width="3"><circle r="29" fill="#fff1cb" fill-opacity=".44"/>${repeat(8,i=>`<g transform="rotate(${45*i})"><path d="M0 0V-29" stroke-width="1.6"/><circle cy="-29" r="4" fill="#ffcd53"/></g>`)}<path d="M-15 31 0 0 15 31" stroke="#455a5d" stroke-width="5"/></g>
  ${house(326,78,'#d46940',1.1)}${house(361,88,'#327c83',1.1)}${house(320,91,'#bf4942',.8)}
  ${tower(259,196,45,'#5d9bad')}${tower(281,203,68,'#416681')}${tower(301,204,37,'#e29450')}${tower(243,205,30,'#d77754')}
  <path d="M52 203Q96 172 142 212" stroke="#ffe4a6" stroke-width="19" fill="none"/>
  <use href="#atlas-palm" transform="translate(75 203) scale(1.3)"/><use href="#atlas-palm" transform="translate(126 202)"/>
  <path d="M87 195q16-22 32 0Z" fill="#e95448"/><path d="M103 195v13" stroke="#71452d" stroke-width="2"/>
  <g transform="translate(162 301) rotate(-18)"><rect x="-57" y="-13" width="114" height="26" rx="4" fill="#536775"/><path d="M-51 0h102" stroke="white" stroke-dasharray="5 3"/><path d="M32 0Q31-5 16-5H8L-8-29H-16L-6-5H-25L-32-14H-36L-34 0-36 14H-32L-25 5H-6L-16 29H-8L8 5H16Q31 5 32 0" fill="#fffdf5" stroke="#35839c" stroke-width="1.6"/></g>
  <ellipse cx="333" cy="311" rx="55" ry="23" fill="#55babc"/><path d="M304 311h59l-11 12h-40Z" fill="#234967"/><path d="M333 306h-25l25-43ZM337 306v-35l19 35Z" fill="#fff5d6"/><use href="#atlas-palm" x="382" y="302"/>
  ${grove(365,128,6)}${grove(113,136,6)}
  </svg>`;
}

export function cameraSample(view:string){
  const rear=view==='chase', dx=view==='left'?-20:view==='right'?20:0;
  return `<svg aria-hidden="true" viewBox="0 0 88 56">
    <rect width="88" height="56" fill="#a5e0ef"/>
    <circle fill="#fff5a5" cx="68" cy="11" r="6"/>
    <path d="M0 16 15 6 32 17 49 8 64 18 88 8V56H0" fill="#79b799"/>
    <rect y="${rear?21:0}" width="88" height="56" fill="#a8d48b"/>
    <g transform="translate(44 28) rotate(${dx*1.5}) translate(-44 -28)">
      <path d="${rear?'M34 20H54L86 56H2Z':'M23 -20H65V80H23Z'}" stroke="#fff1d3" stroke-width="5" fill="#748391"/>
      <path d="M44 ${rear?21:-15}V76" stroke="#fff5cd" stroke-width="2" stroke-dasharray="5 4"/>
      ${rear?'':house(10,24,'#cc6044',.72)+house(78,51,'#30766d',.78)}
    </g>
    <g transform="translate(44 ${rear?50:40}) scale(${rear?1.22:.88})"><ellipse rx="10" ry="3" fill="#475a65"/><path stroke="#25344a" stroke-width="4" d="M-3 0v-9M3 0v-9"/>
    <rect x="-7" y="-17" width="14" height="12" fill="#326cc9" rx="3"/><rect x="-4" y="-15" width="8" height="9" rx="2" fill="#f58237"/>
    <circle cy="-21" r="6.7" fill="#70412c"/><path d="M-8-21a8 8 0 0 1 16 0Z" fill="#ffba34"/></g>
  </svg>`;
}
