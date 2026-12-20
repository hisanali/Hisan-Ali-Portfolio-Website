function house(x:number,y:number,c:string,s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#336e5b" opacity=".28" d="M-18 0h45l-8 5h-44Z"/>
    <path fill="#fff2cc" d="M-16 0v-20l10-11 11 11V0Z"/><path fill="#deaf78" d="M5 0h15v-20H5Z"/>
    <path fill="${c}" d="M-19-18-7-33h18l13 15H4L-7-29-16-18Z"/><path fill="#733e34" d="M4-18h20v3H4Z"/>
    <path fill="#355964" d="M-10 0v-12h7V0Zm19-5v-8h6v8Z"/><circle cx="-6" cy="-20" r="2.8" fill="#66afb4"/></g>`;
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
