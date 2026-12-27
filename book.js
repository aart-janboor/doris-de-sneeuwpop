// "Doris de sneeuwpop" - bedacht door Rosa
const shadow = (x, kind = 'day') => `<ellipse cx="${x - 25}" cy="632" rx="190" ry="18" fill="${LAND[kind][2]}"/>`;
const room = (wall = '#F7E6D6', floor = '#EBD5BD') => `<rect x="-600" y="-500" width="2300" height="1300" fill="${wall}"/>` + fx(`<path d="M-600 470 H1700 V1300 H-600Z" fill="${floor}" ${ST}/>`) + `<rect x="-616" y="-504" width="2300" height="959" fill="url(#wp)"/><path d="M-600 461 H1700" stroke="#fff" stroke-width="12" opacity=".8"/><path d="M-600 540H1700M-600 620H1700M-600 700H1700M-600 780H1700M-600 860H1700M-260 470V540M1400 470V540M-100 540V620M1250 540V620M-330 620V700M1450 620V700M300 700V780M900 700V780M180 470V540M620 470V540M990 470V540M400 540V620M830 540V620M130 620V700M560 620V700M1010 620V700" stroke="#B79A86" stroke-width="1.6" opacity=".35"/>`;
const T = (x, y, size, txt, fill = '#B5566A', extra = '', cls = '') => `<text class="svgt ${cls}" x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${txt}</text>`;
const spark = (x, y, s = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="tw" style="animation-delay:-${d}s" d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3Z" fill="#F6D98A"/></g>`;
const win = (x, y, kind = 'day') => fx(`<rect x="${x}" y="${y}" width="210" height="180" fill="${SKY[kind]}"/><path d="M${x} ${y + 130} q105 -34 210 0 v50 h-210Z" fill="#fff"/><polygon points="${x + 150},${y + 122} ${x + 168},${y + 62} ${x + 186},${y + 122}" fill="#9CC3AE"/><rect x="${x}" y="${y}" width="210" height="180" fill="none" stroke="#fff" stroke-width="12"/><path d="M${x + 105} ${y} v180 M${x} ${y + 90} h210" stroke="#fff" stroke-width="7"/><rect x="${x - 14}" y="${y + 178}" width="238" height="14" rx="5" fill="#fff" ${ST}/>`);
const garden = (kind, o = {}) => outdoor(kind, house(0, { glow: kind !== 'day' }) + tree(430, 442, .8) + tree(1075, 450, 1), o);
const COL = { coat: ['#8FB4DC', '#EBA9C0'], hat: ['#B9A2DB', '#F2CE6B'], scarf: ['#E0736F', '#8FC2A0'], mit: ['#F3B27A', '#8CC9C4'] };

const SCENES = [
{ // 0 kaft
  alt: 'Lily knuffelt sneeuwpop Doris in de sneeuw',
  svg: outdoor('eve', tree(1010, 446, 1.2) + tree(1085, 452, .9), { stars: 14 }) + snowballs([[1000, 656, 24], [1048, 658, 22], [1024, 624, 21]], 'eve') + shadow(760, 'eve') +
    `<g class="tap dz">${doris(760, 638, 1, { eyes: 'blink' })}</g>` + lily(600, 592, 1, { aR: [690, 452] }) + robin(912, 286) + flakes(40, 3),
  html: `<h1 class="title">Doris de<br>sneeuwpop</h1><p class="sub">Een verhaal van Rosa</p><p class="txt">Veeg naar links om te beginnen <svg class="arrow" viewBox="0 0 40 20" style="width:1.4em;vertical-align:-.1em" aria-hidden="true"><path d="M2 10h32M26 3l9 7-9 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></p>`,
  init(sc) { on(sc, '.dz', el => { wave(sc); burst(sc, 760, 250); pling(2); }); }
},
{ // 1 sneeuwballen
  alt: 'Lily rolt drie sneeuwballen in de tuin',
  svg: garden('day') + bumps('M120 706 q34 -16 68 0 M880 700 q26 -12 52 0') +
    [[790, 522, 116, -70, 20], [790, 372, 84, 150, 214], [790, 254, 60, 240, 368]].map((b, i) => `<g class="ball tap mv" style="transform:translate(${b[3]}px,${b[4]}px)">${fx(`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#fff" ${ST}/>`)}</g>`).join('') +
    lily(540, 600, .9, { eyes: 'open', aR: [672, 470] }) + robin(215, 184) + ring(720, 542, 60) + flakes(34, 5),
  text: 'Het sneeuwde! Lily rolde drie grote sneeuwballen. Eén… twee… drie! Help jij ze op elkaar te zetten?',
  init(sc) { let n = 0; const b = sc.querySelectorAll('.ball'); on(sc, '.ball', () => { if (n > 2) return; b[n].style.transform = 'translate(0px,0px)'; whoosh(); setTimeout(thump, 420); setTimeout(() => pling(n - 1), 450); n++; if (n === 3) setTimeout(() => { burst(sc, 790, 300, 14); chord(); }, 600); }); }
},
{ // 2 gezicht
  alt: 'Lily geeft de sneeuwpop een gezicht',
  svg: garden('day') + shadow(790) + `<g class="tap dz">${doris(790, 638, 1, { parts: true })}</g>` + lily(560, 600, .95, { eyes: 'open', aR: [684, 440] }) + robin(430, 316) + ring(790, 254, 70) + flakes(34, 8),
  text: 'Lily gaf de sneeuwpop twee oogjes, een wortelneus, een lachende mond, knoopjes en twee takken als armen. ‘Jij heet Doris,’ zei Lily.',
  init(sc) { let n = 0; on(sc, '.dz', () => { const p = sc.querySelector(`.part[data-p="${n}"]`); if (!p) { burst(sc, 790, 254); return; } p.classList.remove('hid'); p.classList.add('pop'); pling(n); n++; if (n === 5) setTimeout(() => { burst(sc, 790, 254, 14); chord(); }, 400); }); }
},
{ // 3 knuffel
  alt: 'Lily knuffelt Doris en Doris lacht terug',
  svg: garden('day') + snowballs([[1000, 656, 24], [1048, 658, 22], [1024, 624, 21], [934, 680, 15]]) + shadow(760) + spark(650, 190, 1.3, .3) + spark(868, 176, 1, 1.1) + spark(905, 420, 1.2, 1.7) + spark(690, 120, .9, .8) +
    `<g class="tap dz">${doris(760, 638, 1, { eyes: 'blink' })}</g>` + lily(600, 592, 1, { aR: [690, 452] }) + robin(912, 286) + ring(760, 254, 70) + flakes(34, 13),
  text: 'Lily gaf Doris een dikke, warme knuffel. ‘Jij bent de liefste sneeuwpop van de hele wereld!’ fluisterde ze. En toen… lachte Doris terug!',
  init(sc) { on(sc, '.dz', () => { wave(sc); sc.querySelector('.cheeks').classList.remove('hid'); burst(sc, 760, 250, 14); chord(); }); }
},
{ // 4 binnen
  alt: 'Lily kijkt binnen bij de kerstboom door het raam naar Doris',
  svg: room() + `<clipPath id="wclip"><rect x="600" y="120" width="320" height="280"/></clipPath><g clip-path="url(#wclip)"><rect x="600" y="120" width="320" height="280" fill="url(#skn)"/><path d="M600 345 Q760 312 920 338 V400 H600Z" fill="#DEE4F1"/>` +
    `<g class="shiver tap mini">${doris(770, 396, .42, { cold: true, mouth: 'wavy' })}</g>${robin(885, 344, .7)}${flakes(30, 21)}<g class="brr hid">${T(690, 200, 44, 'Brrr!', '#fff')}</g></g>` +
    fx(`<rect x="600" y="120" width="320" height="280" fill="none" stroke="#fff" stroke-width="14"/><path d="M760 120 V400 M600 260 H920" stroke="#fff" stroke-width="8"/><rect x="582" y="398" width="356" height="18" rx="6" fill="#fff" ${ST}/>` +
      `<path d="M570 100 H640 Q600 250 628 420 H570Z" fill="#E9B7B4" ${ST}/><path d="M950 100 H880 Q920 250 892 420 H950Z" fill="#E9B7B4" ${ST}/><rect x="556" y="92" width="408" height="14" rx="7" fill="${WOOD}"/>`) +
    `<g class="xmas tap lights on">${tree(210, 470, 2.1, { snow: false, col: '#8DBBA2' })}${star5(210, 150, 24)}` +
    `<path d="M196 196q16 12 30 4M168 268q44 22 86 4M146 318q66 26 130 2M126 396q86 30 170 2M108 452q104 26 206 0" fill="none" stroke="${LINE}" stroke-width="1.3" opacity=".6"/>` +
    [[200, 200], [222, 202], [176, 274], [210, 280], [246, 274], [156, 324], [192, 334], [232, 334], [268, 324], [138, 404], [176, 416], [214, 418], [252, 414], [286, 404], [122, 458], [166, 468], [212, 470], [256, 466], [300, 458]].map((p, i) => lamp(p[0], p[1], ['#FFD86B', '#FF9E8A', '#A9D6F7', '#F7A8C8'][i % 4], i)).join('') +
    [[226, 236, 12, 0, 'dots'], [186, 300, 13, 1, 'band'], [240, 300, 12, 2, 'zig'], [160, 368, 14, 3, 'dots'], [214, 376, 15, 0, 'zig'], [262, 366, 13, 1, 'stripe'], [140, 432, 15, 2, 'band'], [196, 444, 16, 3, 'stripe'], [250, 440, 15, 0, 'dots'], [292, 432, 13, 1, 'zig']].map(([x, y, r, ci, pt]) => bauble(x, y, r, ['#E0736F', '#F2CE6B', '#8FB4DC', '#EBA9C0'][ci], pt).replace(/v-34/, 'v-3')).join('') + `</g>` +
    fx(`<path d="M166 508H254L246 560H174Z" fill="#CFA882" ${ST}/><path d="M169 522H251M171 536H249M173 549H247M190 508l3 52M210 508v52M230 508l-3 52" stroke="${LINE}" stroke-width="1.3" opacity=".55"/><rect x="60" y="520" width="66" height="48" rx="3" fill="#8FB4DC" ${ST}/><rect x="88" y="520" width="10" height="48" fill="#fff" ${ST}/><path d="M93 520q-16 -16 -20 -3q2 9 20 3q16 -16 20 -3q-2 9 -20 3Z" fill="#fff" ${ST}/><rect x="292" y="532" width="54" height="38" rx="3" fill="#EBA9C0" ${ST}/><rect x="314" y="532" width="9" height="38" fill="#F2CE6B" ${ST}/><path d="M318 532q-14 -14 -18 -3q2 8 18 3q14 -14 18 -3q-2 8 -18 3Z" fill="#F2CE6B" ${ST}/>`) +
    lily(1005, 650, 1, { flip: true, indoor: true, eyes: 'open', mouth: 'o', aR: [672, 462], hold: `<rect x="664" y="430" width="28" height="30" rx="5" fill="#fff" ${ST}/><path d="M671 424 q5 -8 0 -15 M684 424 q5 -8 0 -15" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` }) + ring(210, 330, 60) + ring(770, 330, 50),
  text: '’s Avonds zat Lily lekker warm binnen, met een beker chocolademelk. Ze keek uit het raam. Maar… wat zag ze daar?', tstyle: 'top:79%;left:27%;width:52%',
  init(sc) { on(sc, '.xmas', el => { el.classList.toggle('on'); click(); if (el.classList.contains('on')) sparkle(); }); on(sc, '.mini', el => { const b = sc.querySelector('.brr'); b.classList.remove('hid'); again(b, 'pop'); brr(); }); }
},
{ // 5 brrr
  alt: 'Doris bibbert van de kou in de avond',
  svg: garden('eve', { stars: 10 }) + shadow(790, 'eve') +
    `<g fill="#fff" opacity=".8" class="smoke"><circle cx="700" cy="262" r="10"/><circle cx="672" cy="244" r="14"/><circle cx="638" cy="226" r="18"/></g>` +
    `<g class="shiver tap dz">${doris(790, 640, 1.05, { cold: true, mouth: 'wavy' })}</g><g class="brr hid">${T(600, 170, 100, 'BRRR!', '#fff', `stroke="${LINE}" stroke-width="2"`)}</g>` + robin(1075, 296) + ring(790, 250, 70) + flakes(44, 34),
  text: '‘Brrr-brrr-bibber!’ deed Doris. Wat had Doris het koud! En geen wonder: Doris had helemaal geen kleren aan.',
  init(sc) { on(sc, '.dz', el => { const b = sc.querySelector('.brr'); b.classList.remove('hid'); again(b, 'pop'); el.classList.add('big'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('big'), 3400); brr(); }); }
},
{ // 6 te klein
  alt: 'Lily geeft Doris haar eigen muts en sjaal, maar die zijn veel te klein',
  svg: garden('eve', { stars: 10 }) + shadow(790, 'eve') + `<g class="shiver dz">${doris(790, 638, 1, { cold: true, mouth: 'wavy', tiny: true })}</g>` +
    lily(560, 600, .95, { hat: false, scarf: false, eyes: 'open', mouth: 'o', aR: [684, 440] }) + robin(215, 184) + ring(790, 186, 44) + flakes(40, 55),
  text: 'Lily rende naar buiten. ‘Hier, mijn muts en mijn sjaal!’ Maar die waren veel te klein voor zo’n dikke sneeuwpop. Plop! Daar vloog de muts er alweer af.',
  init(sc) { on(sc, '.tinyhat', el => { again(el, 'plop'); plop(); whoosh(false); setTimeout(thump, 1000); }); }
},
{ // 7 spaarpot
  alt: 'Lily schudt haar spaarvarken leeg op tafel',
  svg: room() + fx(`<rect x="150" y="120" width="190" height="150" fill="#fff" ${ST}/><rect x="164" y="134" width="162" height="122" fill="#DCEBF5"/>`) + doris(245, 250, .24) + robin(310, 108, .9) +
    fx(`<rect x="690" y="452" width="22" height="160" fill="#C9A98B"/><rect x="1030" y="452" width="22" height="160" fill="#C9A98B"/><rect x="650" y="432" width="440" height="24" rx="6" fill="#D9B99B" ${ST}/>`) +
    `<g class="pig tap">` + fx(`<rect x="800" y="404" width="24" height="28" rx="6" fill="#EBA9B9" ${ST}/><rect x="900" y="404" width="24" height="28" rx="6" fill="#EBA9B9" ${ST}/><path d="M970 336 q22 -10 18 10 q-4 14 -16 4" fill="none" stroke="#EBA9B9" stroke-width="6" stroke-linecap="round"/>` +
      `<ellipse cx="860" cy="340" rx="112" ry="82" fill="#F2B8C6" ${ST}/><polygon points="792,282 806,244 832,274" fill="#EBA9B9" ${ST}/><ellipse cx="754" cy="350" rx="26" ry="22" fill="#F7CAD4" ${ST}/><circle cx="746" cy="350" r="3.5" fill="${INK}"/><circle cx="760" cy="350" r="3.5" fill="${INK}"/><circle cx="796" cy="318" r="5.5" fill="${INK}"/><circle cx="794.5" cy="316.5" r="1.8" fill="#fff"/><rect x="842" y="264" width="46" height="8" rx="4" fill="${INK}"/><circle cx="800" cy="350" r="12" fill="#E58FA6" opacity=".5"/>${[[880, 330], [920, 372], [856, 388], [930, 318]].map(([x, y]) => `<g fill="#fff" opacity=".85"><circle cx="${x - 6}" cy="${y}" r="4.5"/><circle cx="${x + 6}" cy="${y}" r="4.5"/><circle cx="${x}" cy="${y - 6}" r="4.5"/><circle cx="${x}" cy="${y + 6}" r="4.5"/></g><circle cx="${x}" cy="${y}" r="3.5" fill="#F2CE6B"/>`).join('')}<path d="M800 290l8 -22l12 14" fill="#F7CAD4"/>`) + `</g>` +
    `<g class="c hid">${fx(coin(725, 411, 20))}</g><g class="c hid">${fx(coin(680, 412, 20))}</g><g class="c hid">${fx(coin(1010, 411, 20))}</g>` +
    lily(585, 650, .95, { indoor: true, eyes: 'open', aR: [672, 470] }) + ring(860, 340, 80),
  text: '‘Ik koop warme kleren voor jou!’ zei Lily. Ze schudde haar spaarpot leeg. Rinkel-de-kinkel… Eén, twee, drie muntjes. Dat was lang niet genoeg.',
  init(sc) { let n = 0; const c = sc.querySelectorAll('.c'); on(sc, '.pig', el => { again(el, 'shake'); rattle(); if (n < 3) { c[n].classList.remove('hid'); c[n].classList.add('drop'); const k = n; setTimeout(() => coinDrop(k), 420); n++; } }); }
},
{ // 8 kerstballen poetsen
  alt: 'Lily poetst kerstballen aan een slinger',
  svg: room('#E3EEE8') + win(130, 120) + `<path d="M520 210 Q790 310 1070 210" stroke="#8DBBA2" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    [[590, 232], [690, 253], [790, 260], [890, 253], [990, 234]].map((p, i) => `<g class="bb tap" data-c="${['#E0736F', '#F2CE6B', '#8FB4DC', '#EBA9C0', '#B9A2DB'][i]}" data-x="${p[0]}" data-y="${p[1] + 84}">${bauble(p[0], p[1] + 84, 36, '', ['band', 'zig', 'dots', 'stripe', 'band'][i], true).replace(/v-34/, 'v-38')}</g>`).join('') +
    robin(1040, 206) + lily(725, 655, 1, { indoor: true, aR: [668, 356], hold: `<rect x="652" y="326" width="34" height="26" rx="6" fill="#fff" ${ST}/>` }) + reward(930, 612, 2) + ring(590, 314, 48),
  text: 'Lily ging een kerstbaantje zoeken. Bij buurvrouw Truus mocht ze alle kerstballen poetsen. Poets, poets, poets… tot ze blonken als sterren!',
  init(sc) { let n = 0; on(sc, '.bb', el => { if (el.dataset.done) { again(el, 'wig'); boop(); return; } el.dataset.done = 1; el.querySelector('.bf').style.fill = el.dataset.c; el.querySelectorAll('.sh,.bp').forEach(q => q.classList.remove('hid')); burst(sc, +el.dataset.x, +el.dataset.y, 6); squeak(); setTimeout(() => pling(n - 1), 200); n++; if (n === 5) pay(sc); }); }
},
{ // 9 kerstmarkt
  alt: 'Lily sjouwt kerstbomen naar de kraam op de kerstmarkt',
  svg: outdoor('day', tree(70, 440, .9) + tree(160, 446, .7) + fx(`<rect x="850" y="250" width="10" height="230" fill="${WOOD}"/><rect x="1060" y="250" width="10" height="230" fill="${WOOD}"/>` +
      [0, 1, 2, 3, 4].map(i => `<path d="M${830 + i * 52} 215 h52 v44 a26 14 0 0 1 -52 0Z" fill="${i % 2 ? '#fff' : '#E79A9A'}" ${ST}/>`).join('') + `<rect x="884" y="196" width="8" height="22" fill="${WOOD}"/><rect x="1028" y="196" width="8" height="22" fill="${WOOD}"/><rect x="842" y="138" width="236" height="64" rx="12" fill="#DDBE9E" ${ST}/><path d="M852 158q50 -6 100 0t116 -2M852 186q60 6 120 0t96 2" fill="none" stroke="#B79A86" stroke-width="1.4" opacity=".6"/><rect x="849" y="145" width="222" height="50" rx="8" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/><path d="M850 142q10 -12 24 -6q14 -10 30 -2q18 -9 34 0q16 -9 34 0q18 -8 32 0q16 -8 30 2q12 -4 20 6q-8 6 -18 3q-12 6 -24 0q-14 7 -28 0q-16 7 -32 0q-16 7 -32 0q-16 6 -30 0q-14 6 -24 0q-10 4 -16 -3Z" fill="#fff" ${ST}/>`) +
      T(960, 183, 29, 'KERSTBOMEN', '#6B4636', 'letter-spacing="2.5"') + fx(`<path d="M858 196q-14 -6 -12 -20q14 4 12 20ZM860 197q12 -10 26 -4q-10 12 -26 4Z" fill="#8DBBA2" ${ST}/><circle cx="858" cy="198" r="5" fill="#E0736F" ${ST}/><circle cx="866" cy="203" r="4.5" fill="#E0736F" ${ST}/><path d="M1062 196q14 -6 12 -20q-14 4 -12 20ZM1060 197q-12 -10 -26 -4q10 12 26 4Z" fill="#8DBBA2" ${ST}/><circle cx="1062" cy="198" r="5" fill="#E0736F" ${ST}/><circle cx="1054" cy="203" r="4.5" fill="#E0736F" ${ST}/>`) + robin(1010, 122)) +
    bumps('M150 700 q30 -14 60 0 M900 690 q26 -12 52 0') +
    [[620, 280], [700, 260], [780, 240]].map(([x, dx]) => `<g class="ct tap mv" data-dx="${dx}">${tree(x, 520, 1, { snow: false })}</g>`).join('') +
    lily(545, 650, .9, { aR: [676, 470] }) + reward(730, 655, 3) + ring(620, 440, 54) + flakes(30, 89),
  text: 'Op de kerstmarkt hielp Lily met kerstbomen sjouwen. Hup, hup, hup! Pff… wat waren die zwaar.',
  init(sc) { let n = 0; on(sc, '.ct', el => { if (el.dataset.done) return; el.dataset.done = 1; el.style.transform = `translate(${el.dataset.dx}px,-52px)`; whoosh(); setTimeout(thump, 500); n++; if (n === 3) setTimeout(() => pay(sc), 600); }); }
},
{ // 10 kerstkaarten
  alt: 'Lily brengt kerstkaarten rond bij drie huizen',
  svg: outdoor('day', `<g class="hs">${house(0, { lit: false })}</g><g class="hs">${house(330, { body: '#BFD3E6', roof: '#8C9AC8', door: '#E9A6A0', lit: false, wreath: false })}</g><g class="hs">${house(660, { body: '#F3DDA8', roof: '#C79A7A', door: '#9CB8D6', lit: false })}</g>` + robin(545, 184)) +
    [372, 702, 1032].map((x, i) => `<g class="mb tap" data-i="${i}"><rect class="card hid" x="${x - 15}" y="394" width="30" height="21" rx="2" fill="#fff" ${ST}/><g class="bx">` + fx(`<rect x="${x - 4}" y="452" width="8" height="52" fill="${WOOD}"/><rect x="${x - 27}" y="426" width="54" height="32" rx="9" fill="#E0736F" ${ST}/><path d="M${x - 14} 438 h28" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`) + `</g></g>`).join('') +
    lily(600, 655, .95, { aR: [678, 452], hold: `<rect x="668" y="420" width="32" height="22" rx="2" fill="#fff" ${ST}/><rect x="689" y="424" width="7" height="8" fill="#E0736F"/>` }) + reward(900, 625, 2) + ring(372, 440, 44) + flakes(30, 144),
  text: 'En Lily bracht kerstkaarten rond, in de hele straat. Klep! zei de ene brievenbus. Klep! zei de andere.', tstyle: 'top:72%',
  init(sc) { let n = 0; const hs = sc.querySelectorAll('.hs'); on(sc, '.mb', el => { if (el.dataset.done) { again(el.querySelector('.bx'), 'hop'); return; } el.dataset.done = 1; const c = el.querySelector('.card'); c.classList.remove('hid'); c.classList.add('drop'); setTimeout(() => { c.classList.add('hid'); again(el.querySelector('.bx'), 'hop'); klep(); hs[+el.dataset.i].querySelector('.win').style.fill = '#FBE3A4'; }, 600); pling(n); n++; if (n === 3) setTimeout(() => pay(sc), 900); }); }
},
{ // 11 tellen
  alt: 'Tien muntjes op tafel om te tellen',
  svg: room() + win(130, 110) + fx(`<rect x="545" y="480" width="22" height="130" fill="#C9A98B"/><rect x="925" y="480" width="22" height="130" fill="#C9A98B"/><rect x="520" y="300" width="450" height="190" rx="16" fill="#E3C7A8" ${ST}/>`) +
    Array.from({ length: 10 }, (_, i) => { const x = 575 + (i % 5) * 85, y = i < 5 ? 355 : 435; return `<g class="cn tap">${fx(`<circle class="cf fade" cx="${x}" cy="${y}" r="31" fill="#EBDDB4" ${ST}/><circle cx="${x}" cy="${y}" r="21" fill="none" stroke="#D9A93F" stroke-width="2.5"/>`)}${T(x, y + 11, 30, '', '#8A5A1E', '', 'num')}</g>`; }).join('') +
    T(745, 255, 120, '0', '#B5566A', '', 'cnt') + robin(545, 290, .9) + lily(1035, 650, .9, { flip: true, indoor: true }) + ring(575, 355, 44),
  text: 'Thuis legde Lily al haar muntjes op tafel. Tel je mee? Tik ze één voor één aan.',
  init(sc) { let n = 0; on(sc, '.cn', el => { if (el.dataset.done) return; el.dataset.done = 1; n++; el.querySelector('.cf').style.fill = '#F2CE6B'; el.querySelector('.num').textContent = n; again(el, 'hop'); const c = sc.querySelector('.cnt'); c.textContent = n === 10 ? '10!' : n; pling(n - 1); if (n === 10) setTimeout(() => { burst(sc, 745, 215, 16); chord(); }, 300); }); }
},
{ // 12 naar de winkel
  alt: 'Lily rent door de sneeuw naar de winkel van meneer Wim',
  svg: outdoor('eve', `<circle class="lglow hid fade" cx="560" cy="234" r="95" fill="url(#gl)"/>` + fx(`<rect x="556" y="250" width="8" height="220" fill="${LINE}"/>`) + `<g class="lamp tap">${fx(`<rect class="lf fade" x="543" y="212" width="34" height="42" rx="7" fill="#DDE4F1" ${ST}/><path d="M538 212 h44 l-8 -14 h-28Z" fill="${LINE}"/>`)}<circle cx="560" cy="234" r="40" fill="transparent"/></g>` +
      fx(`<rect x="620" y="170" width="440" height="310" fill="#E8D5E0" ${ST}/><rect x="604" y="150" width="472" height="26" rx="6" fill="#B77B86" ${ST}/><path d="M656 240V200Q656 186 670 186H752Q840 118 928 186H1010Q1024 186 1024 200V240Z" fill="#FDF3E3" ${ST}/><path d="M664 233V202Q664 194 672 194H756Q840 130 924 194H1008Q1016 194 1016 202V233Z" fill="none" stroke="#B5566A" stroke-width="1.6" opacity=".6"/>` +
        [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${640 + i * 50} 244 h50 v22 a25 12 0 0 1 -50 0Z" fill="${i % 2 ? '#fff' : '#9CB8D6'}" ${ST}/>`).join('') +
        `<rect x="650" y="296" width="212" height="150" rx="4" fill="#FBE3A4" ${ST}/><rect x="900" y="296" width="110" height="190" fill="#FBE3A4" ${ST}/>`) + `<path d="M664 190Q670 180 684 184Q700 176 718 184Q736 178 752 184Q840 114 928 184Q946 178 962 184Q982 176 998 184Q1012 180 1018 190" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>` + T(840, 186, 30, 'Wim’s', '#B5566A') + T(840, 226, 31, 'WINTERWINKEL', INK, 'letter-spacing="3"') +
      [[690, 214], [990, 214]].map(([x, y]) => `<path d="M${x} ${y - 13}v26M${x - 11} ${y - 6.5}l22 13M${x - 11} ${y + 6.5}l22 -13M${x - 4} ${y - 11}l4 4l4 -4M${x - 4} ${y + 11}l4 -4l4 4" fill="none" stroke="#8FB4DC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`).join('') +
      item('coat', '#8FB4DC', 712, 376, .72) + item('hat', '#B9A2DB', 806, 348, .55) + item('scarf', '#E0736F', 806, 406, .5) +
      `<g class="door tap" style="transform-origin:900px 390px">${fx(`<rect x="900" y="296" width="110" height="190" fill="#9CB8D6" ${ST}/><rect x="918" y="314" width="74" height="70" rx="4" fill="#DCEBF5" ${ST}/><circle cx="996" cy="404" r="5" fill="#F2CE6B"/>`)}</g><g class="bell">${fx(`<path d="M946 290 q9 -22 18 0Z" fill="#F2CE6B" ${ST}/>`)}</g>` + robin(1030, 138), { stars: 10 }) +
    bumps('M150 700 q30 -14 60 0 M930 690 q26 -12 52 0', 'eve') + `<g class="walk">${lily(600, 655, .95, { aR: [688, 468] })}</g>` + ring(955, 380, 50) + flakes(40, 233),
  text: 'Met tien muntjes in haar zak rende Lily door de sneeuw. Helemaal naar de winkel van meneer Wim. Ting-a-ling! deed de bel.',
  init(sc) { on(sc, '.door', el => { el.classList.toggle('open'); again(sc.querySelector('.bell'), 'shake'); shopBell(); }); on(sc, '.lamp', el => { sc.querySelector('.lglow').classList.toggle('hid'); const f = el.querySelector('.lf'); f.style.fill = f.style.fill ? '' : '#FBE3A4'; click(); tone(880, .5, 'sine', .04, .03); }); }
},
{ // 13 in de winkel
  alt: 'De winkel vol warme kleren, met een mandje',
  svg: room('#E4EDF2', '#EAD9C4') + fx(`<rect x="40" y="84" width="1020" height="356" fill="#F6F2EA" ${ST}/><rect x="40" y="236" width="1020" height="14" fill="#D9B99B" ${ST}/><rect x="40" y="426" width="1020" height="14" fill="#D9B99B" ${ST}/>`) +
    [['hat', 0, 120, 198], ['hat', 1, 250, 198], ['teddy', 0, 395, 180, .88], ['scarf', 0, 535, 184], ['scarf', 1, 675, 184], ['globe', 0, 815, 186, .82], ['brolly', 0, 985, 176, .95],
     ['coat', 0, 130, 362], ['coat', 1, 290, 362], ['mit', 0, 455, 398], ['mit', 1, 600, 398], ['boots', 0, 770, 380, .9], ['teddy', 0, 0, 0, 0]].filter(a => a[4] !== 0).map(([k, i, x, y, s = 1]) =>
      `<g class="it tap" data-k="${COL[k] ? k : ''}" data-c="${COL[k] ? COL[k][i] : ''}">${item(k, COL[k] ? COL[k][i] : '', x, y, s)}<circle cx="${x}" cy="${y}" r="62" fill="transparent"/></g>`).join('') + robin(905, 222) +
    fx(`<path d="M772 566 Q850 470 928 566" fill="none" stroke="${WOOD}" stroke-width="9"/><path d="M738 560 H962 L942 672 H758Z" fill="#D9B99B" ${ST}/>`) +
    `<g class="slot hid" data-k="coat">${item('coat', 'var(--coat)', 792, 548, .62)}</g><g class="slot hid" data-k="hat">${item('hat', 'var(--hat)', 852, 546, .6)}</g><g class="slot hid" data-k="scarf">${item('scarf', 'var(--scarf)', 902, 560, .6)}</g><g class="slot hid" data-k="mit">${item('mit', 'var(--mit)', 936, 572, .5)}</g>` +
    fx(`<path d="M744 592 H956 L942 672 H758Z" fill="#E3C7A8" ${ST}/><path d="M750 618 H950 M755 644 H946 M800 592 V672 M850 592 V672 M900 592 V672" stroke="${WOOD}" stroke-width="2" fill="none"/>`) +
    `<g class="alles hid">${T(850, 706, 27, 'Alles zit in het mandje!')}</g>` + lily(630, 692, .85, { eyes: 'open', aR: [684, 468] }) + ring(130, 362, 60),
  text: 'Wat een mooie winkel! Wat heeft Doris nodig? Een jas, een muts, een sjaal en wanten. Kies jij ze uit? Tik ze in het mandje!', tstyle: 'top:70%',
  init(sc) { const got = {}; on(sc, '.it', el => { const k = el.dataset.k; if (!k) { again(el, 'wig'); boop(); return; } sc.querySelectorAll(`.it[data-k="${k}"]`).forEach(o => o.classList.toggle('picked', o === el)); document.documentElement.style.setProperty('--' + k, el.dataset.c); const s = sc.querySelector(`.slot[data-k="${k}"]`); s.classList.remove('hid'); again(s.firstElementChild.firstElementChild, 'pop'); pling(Object.keys(got).length); got[k] = 1; if (Object.keys(got).length === 4 && !got.done) { got.done = 1; sc.querySelector('.alles').classList.remove('hid'); burst(sc, 850, 540, 14); chord(); } }); }
},
{ // 14 kassa
  alt: 'Lily bij de kassa van meneer Wim',
  svg: room('#E4EDF2', '#EAD9C4') + fx(`<rect x="40" y="84" width="1020" height="130" fill="#F6F2EA" ${ST}/><rect x="40" y="204" width="1020" height="14" fill="#D9B99B" ${ST}/>`) + item('hat', '#F2CE6B', 130, 172, .8) + item('teddy', '', 290, 160, .75) + item('globe', '', 470, 162, .7) + item('boots', '', 1000, 164, .75) + robin(600, 190) +
    `<g class="wim tap">` + at(800, 430, 1, fx(
      `<path d="M-58 -104 L-86 -30" stroke="#8FA9C4" stroke-width="27" stroke-linecap="round"/><path d="M-93 -40l14 5" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="-88" cy="-18" r="13" fill="#FAD9C0" ${ST}/>` +
      `<path d="M58 -104 L102 -148" stroke="#8FA9C4" stroke-width="27" stroke-linecap="round"/><path d="M92 -152l14 12" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="99" cy="-168" r="7" fill="#FAD9C0" ${ST}/><circle cx="111" cy="-158" r="15" fill="#FAD9C0" ${ST}/>` +
      `<path d="M-74 0 L-64 -116 Q-40 -140 0 -142 Q40 -140 64 -116 L74 0Z" fill="#8FA9C4" ${ST}/><path d="M-60 -60q8 6 14 0M48 -70q8 6 14 0M-66 -20q6 5 12 0" fill="none" stroke="${LINE}" stroke-width="1.5" opacity=".5" stroke-linecap="round"/>` +
      `<path d="M-24 -139 L0 -98 L24 -139 Q0 -146 -24 -139Z" fill="#fff" ${ST}/><path d="M-3 -126 L-20 -136 V-116Z M3 -126 L20 -136 V-116Z" fill="#E0736F" ${ST}/><circle cx="0" cy="-126" r="5" fill="#E0736F" ${ST}/>` +
      `<path d="M-34 -92 L-46 -128 M34 -92 L46 -128" stroke="#FDF3E3" stroke-width="7" stroke-linecap="round"/><path d="M-36 -94 H36 V2 H-36Z" fill="#FDF3E3" ${ST}/><path d="M-22 -52 H22 V-22 Q0 -14 -22 -22Z" fill="none" stroke="${LINE}" stroke-width="1.6" opacity=".7"/><path d="M10 -52 v-14" stroke="#F2CE6B" stroke-width="5" stroke-linecap="round"/><path d="M10 -68 l-2.5 5 h5Z" fill="${INK}"/>` +
      `<path d="M0 -84v16M-7 -80l14 8M-7 -72l14 -8" stroke="#8FB4DC" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="-49" cy="-184" r="10" fill="#FAD9C0" ${ST}/><circle cx="49" cy="-184" r="10" fill="#FAD9C0" ${ST}/><circle cx="0" cy="-186" r="50" fill="#FAD9C0" ${ST}/><path d="M-22 -226q20 -10 40 -2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>` +
      [[-40, -216, 10], [-49, -204, 10], [-53, -193, 8], [40, -216, 10], [49, -204, 10], [53, -193, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#DCDFE7" ${ST}/>`).join('') + [[-40, -216, 9], [-49, -204, 9], [40, -216, 9], [49, -204, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#DCDFE7"/>`).join('') +
      `<circle cx="-34" cy="-168" r="9" fill="#F0A0A0" opacity=".55"/><circle cx="34" cy="-168" r="9" fill="#F0A0A0" opacity=".55"/>` +
      `<path d="M-31 -211q11 -8 22 -2M31 -211q-11 -8 -22 -2" fill="none" stroke="#C3C7D2" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-19" cy="-192" r="14" fill="#fff" fill-opacity=".6" stroke="${INK}" stroke-width="2.4"/><circle cx="19" cy="-192" r="14" fill="#fff" fill-opacity=".6" stroke="${INK}" stroke-width="2.4"/><path d="M-5 -193q5 -4 10 0M-33 -193l-12 4M33 -193l12 4" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
      `<path d="M-25 -191q6 -7 12 0M13 -191q6 -7 12 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
      `<ellipse cx="0" cy="-177" rx="9" ry="7.5" fill="#F3BFA6" ${ST}/>` +
      `<path d="M-12 -152q12 10 24 0" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M-36 -163 Q-20 -180 0 -168 Q20 -180 36 -163 Q32 -149 15 -155 Q6 -157 0 -162 Q-6 -157 -15 -155 Q-32 -149 -36 -163Z" fill="#DCDFE7" ${ST}/><path d="M-22 -165q8 -4 14 0M22 -165q-8 -4 -14 0" fill="none" stroke="${LINE}" stroke-width="1.3" opacity=".5" stroke-linecap="round"/>`)) + `</g>` +
    `<g class="gift hid"><g>${item('mit', 'var(--mit)', 966, 262, .8)}${fx(`<path d="M966 290q-16 -14 -20 -2q2 9 20 2q16 -14 20 -2q-2 9 -20 2Z" fill="#E0736F" ${ST}/><circle cx="966" cy="290" r="4.5" fill="#E0736F" ${ST}/>`)}</g></g>` +
    fx(`<rect x="640" y="436" width="500" height="240" fill="#D9B99B" ${ST}/><rect x="626" y="418" width="520" height="26" rx="6" fill="#E3C7A8" ${ST}/><path d="M668 418 V346 H742 V418Z" fill="#F3E3CF" ${ST}/><path d="M760 446V676M880 446V676M1000 446V676" stroke="${LINE}" stroke-width="1.5" opacity=".4"/><path d="M660 470q50 34 100 0t120 0t120 0t120 0" fill="none" stroke="#8DBBA2" stroke-width="6" stroke-linecap="round"/>${[760, 880, 1000].map(x => `<circle cx="${x - 5}" cy="474" r="5" fill="#E0736F" ${ST}/><circle cx="${x + 5}" cy="474" r="5" fill="#E0736F" ${ST}/>`).join('')}`) + item('hat', 'var(--hat)', 705, 338, .42) +
    `<g class="reg tap">` + fx(`<rect x="930" y="352" width="124" height="66" rx="8" fill="#C9B4D6" ${ST}/><rect x="948" y="314" width="88" height="40" rx="6" fill="#F6F2EA" ${ST}/><g class="drawer"><rect x="936" y="398" width="112" height="18" rx="4" fill="#B9A2DB" ${ST}/></g>` + [0, 1, 2, 3].map(i => `<circle cx="${954 + i * 26}" cy="376" r="8" fill="#fff" ${ST}/>`).join('')) + T(992, 344, 28, '11', INK) + `</g>` +
    lily(585, 660, .9, { eyes: 'open', mouth: 'o', aR: [672, 468] }) + ring(800, 244, 70),
  text: '‘Dat is elf muntjes,’ zei meneer Wim. O jee! Lily had er maar tien. ‘Weet je wat?’ zei meneer Wim. ‘Het is bijna Kerstmis. De wanten krijg je van mij cadeau!’', tcls: 'sm', tstyle: 'top:67%;width:40%',
  init(sc) { on(sc, '.wim', () => { const g = sc.querySelector('.gift'); g.classList.remove('hid'); again(g.firstElementChild, 'pop'); burst(sc, 966, 262, 14); chord(); }); on(sc, '.reg', el => { el.querySelector('.drawer').classList.toggle('open'); kaching(); }); }
},
{ // 15 aankleden
  alt: 'Lily kleedt Doris aan met de nieuwe warme kleren',
  svg: garden('eve', { stars: 10 }) + shadow(790, 'eve') + `<g class="shiver dz">${doris(790, 638, 1, { wear: 'dress' })}</g>` +
    ['coat', 'scarf', 'hat', 'mit'].map((k, i) => `<g class="bd tap" data-k="${k}"><circle cx="${590 + i * 124}" cy="78" r="54" fill="#fff" opacity=".92" ${ST}/>${item(k, `var(--${k})`, 590 + i * 124, k === 'coat' ? 80 : k === 'hat' ? 86 : 74, k === 'coat' ? .62 : .7)}</g>`).join('') +
    lily(560, 600, .95, { aR: [684, 440] }) + robin(215, 184) + ring(590, 78, 60) + flakes(40, 377),
  text: 'Lily rende terug naar huis. ‘Kijk eens, Doris!’ Eerst de jas. Toen de sjaal. Toen de muts. En als laatste… de wanten. Help jij met aankleden?',
  init(sc) { let n = 0; on(sc, '.bd', el => { el.classList.add('hid'); sc.querySelectorAll('.cl-' + el.dataset.k).forEach(c => { c.classList.remove('hid'); again(c, 'pop'); }); pling(n); n++; if (n === 4) { sc.querySelector('.dz').classList.remove('shiver'); sc.querySelector('.cheeks').classList.remove('hid'); setTimeout(() => { burst(sc, 790, 250, 16); chord(); }, 400); } }); }
},
{ // 16 slot
  alt: 'Doris, warm aangekleed, geeft Lily een sneeuwknuffel onder de sterren',
  svg: garden('night', { stars: 24, tapStars: true, moon: true }) + snowballs([[1000, 656, 24], [1048, 658, 22], [1024, 624, 21]], 'night') + shadow(760, 'night') +
    `<g class="tap dz">${doris(760, 638, 1, { eyes: 'blink', wear: 'all', cheeks: true })}</g>` + lily(600, 592, 1, { aR: [690, 452] }) + robin(1075, 296) + flakes(44, 610),
  text: '‘Dank je wel, lieve Lily,’ zei Doris. ‘Nu heb ik het heerlijk warm.’ En Doris gaf Lily de dikste, zachtste sneeuwknuffel van de hele wereld. <em>Einde</em>',
  init(sc) { on(sc, '.dz', () => { wave(sc); burst(sc, 760, 250, 16); chord(); }); let n = 0; on(sc, '.star', (el, e) => { const p = pt(sc, e); burst(sc, p.x, p.y, 6); bell(NOTES[n++ % 10] * 2, .9, .07); }); }
}];

// ---------- motor ----------
const book = document.getElementById('book');
function on(sc, sel, fn) { sc.querySelectorAll(sel).forEach(el => el.addEventListener('click', e => { e.stopPropagation(); sc.classList.add('touched'); fn(el, e); })); }
function again(el, cls) { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); }
function pt(sc, e) { const svg = sc.querySelector('svg'), r = svg.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 1100, y: (e.clientY - r.top) / r.height * 720 }; }
function wave(sc) { const a = sc.querySelector('.armR'); if (a) again(a, 'wave'); }
function burst(sc, x, y, n = 10) {
  const svg = sc.querySelector('svg'), NS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < n; i++) {
    const a = Math.PI * 2 * i / n + Math.random(), d = 70 + Math.random() * 90, p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${x} ${y - 13} l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4Z`); p.setAttribute('fill', ['#F6D98A', '#fff', '#F0A0A0', '#9CC3AE'][i % 4]);
    p.setAttribute('class', 'spk'); p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d + 'px');
    svg.appendChild(p); setTimeout(() => p.remove(), 900);
  }
}
function pay(sc) { const r = sc.querySelector('.reward'); r.classList.remove('hid'); again(r.firstElementChild, 'pop'); coinDrop(0); setTimeout(() => coinDrop(2), 140); }
// ---------- geluid (alles gemaakt met Web Audio, geen bestanden) ----------
let ac, bus;
function out() { // uitgang met een zacht echootje, zodat het minder kaal klinkt
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    bus = ac.createGain(); bus.gain.value = .9; bus.connect(ac.destination);
    const dl = ac.createDelay(.5), fb = ac.createGain(), wet = ac.createGain(), lp = ac.createBiquadFilter();
    dl.delayTime.value = .13; fb.gain.value = .28; wet.gain.value = .22; lp.type = 'lowpass'; lp.frequency.value = 2600;
    bus.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return bus;
}
const safe = fn => (...a) => { try { fn(...a); } catch (e) { } };
// losse toon met eigen omhullende; f2 = glijdt naar die toonhoogte
const tone = safe((f, d = .18, type = 'sine', v = .12, when = 0, f2 = 0) => {
  const dst = out(), t = ac.currentTime + when, osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(f, t); if (f2) osc.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + d);
  osc.connect(g).connect(dst); osc.start(t); osc.stop(t + d + .03);
});
// klokkenspel: grondtoon met twee korte boventonen
const bell = safe((f, d = .7, v = .13, when = 0) => { [[1, 1, 1], [2.76, .32, .45], [5.4, .12, .22]].forEach(([m, a, k]) => tone(f * m, d * k, 'sine', v * a, when)); });
// ruis door een filter (wind, tikjes, geritsel)
const noise = safe((d, o = {}) => {
  const dst = out(), t = ac.currentTime + (o.when || 0), len = Math.ceil(ac.sampleRate * d), buf = ac.createBuffer(1, len, ac.sampleRate), ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
  const n = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = buf;
  fl.type = o.type || 'bandpass'; fl.Q.value = o.q || 1; fl.frequency.setValueAtTime(o.f || 1000, t); if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .1, t + (o.att || .01)); g.gain.exponentialRampToValueAtTime(.0005, t + d);
  n.connect(fl).connect(g).connect(dst); n.start(t);
});
const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
const pling = (i = 0) => bell(NOTES[i % NOTES.length], .8, .13);
const chord = () => { [523, 659, 784, 1047, 1319].forEach((f, i) => bell(f, 1.1, .1, i * .085)); [2093, 2637, 3136].forEach((f, i) => tone(f, .25, 'sine', .03, .45 + i * .06)); };
const sparkle = () => [1568, 2093, 1760, 2637].forEach((f, i) => tone(f, .16, 'sine', .045, i * .045));
const whoosh = (up = true) => noise(.4, { f: up ? 300 : 1400, f2: up ? 1500 : 350, q: .9, v: .09, att: .12 });
const thump = () => { tone(150, .16, 'sine', .22, 0, 60); noise(.09, { type: 'lowpass', f: 500, v: .09 }); };
const plop = () => { tone(260, .09, 'sine', .2, 0, 760); tone(520, .16, 'sine', .1, .08, 300); };
const boop = () => { tone(300, .1, 'sine', .1, 0, 220); tone(240, .12, 'sine', .08, .09, 180); };
const klep = () => { noise(.05, { type: 'lowpass', f: 900, v: .22 }); tone(190, .07, 'triangle', .14, 0, 110); noise(.04, { type: 'highpass', f: 2500, v: .05, when: .045 }); };
const click = () => noise(.025, { type: 'highpass', f: 3000, v: .12 });
const squeak = () => { tone(1300, .09, 'sine', .05, 0, 2100); tone(1500, .09, 'sine', .05, .1, 2400); };
const rattle = () => { for (let i = 0; i < 7; i++) { noise(.03, { f: 4200 + Math.random() * 2500, q: 6, v: .09, when: i * .055 + Math.random() * .02 }); tone(2600 + Math.random() * 1400, .05, 'sine', .03, i * .055); } };
const coinDrop = (i = 0) => { bell(2093 + i * 180, .5, .08); tone(3136 + i * 120, .3, 'sine', .04, .05); noise(.02, { type: 'highpass', f: 5000, v: .06 }); };
const kaching = () => { click(); noise(.12, { f: 3500, q: 3, v: .05, when: .03 }); bell(1976, .5, .1, .08); bell(2637, .9, .11, .17); };
const shopBell = () => [0, .22, .5].forEach((w, i) => { [[1, 1], [2.4, .4], [3.95, .2], [5.9, .1]].forEach(([m, a]) => tone((i === 1 ? 1568 : 1318) * m, 1.1 / m + .2, 'sine', .09 * a, w)); });
const chirp = () => [0, .11, .24].forEach((w, i) => { tone(2500 + i * 250, .07, 'sine', .07, w, 3600 + i * 200); tone(3600, .05, 'sine', .04, w + .06, 2800); });
const brrSynth = safe(() => { // bibberend "brrr": trillende stem, klappertanden en een vlaagje wind
  const dst = out(), t = ac.currentTime, o = ac.createOscillator(), f = ac.createBiquadFilter(), trem = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), env = ac.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(215, t); o.frequency.linearRampToValueAtTime(150, t + .95);
  f.type = 'lowpass'; f.frequency.value = 700; f.Q.value = 3;
  trem.gain.value = .5; lfo.type = 'sine'; lfo.frequency.setValueAtTime(21, t); lfo.frequency.linearRampToValueAtTime(27, t + .9); lg.gain.value = .5; lfo.connect(lg).connect(trem.gain);
  env.gain.setValueAtTime(.0001, t); env.gain.exponentialRampToValueAtTime(.24, t + .07); env.gain.setValueAtTime(.24, t + .7); env.gain.exponentialRampToValueAtTime(.001, t + 1.05);
  o.connect(f).connect(trem).connect(env).connect(dst); o.start(t); lfo.start(t); o.stop(t + 1.1); lfo.stop(t + 1.1);
  noise(1.3, { f: 400, f2: 900, q: 1.2, v: .07, att: .4 });
  for (let i = 0; i < 9; i++) tone(i % 2 ? 2300 : 1700, .022, 'square', .035, .25 + i * .075);
});

// opname van Rosa ("brr, brr, bibber"); valt terug op het nagemaakte geluid als laden niet lukt
let brrBuf = null, brrData = null, brrSrc = null;
fetch('brr.mp3').then(r => r.arrayBuffer()).then(d => { brrData = d; }).catch(() => { });
const brr = safe(() => {
  const dst = out();
  if (!brrBuf && brrData) { const d = brrData; brrData = null; ac.decodeAudioData(d, buf => { brrBuf = buf; brr(); }, () => brrSynth()); return; }
  if (!brrBuf) { brrSynth(); return; }
  if (brrSrc) try { brrSrc.stop(); } catch (e) { }
  const g = ac.createGain(); g.gain.value = 1; brrSrc = ac.createBufferSource(); brrSrc.buffer = brrBuf; brrSrc.connect(g).connect(dst); brrSrc.start();
});

SCENES.forEach((s, i) => {
  const pg = document.createElement('section'); pg.className = 'page'; pg.setAttribute('aria-label', i ? 'Bladzijde ' + i : 'Kaft');
  const svg = s.svg.replace(/fill="(var\([^"]+\))"/g, 'style="fill:$1"');
  pg.innerHTML = `<div class="scene"><svg viewBox="0 0 1100 720" role="img" aria-label="${s.alt}">${svg}</svg>${s.html || ''}${s.text ? `<p class="txt ${s.tcls || ''}" style="${s.tstyle || ''}">${s.text}</p>` : ''}${i ? `<span class="pn">${i}</span>` : ''}</div>`;
  book.appendChild(pg); const sc = pg.querySelector('.scene');
  s.init && s.init(sc);
  if (i === SCENES.length - 1) { // helemaal opnieuw beginnen: alles terug naar het begin
    const again = document.createElement('button'); again.className = 'restart'; again.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg> Begin opnieuw';
    again.addEventListener('click', () => { history.replaceState(null, '', location.pathname); location.reload(); });
    pg.appendChild(again);
  }
  on(sc, '.robin', el => { again(el, 'hop'); chirp(); });
});
const root = document.documentElement; for (const k in COL) root.style.setProperty('--' + k, COL[k][0]);

const pages = [...book.children], prev = document.getElementById('prev'), next = document.getElementById('next');
let cur = 0;
const io = new IntersectionObserver(es => es.forEach(e => { e.target.classList.toggle('active', e.isIntersecting); if (e.isIntersecting) { cur = pages.indexOf(e.target); prev.disabled = cur === 0; next.disabled = cur === pages.length - 1; try { history.replaceState(null, '', '#' + cur); } catch (x) { } } }), { root: book, threshold: .6 });
pages.forEach(p => io.observe(p));
const go = d => pages[Math.max(0, Math.min(pages.length - 1, cur + d))].scrollIntoView({ behavior: 'smooth', inline: 'start' });
prev.onclick = () => go(-1); next.onclick = () => go(1);
addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === ' ') go(1); if (e.key === 'ArrowLeft') go(-1); });
const start = +location.hash.slice(1); if (start > 0 && pages[start]) pages[start].scrollIntoView({ inline: 'start' });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
