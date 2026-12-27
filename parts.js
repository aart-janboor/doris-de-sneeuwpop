// Tekenonderdelen voor "Doris de sneeuwpop" (waterverfstijl)
const INK = '#4A5270', LINE = '#6A7190', WOOD = '#B79A86';
const ST = `stroke="${LINE}" stroke-width="2" stroke-linejoin="round"`;
const fx = c => `<g filter="url(#fx)">${c}</g>`;
const at = (x, y, s, c, ox = 0, oy = 0, flip = false) =>
  `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${-ox} ${-oy})">${c}</g>`;
function rng(seed) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function flakes(n, seed, col = '#fff') {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n; i++) {
    const d = 7 + r() * 9;
    o += `<circle class="fl" cx="${Math.round(r() * 1100 - 20)}" cy="-12" r="${(3 + r() * 3.5).toFixed(1)}" fill="${col}" style="animation-duration:${d.toFixed(1)}s;animation-delay:-${(r() * d).toFixed(1)}s"/>`;
  }
  return `<g pointer-events="none">${o}</g>`;
}
function stars(n, seed, tap = false) {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n; i++) {
    const x = Math.round(30 + r() * 1040), y = Math.round(20 + r() * 300), s = (0.7 + r() * 0.9).toFixed(2);
    o += `<g transform="translate(${x} ${y}) scale(${s})"><path class="tw${tap ? ' tap star' : ''}" style="animation-delay:-${(r() * 2.4).toFixed(1)}s" d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3Z" fill="#FFF3C4"/>${tap ? '<circle r="26" fill="transparent" class="tap star"/>' : ''}</g>`;
  }
  return o;
}
const SKY = { day: 'url(#sk)', eve: 'url(#ske)', night: 'url(#skn)' };
const LAND = { day: ['#C9DDEA', '#F1F5F9', '#C9D6E6'], eve: ['#B4C0DC', '#E6EBF5', '#BFC9DF'], night: ['#9AA6CC', '#DEE4F1', '#B4BEDA'] };
function outdoor(kind, mid = '', o = {}) {
  const c = LAND[kind];
  return `<rect width="1100" height="720" fill="${SKY[kind]}"/>` + (o.stars ? stars(o.stars, 11, o.tapStars) : '') + (o.moon ? `<circle cx="960" cy="100" r="90" fill="url(#gl)" opacity=".6"/>` + fx(`<circle cx="960" cy="100" r="42" fill="#FFF3C4"/>`) : '') +
    fx(`<path d="M-40 440 L0 430 Q200 330 430 395 T820 375 T1100 395 L1140 395 V780 H-40Z" fill="${c[0]}" ${ST}/>`) + mid +
    fx(`<path d="M-40 475 L0 470 Q280 420 560 455 T1100 440 L1140 438 V780 H-40Z" fill="${c[1]}" ${ST}/>`);
}
function house(dx = 0, o = {}) {
  const { body = '#E9A6A0', roof = '#B77B86', door = '#A9C7B7', lit = true, glow = false, wreath = true, id = '' } = o;
  return `<g transform="translate(${dx} 0)">` + (glow ? `<circle cx="247" cy="363" r="120" fill="url(#gl)"/>` : '') + fx(
    `<rect x="268" y="212" width="26" height="60" fill="${roof}"/><rect x="110" y="290" width="200" height="175" fill="${body}" ${ST}/>` +
    `<polygon points="86,298 210,196 334,298" fill="${roof}" ${ST}/><path d="M86 298 L210 196 L334 298 L318 300 L210 214 L102 300Z" fill="#fff"/>` +
    `<rect x="262" y="204" width="38" height="12" rx="6" fill="#fff"/>` +
    `<rect x="135" y="365" width="52" height="100" rx="4" fill="${door}"/><circle cx="177" cy="418" r="4" fill="#FBE3A4"/>` +
    `<rect class="win fade" x="212" y="332" width="70" height="62" rx="4" fill="${lit ? '#FBE3A4' : '#AEBBD6'}"/><path d="M247 332V394M212 363H282" stroke="${body}" stroke-width="5"/>` +
    (wreath ? `<circle cx="161" cy="330" r="17" fill="none" stroke="#9CC3AE" stroke-width="8"/><circle cx="161" cy="345" r="5" fill="#E0736F"/>` : '')) +
    `<g fill="#fff" opacity=".85" class="smoke"><circle cx="284" cy="186" r="11"/><circle cx="298" cy="160" r="15"/><circle cx="322" cy="128" r="19"/></g></g>`;
}
function tree(x, y, s, o = {}) {
  const t = (a, b) => `${Math.round(x + a * s)},${Math.round(y + b * s)}`;
  let c = `<rect x="${x - 7 * s}" y="${y - 4}" width="${14 * s}" height="${22 * s}" fill="${WOOD}"/>`;
  for (const [w, b, top] of [[52, 0, -72], [41, -46, -112], [29, -90, -148]]) c += `<polygon points="${t(-w, b)} ${t(0, top)} ${t(w, b)}" fill="${o.col || '#9CC3AE'}" ${ST}/>`;
  if (o.snow !== false) c += `<polygon points="${t(-13, -124)} ${t(0, -148)} ${t(13, -124)} ${t(5, -128)} ${t(0, -122)} ${t(-6, -128)}" fill="#fff"/>`;
  return fx(c);
}
function robin(x, y, s = 1, flip = false) {
  return at(x, y, s, `<g class="tap robin"><circle cx="0" cy="-4" r="30" fill="transparent"/><ellipse cx="2" cy="0" rx="15" ry="12" fill="#A98A72"/><circle cx="-4" cy="4" r="8" fill="#E57C86"/><circle cx="-8" cy="-7" r="9" fill="#A98A72"/><polygon points="-16,-8 -26,-5 -16,-2" fill="#F0A765"/><circle cx="-11" cy="-9" r="1.8" fill="#fff"/><path d="M-2 12 v7 M5 12 v7" stroke="${INK}" stroke-width="2"/></g>`, 0, 0, flip);
}
function snowballs(list, kind = 'day') {
  const sh = LAND[kind][2];
  return fx(list.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y + r - 2}" rx="${r + 6}" ry="5" fill="${sh}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${ST}/>`).join(''));
}
function bumps(d, kind = 'day') { return `<path d="${d}" stroke="${LAND[kind][2]}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
function coin(x, y, r = 22, cls = '') {
  return `<g class="${cls}"><circle cx="${x}" cy="${y}" r="${r}" fill="#F2CE6B" ${ST}/><circle cx="${x}" cy="${y}" r="${r * 0.68}" fill="none" stroke="#D9A93F" stroke-width="2.5"/></g>`;
}
function ring(x, y, r = 46) { return `<circle class="ring" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#E57C86" stroke-width="5"/>`; }
function reward(x, y, n) {
  let c = ''; for (let i = 0; i < n; i++) c += coin(x + i * 40, y, 24);
  return `<g class="reward hid"><g>${fx(c)}<text x="${x - 38}" y="${y + 14}" font-family="Itim" font-size="44" fill="#B5566A" text-anchor="end">+${n}</text></g></g>`;
}

// ---- Lily ---- (oorsprong: voeten midden)
function lily(x, y, s, o = {}) {
  const { flip = false, hat = true, scarf = true, eyes = 'happy', mouth = 'smile', aR = [652, 494], aL = [548, 494], hold = '' } = o;
  const C = { coat: '#F3C987', hat: '#E0736F', scarf: '#8FC2A0', hair: '#9A6A4A', skin: '#FAD9C0', legs: '#7C88A8', shoe: '#F2A7C0' };
  let d = `<rect x="576" y="540" width="18" height="40" fill="${C.legs}"/><rect x="607" y="540" width="18" height="40" fill="${C.legs}"/><rect x="566" y="574" width="32" height="18" rx="8" fill="${C.shoe}" ${ST}/><rect x="603" y="574" width="32" height="18" rx="8" fill="${C.shoe}" ${ST}/>`;
  d += `<path d="M566 442 L${aL[0]} ${aL[1]}" stroke="${C.coat}" stroke-width="24" stroke-linecap="round"/><circle cx="${aL[0]}" cy="${aL[1]}" r="14" fill="${C.hat}"/>`;
  d += `<path d="M560 422 Q600 396 640 422 L657 546 Q600 562 543 546Z" fill="${C.coat}" ${ST}/><circle cx="600" cy="470" r="5" fill="#fff"/><circle cx="600" cy="500" r="5" fill="#fff"/>`;
  d += `<path d="M562 348 Q544 392 550 432 Q562 444 576 432 Q570 396 580 360Z" fill="${C.hair}"/><path d="M638 348 Q656 392 650 432 Q638 444 624 432 Q630 396 620 360Z" fill="${C.hair}"/>`;
  d += `<circle cx="600" cy="372" r="41" fill="${C.skin}" ${ST}/>`;
  d += hat ? `<path d="M558 366 Q600 292 642 366Z" fill="${C.hat}" ${ST}/><rect x="554" y="356" width="92" height="18" rx="9" fill="#fff"/><circle cx="600" cy="320" r="14" fill="#fff"/>`
    : `<path d="M557 376 Q550 322 600 322 Q650 322 643 376 Q630 346 600 349 Q570 346 557 376Z" fill="${C.hair}"/>`;
  d += eyes === 'happy' ? `<path d="M581 380 q7 7 14 0 M606 380 q7 7 14 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    : `<circle cx="588" cy="381" r="4.2" fill="${INK}"/><circle cx="613" cy="381" r="4.2" fill="${INK}"/>`;
  d += `<path d="${mouth === 'sad' ? 'M591 401 q9 -7 18 0' : mouth === 'o' ? 'M596 396 a5 6 0 1 0 10 0 a5 6 0 1 0 -10 0' : 'M591 395 q9 8 18 0'}" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  d += `<circle cx="576" cy="393" r="7" fill="#F0A0A0" opacity=".7"/><circle cx="625" cy="393" r="7" fill="#F0A0A0" opacity=".7"/>`;
  if (scarf) d += `<rect x="566" y="408" width="68" height="18" rx="9" fill="${C.scarf}"/><rect x="572" y="418" width="17" height="46" rx="6" fill="${C.scarf}"/>`;
  d += `<path d="M634 444 L${aR[0]} ${aR[1]}" stroke="${C.coat}" stroke-width="24" stroke-linecap="round"/><circle cx="${aR[0]}" cy="${aR[1]}" r="14" fill="${C.hat}"/>${hold}`;
  return at(x, y, s, fx(d), 600, 592, flip);
}

// ---- Doris ---- (oorsprong: onderkant midden)
function doris(x, y, s, o = {}) {
  const { eyes = 'open', mouth = 'smile', cold = false, wear = 'none', tiny = false, cheeks = false, parts = false } = o;
  const body = cold ? '#EAF1FB' : '#FFFFFF';
  const pc = (i, extra = '') => ` class="${extra}${parts ? ' part hid' : ''}" data-p="${i}"`;
  const hidc = wear === 'dress' ? ' hid' : '';
  const stick = `stroke="${WOOD}" stroke-width="7" fill="none" stroke-linecap="round"`;
  let d = `<g${pc(4)}><path d="M690 366 Q660 352 636 330 M654 346 l-16 2 M648 340 l-2 -16" ${stick}/>` +
    `<g class="armR" style="transform-origin:832px 356px"><path d="M832 356 Q880 330 914 300 M894 317 l22 4 M900 312 l2 -22" ${stick}/>` +
    (wear !== 'none' ? `<circle class="cl cl-mit${hidc}" cx="918" cy="296" r="20" fill="var(--mit)" ${ST}/>` : '') + `</g>` +
    (wear !== 'none' ? `<circle class="cl cl-mit${hidc}" cx="632" cy="326" r="20" fill="var(--mit)" ${ST}/>` : '') + `</g>`;
  for (const [cx, cy, r] of [[760, 522, 116], [760, 372, 84], [760, 254, 60]]) d += fx(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${body}" ${ST}/>`);
  d += `<g${pc(3)} fill="${INK}"><circle cx="748" cy="335" r="6"/><circle cx="748" cy="372" r="6"/><circle cx="748" cy="409" r="6"/></g>`;
  d += `<g${pc(0, eyes === 'blink' ? 'blink' : '')} fill="${INK}"><circle cx="738" cy="242" r="6.5"/><circle cx="780" cy="242" r="6.5"/></g>`;
  d += `<g${pc(2)}>` + (mouth === 'wavy' ? `<path d="M731 283 q7 -8 14 0 t14 0 t14 0 t14 0" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
    : `<g fill="${INK}"><circle cx="733" cy="278" r="3.6"/><circle cx="745" cy="287" r="3.6"/><circle cx="759" cy="291" r="3.6"/><circle cx="773" cy="288" r="3.6"/><circle cx="786" cy="280" r="3.6"/></g>`) + `</g>`;
  d += `<polygon${pc(1)} points="756,256 818,268 756,274" fill="#F0A765"/>`;
  d += `<g class="cheeks${cheeks ? '' : ' hid'} fade"><circle cx="722" cy="268" r="10" fill="#F0A0A0" opacity=".65"/><circle cx="797" cy="270" r="10" fill="#F0A0A0" opacity=".65"/></g>`;
  if (wear !== 'none') {
    d += `<g class="cl cl-coat${hidc}">` + fx(`<path d="M688 316 Q760 284 832 316 L858 448 Q760 478 662 448Z" fill="var(--coat)" ${ST}/><path d="M760 300 V464" stroke="${LINE}" stroke-width="2"/><circle cx="774" cy="340" r="6" fill="#fff"/><circle cx="774" cy="380" r="6" fill="#fff"/><circle cx="774" cy="420" r="6" fill="#fff"/><path d="M724 300 L760 330 L796 300" fill="none" stroke="${LINE}" stroke-width="2"/>`) + `</g>`;
    d += `<g class="cl cl-scarf${hidc}">` + fx(`<rect x="798" y="304" width="24" height="70" rx="8" fill="var(--scarf)" ${ST}/><rect x="698" y="292" width="124" height="26" rx="13" fill="var(--scarf)" ${ST}/><path d="M803 352 h14 M803 362 h14" stroke="#fff" stroke-width="3"/>`) + `</g>`;
    d += `<g class="cl cl-hat${hidc}">` + fx(`<path d="M708 224 Q760 128 812 224Z" fill="var(--hat)" ${ST}/><rect x="698" y="208" width="124" height="24" rx="12" fill="#fff" ${ST}/><circle cx="760" cy="166" r="17" fill="#fff" ${ST}/>`) + `</g>`;
  }
  if (tiny) {
    d += fx(`<rect x="734" y="302" width="52" height="13" rx="6" fill="#8FC2A0"/><rect x="772" y="308" width="12" height="30" rx="5" fill="#8FC2A0"/>`);
    d += `<g class="tinyhat tap">` + fx(`<path d="M737 206 Q760 158 783 206Z" fill="#E0736F" ${ST}/><rect x="733" y="198" width="54" height="12" rx="6" fill="#fff"/><circle cx="760" cy="174" r="8" fill="#fff"/>`) + `</g>`;
  }
  return at(x, y, s, d, 760, 638);
}

// ---- Kleren als losse plaatjes (midden op 0,0) ----
const ITEM = {
  coat: c => `<path d="M-6 -66 q6 -12 12 0" fill="none" stroke="${LINE}" stroke-width="3"/><path d="M-30 -52 L-62 14 L-44 24 L-30 -6Z M30 -52 L62 14 L44 24 L30 -6Z" fill="${c}" ${ST}/><path d="M-32 -54 Q0 -44 32 -54 L44 58 Q0 66 -44 58Z" fill="${c}" ${ST}/><path d="M0 -48 V62" stroke="${LINE}" stroke-width="2"/><circle cx="9" cy="-22" r="4" fill="#fff"/><circle cx="9" cy="4" r="4" fill="#fff"/><circle cx="9" cy="30" r="4" fill="#fff"/>`,
  hat: c => `<path d="M-38 26 Q0 -66 38 26Z" fill="${c}" ${ST}/><rect x="-46" y="16" width="92" height="20" rx="10" fill="#fff" ${ST}/><circle cx="0" cy="-32" r="13" fill="#fff" ${ST}/>`,
  scarf: c => `<rect x="16" y="-4" width="22" height="56" rx="8" fill="${c}" ${ST}/><rect x="-48" y="-22" width="96" height="26" rx="13" fill="${c}" ${ST}/><path d="M21 34 h12 M21 43 h12" stroke="#fff" stroke-width="3"/>`,
  mit: c => `<circle cx="-40" cy="2" r="9" fill="${c}" ${ST}/><rect x="-36" y="-30" width="32" height="54" rx="15" fill="${c}" ${ST}/><rect x="-36" y="14" width="32" height="12" rx="5" fill="#fff" ${ST}/><circle cx="40" cy="2" r="9" fill="${c}" ${ST}/><rect x="4" y="-30" width="32" height="54" rx="15" fill="${c}" ${ST}/><rect x="4" y="14" width="32" height="12" rx="5" fill="#fff" ${ST}/>`,
  teddy: () => `<circle cx="-24" cy="-40" r="12" fill="#C9A27E" ${ST}/><circle cx="24" cy="-40" r="12" fill="#C9A27E" ${ST}/><ellipse cx="0" cy="24" rx="34" ry="36" fill="#C9A27E" ${ST}/><circle cx="0" cy="-22" r="30" fill="#C9A27E" ${ST}/><ellipse cx="0" cy="-14" rx="12" ry="9" fill="#F3E3CF"/><circle cx="-11" cy="-28" r="3.5" fill="${INK}"/><circle cx="11" cy="-28" r="3.5" fill="${INK}"/><circle cx="0" cy="-17" r="3.5" fill="${INK}"/><ellipse cx="0" cy="28" rx="18" ry="20" fill="#F3E3CF"/>`,
  globe: () => `<path d="M-34 34 h68 l8 26 h-84Z" fill="#B77B86" ${ST}/><circle cx="0" cy="-6" r="44" fill="#DCEBF5" ${ST}/><polygon points="-16,22 0,-22 16,22" fill="#9CC3AE"/><circle cx="-22" cy="-16" r="3" fill="#fff"/><circle cx="20" cy="-22" r="3" fill="#fff"/><circle cx="24" cy="6" r="3" fill="#fff"/><circle cx="-26" cy="10" r="3" fill="#fff"/>`,
  boots: () => `<path d="M-44 -40 h26 v62 h18 q10 0 10 14 v10 h-54Z" fill="#B79A86" ${ST}/><path d="M6 -40 h26 v62 h18 q10 0 10 14 v10 h-54Z" fill="#B79A86" ${ST}/><rect x="-46" y="-44" width="30" height="14" rx="6" fill="#fff" ${ST}/><rect x="4" y="-44" width="30" height="14" rx="6" fill="#fff" ${ST}/>`,
  brolly: () => `<path d="M0 -58 L0 44 q0 14 -12 14" fill="none" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/><path d="M-18 -50 Q0 -62 18 -50 L4 30 Q0 34 -4 30Z" fill="#C9B4D6" ${ST}/>`,
};
const item = (kind, col, x, y, s = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${extra}>${fx(ITEM[kind](col))}</g>`;
