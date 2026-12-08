/* Harf demo: all pictures are drawn here in SVG (no images). */
(() => {
'use strict';
const INK = '#1C2B4B';
const o = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * .35}" cy="${y - r * .38}" r="${r * .36}" fill="#fff"/>`;
const shine = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
const blob = c => `<path d="M50 13c12 0 15 11 25 14s17 12 11 22 5 19-7 26-15 10-27 8-21-3-29-13 2-17-1-27S36 13 50 13z" fill="${c}" ${o()}/>${shine('M34 34q4-8 12-10')}`;
const dice = (n, c) => {
  const P = { 1: [[50, 50]], 2: [[33, 33], [67, 67]], 3: [[30, 30], [50, 50], [70, 70]], 4: [[33, 33], [67, 33], [33, 67], [67, 67]], 5: [[30, 30], [70, 30], [50, 50], [30, 70], [70, 70]] }[n];
  return `<rect x="11" y="11" width="78" height="78" rx="22" fill="#fff" ${o()}/>` + P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}" ${o(2.5)}/>`).join('');
};

const ART = {
  cat: `<path d="M24 46 27 15l20 17zM76 46 73 15 53 32z" fill="#F6A04D" ${o()}/><circle cx="50" cy="56" r="30" fill="#F6A04D" ${o()}/><path d="M30 24l2 11 7-5zM70 24l-2 11-7-5z" fill="#FFC2B3"/>${eye(39, 53)}${eye(61, 53)}<path d="M46 62h8l-4 5z" fill="#FF6F5B" ${o(2)}/><path d="M50 67q-5 6-10 2M50 67q5 6 10 2" fill="none" ${o(2.4)}/><path d="M13 58l16 2M14 69l15-3M87 58l-16 2M86 69l-15-3" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="33" cy="63" rx="4" ry="2.5" fill="#FF8C78" opacity=".6"/><ellipse cx="67" cy="63" rx="4" ry="2.5" fill="#FF8C78" opacity=".6"/>`,
  duck: `<path d="M10 84q40 14 80 0" fill="none" stroke="#7CC8F8" stroke-width="6" stroke-linecap="round"/><path d="M19 56 8 49l3 17z" fill="#FFD23F" ${o()}/><ellipse cx="44" cy="64" rx="31" ry="19" fill="#FFD23F" ${o()}/><circle cx="66" cy="38" r="16" fill="#FFD23F" ${o()}/><path d="M80 36q13-1 13 5-6 5-14 3z" fill="#FF8A3D" ${o()}/><path d="M28 60q13-9 26 1-13 11-26-1z" fill="#F2B500" ${o(2.4)}/>${eye(70, 34, 3.6)}<ellipse cx="61" cy="45" rx="4" ry="2.4" fill="#FF8C78" opacity=".6"/>`,
  camel: `<path d="M30 66v22M41 68v20M63 68v20M74 66v22" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M30 66v22M41 68v20M63 68v20M74 66v22" stroke="#D99A5B" stroke-width="4.5" stroke-linecap="round"/><path d="M20 62q-7 6-4 14" fill="none" ${o()}/><path d="M18 66c-3-12 4-21 13-22 3-15 19-18 24-4 3-7 14-7 17 2 4 0 7 3 7 8v15c-10 6-50 6-61 1z" fill="#E7AE6E" ${o()}/><path d="M70 60l6-29c1-7 13-9 17-2l1 6-9 2-6 25z" fill="#E7AE6E" ${o()}/>${eye(85, 31, 2.8)}<path d="M38 40q4-6 10-4" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".6"/>`,
  fish: `<path d="M68 50 90 32v36z" fill="#1B82CC" ${o()}/><path d="M38 31q10-14 22-2" fill="#1B82CC" ${o()}/><ellipse cx="44" cy="51" rx="32" ry="22" fill="#36A9F4" ${o()}/><path d="M52 36q7 15 0 30" fill="none" stroke="#1B82CC" stroke-width="3" stroke-linecap="round"/>${eye(27, 46, 4.6)}<path d="M14 58q5 4 10 1" fill="none" ${o(2.4)}/><circle cx="16" cy="24" r="4" fill="none" stroke="#7CC8F8" stroke-width="2.5"/><circle cx="24" cy="14" r="2.6" fill="none" stroke="#7CC8F8" stroke-width="2.5"/>`,
  turtle: `<ellipse cx="29" cy="71" rx="9" ry="7" fill="#7AD86B" ${o()}/><ellipse cx="67" cy="71" rx="9" ry="7" fill="#7AD86B" ${o()}/><path d="M12 64l-6 4 8 2" fill="#7AD86B" ${o(2.5)}/><circle cx="83" cy="52" r="11" fill="#7AD86B" ${o()}/>${eye(86, 49, 2.8)}<path d="M84 57q3 2 6 0" fill="none" ${o(2)}/><path d="M13 65c0-22 16-36 35-36s35 14 35 36z" fill="#3B9C2D" ${o()}/><path d="M33 65l6-15h18l6 15M39 50l-5-12M57 50l5-12" fill="none" stroke="#2A7A1F" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 65h74" ${o()}/>${shine('M24 52q4-10 12-14')}`,
  rabbit: `<ellipse cx="38" cy="27" rx="8.5" ry="21" fill="#F6F2EA" ${o()}/><ellipse cx="62" cy="27" rx="8.5" ry="21" fill="#F6F2EA" ${o()}/><ellipse cx="38" cy="29" rx="3.6" ry="13" fill="#FFC2B3"/><ellipse cx="62" cy="29" rx="3.6" ry="13" fill="#FFC2B3"/><circle cx="50" cy="63" r="27" fill="#F6F2EA" ${o()}/>${eye(40, 59, 3.8)}${eye(60, 59, 3.8)}<path d="M46 67h8l-4 4z" fill="#FF8C78" ${o(2)}/><path d="M47 73h6v6h-6z" fill="#fff" ${o(2)}/><ellipse cx="33" cy="69" rx="4.5" ry="2.6" fill="#FF8C78" opacity=".55"/><ellipse cx="67" cy="69" rx="4.5" ry="2.6" fill="#FF8C78" opacity=".55"/>`,
  bee: `<ellipse cx="40" cy="30" rx="11" ry="16" fill="#D9EFFF" ${o()} transform="rotate(-24 40 30)"/><ellipse cx="60" cy="30" rx="11" ry="16" fill="#D9EFFF" ${o()} transform="rotate(24 60 30)"/><path d="M19 60l-9 1" ${o()}/><ellipse cx="48" cy="60" rx="29" ry="21" fill="#FFC93C" ${o()}/><path d="M37 42v36M53 40v40" stroke="${INK}" stroke-width="7"/><circle cx="80" cy="56" r="13" fill="#FFC93C" ${o()}/>${eye(84, 53, 3)}<path d="M80 62q4 3 8 0" fill="none" ${o(2)}/><path d="M78 44q-2-8 4-12M86 45q2-8 9-9" fill="none" ${o(2.4)}/>`,
  apple: `<path d="M50 31c-10-8-34-6-34 22 0 20 14 35 24 35 4 0 6-2 10-2s6 2 10 2c10 0 24-15 24-35 0-28-24-30-34-22z" fill="#F0453A" ${o()}/><path d="M50 31q-2-12 4-18" fill="none" ${o()}/><path d="M55 21q14-10 22 0-12 8-22 0z" fill="#5BC94B" ${o(2.4)}/>${shine('M27 47q2-8 8-11')}`,
  banana: `<path d="M23 23c-7 31 8 59 52 63 8 1 12-4 6-8-28-6-40-28-40-52 0-6-14-9-18-3z" fill="#FFD23F" ${o()}/><path d="M23 21l-3-8" stroke="#6B4A1E" stroke-width="6" stroke-linecap="round"/><path d="M31 37c2 20 14 35 34 41" fill="none" stroke="#E0A100" stroke-width="2.8" stroke-linecap="round"/>`,
  dates: `<ellipse cx="33" cy="60" rx="12" ry="20" fill="#8A4B22" ${o()} transform="rotate(-20 33 60)"/><ellipse cx="67" cy="60" rx="12" ry="20" fill="#8A4B22" ${o()} transform="rotate(20 67 60)"/><ellipse cx="50" cy="52" rx="13" ry="22" fill="#A35A2A" ${o()}/><path d="M44 40q2-6 6-7" fill="none" stroke="#E2A06A" stroke-width="3" stroke-linecap="round"/><path d="M42 30h16l-2-6H44z" fill="#E0A100" ${o(2.4)}/>`,
  orange: `<circle cx="50" cy="56" r="30" fill="#FF9F1C" ${o()}/><path d="M50 27q2-9 11-11 2 11-11 11z" fill="#5BC94B" ${o(2.4)}/><circle cx="62" cy="64" r="1.8" fill="#D97E00"/><circle cx="40" cy="70" r="1.8" fill="#D97E00"/><circle cx="66" cy="48" r="1.8" fill="#D97E00"/>${shine('M31 49q3-9 10-12')}`,
  grapes: `<path d="M50 24q0-10 6-14" fill="none" ${o()}/><path d="M53 20q14-10 24 0-12 8-24 0z" fill="#5BC94B" ${o(2.4)}/>` + [[37, 36], [51, 33], [65, 36], [44, 50], [58, 50], [37, 50], [65, 50], [51, 64], [44, 76], [58, 64], [51, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#8B5CF6" ${o(2.6)}/><circle cx="${x - 3}" cy="${y - 3}" r="2.2" fill="#fff" opacity=".6"/>`).join(''),
  watermelon: `<g transform="translate(0 10)"><path d="M8 38a42 42 0 0 0 84 0z" fill="#3B9C2D" ${o()}/><path d="M16 38a34 34 0 0 0 68 0z" fill="#FF5A5F"/><path d="M14 38a36 36 0 0 0 72 0" fill="none" stroke="#DDF5D6" stroke-width="3"/><path d="M8 38h84" ${o()}/>` + [[34, 48], [50, 54], [66, 48], [42, 62], [58, 62]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="4" fill="${INK}"/>`).join('') + '</g>',
  red: blob('#E8453A'), blue: blob('#2F7FE0'), green: blob('#3DAE3A'), yellow: blob('#FFC93C'), purple: blob('#8B5CF6'),
  n1: dice(1, '#FF6F5B'), n2: dice(2, '#36A9F4'), n3: dice(3, '#5BC94B'), n4: dice(4, '#FFC93C'), n5: dice(5, '#9B7BF4'),
  palm: `<ellipse cx="50" cy="90" rx="24" ry="5" fill="#FFE08A"/><path d="M48 90c2-20 0-40 4-56" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M48 90c2-20 0-40 4-56" fill="none" stroke="#B66A2C" stroke-width="6" stroke-linecap="round"/><g fill="#5BC94B" ${o(2.6)}><path d="M52 32c-10-12-28-12-38-2 14-2 26 2 38 2z"/><path d="M52 32c12-12 30-12 38-2-14-2-26 2-38 2z"/><path d="M52 32c-16 0-28 10-30 24 8-10 18-18 30-24z"/><path d="M52 32c16 0 28 10 30 24-8-10-18-18-30-24z"/><path d="M52 32c-2-12 4-22 14-24-6 8-10 16-14 24z"/></g><circle cx="47" cy="38" r="4" fill="#B66A2C" ${o(2)}/><circle cx="55" cy="40" r="4" fill="#B66A2C" ${o(2)}/>`,
  dhow: `<path d="M8 84q10-6 21 0t21 0 21 0 21 0" fill="none" stroke="#36A9F4" stroke-width="5" stroke-linecap="round"/><path d="M50 64V12" ${o(3.5)}/><path d="M28 22 84 52l-32 8z" fill="#FFF8E7" ${o()}/><path d="M50 12l12 4-12 4" fill="#FF6F5B" ${o(2.4)}/><path d="M10 62h80l-12 16H24z" fill="#B66A2C" ${o()}/><path d="M16 68h68" stroke="#FFC93C" stroke-width="3"/>`,
  star: `<path d="M50 9l12 25 27 4-20 19 5 27-24-13-24 13 5-27-20-19 27-4z" fill="#FFC93C" ${o()}/>${eye(42, 50, 3.4)}${eye(58, 50, 3.4)}<path d="M44 60q6 5 12 0" fill="none" ${o(2.6)}/><ellipse cx="36" cy="58" rx="4" ry="2.4" fill="#FF8C78" opacity=".6"/><ellipse cx="64" cy="58" rx="4" ry="2.4" fill="#FF8C78" opacity=".6"/>`,
  lantern: `<circle cx="50" cy="12" r="5" fill="none" ${o()}/><path d="M36 28h28l-6-10H42z" fill="#E0A100" ${o()}/><path d="M34 28h32l4 36-20 12-20-12z" fill="#FFC93C" ${o()}/><path d="M44 34h12l2 25-8 6-8-6z" fill="#FFF1C4" ${o(2.2)}/><path d="M40 76h20l-4 9H44z" fill="#E0A100" ${o()}/>`,
  dallah: `<path d="M36 58C26 54 22 40 13 31" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M36 58C26 54 22 40 13 31" fill="none" stroke="#FFC93C" stroke-width="4.5" stroke-linecap="round"/><path d="M64 46c13 2 13 25 2 29" fill="none" stroke="${INK}" stroke-width="4"/><path d="M33 84c-6-15 0-30 9-37l-2-10h20l-2 10c9 7 15 22 9 37z" fill="#FFC93C" ${o()}/><path d="M40 37c0-11 20-11 20 0z" fill="#E0A100" ${o()}/><circle cx="50" cy="22" r="4" fill="#E0A100" ${o(2.5)}/><path d="M37 67h26" stroke="#E0A100" stroke-width="3.5"/>`,
  fort: `<path d="M9 86V28h4v-6h5v6h4v-6h5v6h4v58z" fill="#E7C08A" ${o()}/><path d="M69 86V28h4v-6h5v6h4v-6h5v6h4v58z" fill="#E7C08A" ${o()}/><path d="M31 86V44h5v-6h6v6h5v-6h6v6h5v-6h6v6h5v42z" fill="#F0D2A2" ${o()}/><path d="M42 86V70a8 8 0 0 1 16 0v16z" fill="#8A4B22" ${o()}/><path d="M18 40h4v8h-4zM78 40h4v8h-4z" fill="${INK}"/><path d="M80 22V8l11 4-11 4" fill="#FF6F5B" ${o(2.4)}/>`,
  oryx: `<path d="M40 34 30 4M58 34l6-30" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/><path d="M38 66c-2 10-4 18-4 26h30c0-8-2-16-4-26" fill="#F6F2EA" ${o()}/><path d="M35 37l-15-5 10 11zM63 37l15-5-10 11z" fill="#F6F2EA" ${o()}/><path d="M34 35c0-6 6-10 15-10s15 4 15 10l-4 30c-1 8-21 8-22 0z" fill="#F6F2EA" ${o()}/><path d="M41 40l4 19M57 40l-4 19" stroke="#6B4A3A" stroke-width="6" stroke-linecap="round"/>${eye(42, 45, 2.8)}${eye(56, 45, 2.8)}<ellipse cx="49" cy="66" rx="6" ry="3" fill="#6B4A3A"/>`,
  shell: `<path d="M40 82h20l-4 9H44z" fill="#FFB4A2" ${o()}/><path d="M50 84 14 44c4-20 20-30 36-30s32 10 36 30z" fill="#FFB4A2" ${o()}/><path d="M50 82 25 31M50 82 38 18M50 82V16M50 82l12-64M50 82l25-51" stroke="#E0846E" stroke-width="2.6" stroke-linecap="round"/>`,
  moon: `<path d="M60 12a38 38 0 1 0 26 60A32 32 0 1 1 60 12z" fill="#FFC93C" ${o()}/>${eye(42, 54, 3.2)}<path d="M40 64q5 4 10 1" fill="none" ${o(2.4)}/><path d="M78 20l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#FFF1C4" ${o(2)}/>`,
  rainbow: `<path d="M12 76a38 38 0 0 1 76 0" fill="none" stroke="#FF6F5B" stroke-width="9"/><path d="M21 76a29 29 0 0 1 58 0" fill="none" stroke="#FFC93C" stroke-width="9"/><path d="M30 76a20 20 0 0 1 40 0" fill="none" stroke="#5BC94B" stroke-width="9"/><path d="M39 76a11 11 0 0 1 22 0" fill="none" stroke="#36A9F4" stroke-width="9"/><path d="M6 84c-4-10 8-14 12-8 4-6 16-2 12 8z" fill="#fff" ${o()}/><path d="M70 84c-4-10 8-14 12-8 4-6 16-2 12 8z" fill="#fff" ${o()}/>`,
  kite: `<path d="M50 80q-8 6 0 10t0 10" fill="none" ${o(2.6)}/><path d="M44 86l-5-3v6zM56 92l5-3v6z" fill="#FF6F5B" ${o(2)}/><path d="M50 6 80 40 50 80 20 40z" fill="#36A9F4" ${o()}/><path d="M50 6v74M20 40h60" stroke="${INK}" stroke-width="2.6"/><path d="M50 6 80 40H50z" fill="#FFC93C" ${o(2.6)}/><path d="M50 40H20l30 40z" fill="#FF6F5B" ${o(2.6)}/>`,
  cloud: `<path d="M18 70c-12 0-12-18 2-18 2-12 18-16 26-6 6-12 28-10 28 6 14-2 16 18 2 18z" fill="#fff" stroke="#C6DDF2" stroke-width="3"/>`
};

/* The mascot: Saqoor, a round little falcon in a sky-blue scarf. */
function mascot(cls = '') {
  return `<svg class="mascot ${cls}" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><ellipse cx="60" cy="114" rx="28" ry="5" fill="${INK}" opacity=".12"/><g class="m-all"><g class="m-bob">
<path d="M50 100l-7 12 11-4 6 6 6-6 11 4-7-12z" fill="#8A4B22" ${o()}/>
<g class="m-wl"><path d="M28 60c-15 6-19 24-13 37 9-4 17-14 19-27z" fill="#B9692E" ${o()}/></g>
<g class="m-wr"><path d="M92 60c15 6 19 24 13 37-9-4-17-14-19-27z" fill="#B9692E" ${o()}/></g>
<path d="M55 30c-4-9 0-15 5-18 0 6 6 9 4 17z" fill="#B9692E" ${o()}/>
<ellipse cx="60" cy="68" rx="38" ry="40" fill="#D98A43" ${o()}/>
<path d="M23.5 58c3-20 18-29.5 36.5-29.5S93.5 38 96.5 58C85 50 73 47 60 47s-25 3-36.5 11z" fill="#B9692E"/>
<ellipse cx="60" cy="89" rx="21" ry="16" fill="#FFF3DC"/>
<path d="M51 85l3 3 3-3M63 85l3 3 3-3M57 94l3 3 3-3" fill="none" stroke="#C98B54" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 68c19 8 45 8 64 0l-2 9c-19 7-41 7-60 0z" fill="#36A9F4" ${o()}/><path d="M76 74l7 15 7-4-5-13z" fill="#36A9F4" ${o(2.6)}/>
<g class="m-head">
<path d="M33 49c0-10 12-15 27-15s27 5 27 15c0 10-11 15-27 15S33 59 33 49z" fill="#FFF3DC"/>
<path d="M37 51c-2 5-2 9 0 13M83 51c2 5 2 9 0 13" stroke="#7A4420" stroke-width="5" stroke-linecap="round"/>
<circle cx="47" cy="46" r="10" fill="#fff" ${o()}/><circle cx="73" cy="46" r="10" fill="#fff" ${o()}/>
<circle cx="48" cy="47" r="5.6" fill="${INK}"/><circle cx="72" cy="47" r="5.6" fill="${INK}"/><circle cx="50" cy="44.5" r="2.1" fill="#fff"/><circle cx="74" cy="44.5" r="2.1" fill="#fff"/>
<ellipse class="m-lid" cx="47" cy="46" rx="11.5" ry="11.5" fill="#D98A43"/><ellipse class="m-lid" cx="73" cy="46" rx="11.5" ry="11.5" fill="#D98A43"/>
<path d="M53 55c0-3 14-3 14 0 0 6-4 10-7 12-3-2-7-6-7-12z" fill="#FFC93C" ${o()}/><path d="M57 61c1 2 2 3 3 3" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
<ellipse cx="38" cy="59" rx="5" ry="3" fill="#FF6F5B" opacity=".5"/><ellipse cx="82" cy="59" rx="5" ry="3" fill="#FF6F5B" opacity=".5"/>
<path class="m-sweat" d="M92 30c3 5 4 8 2 10s-6 0-5-4z" fill="#7CC8F8" ${o(1.6)}/>
</g>
<path d="M50 104v5M45 110h10M70 104v5M65 110h10" stroke="#E0A100" stroke-width="4.5" stroke-linecap="round"/>
</g></g></svg>`;
}
ART.saqoor = mascot().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/ class="[^"]*"/g, '');

/* Kids' avatars: friendly creatures, never faces of real people. */
function avatar(a) {
  const c = a.c, ears = {
    cat: `<path d="M16 28l2-15 11 8zM44 28l-2-15-11 8z" fill="${c}" ${o(2.5)}/>`,
    bear: `<circle cx="17" cy="22" r="6.5" fill="${c}" ${o(2.5)}/><circle cx="43" cy="22" r="6.5" fill="${c}" ${o(2.5)}/>`,
    bunny: `<ellipse cx="23" cy="14" rx="4.6" ry="11" fill="${c}" ${o(2.5)}/><ellipse cx="37" cy="14" rx="4.6" ry="11" fill="${c}" ${o(2.5)}/>`,
    tuft: `<path d="M27 19c-3-6 1-10 4-11 0 4 4 6 2 11z" fill="${c}" ${o(2.5)}/>`,
    horn: `<path d="M23 22l-5-14M37 22l5-14" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`,
    frog: `<circle cx="20" cy="22" r="7.5" fill="${c}" ${o(2.5)}/><circle cx="40" cy="22" r="7.5" fill="${c}" ${o(2.5)}/>`
  }[a.e] || '';
  const ey = a.e === 'frog' ? 21 : 33;
  return `<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false"><circle cx="30" cy="30" r="30" fill="${a.bg}"/>${ears}<circle cx="30" cy="36" r="17" fill="${c}" ${o(2.5)}/>${eye(24, ey, 2.6)}${eye(36, ey, 2.6)}<path d="M26 42q4 3.5 8 0" fill="none" ${o(2.2)}/><ellipse cx="20" cy="40" rx="3" ry="1.8" fill="#FF6F5B" opacity=".45"/><ellipse cx="40" cy="40" rx="3" ry="1.8" fill="#FF6F5B" opacity=".45"/></svg>`;
}

function qr(seed = 7) {
  let s = seed, cells = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="${INK}"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="${INK}"/>`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
    if (rnd() > .52) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg viewBox="0 0 21 21" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><g fill="${INK}">${cells}</g>${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}<rect x="8" y="8" width="5" height="5" rx="1" fill="#FFC93C"/></svg>`;
}

const pic = (k, label) => `<svg viewBox="0 0 100 100" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${ART[k] || ''}</svg>`;

window.HarfArt = { ART, mascot, avatar, qr, pic };
})();
