/* realism.js v2 — load AFTER the main <script>, just before </body>:
   <script src="realism.js"></script>
   Photoreal-style table, porcelain plates, polished cutlery, crystal glass,
   linen napkins, standards layout, and NO blueprint guide marks. */
(function () {
'use strict';

const css = `
/* ---- hide every blueprint mark (snapping still works) ---- */
.guide[data-type],.guide[data-type].filled,.guide[data-type].snap-active{
  border:none!important;background:transparent!important;box-shadow:none!important;}
.guide.cruet-guide[data-type]{border:none!important;background:transparent!important;}
.cruet-lbl,.guide-lbl{display:none!important;}
#center-zone{border:none!important;color:transparent!important;}
/* soft glow ONLY while dragging near the right spot — delete next line to remove */
.guide[data-type].snap-active{background:radial-gradient(circle,rgba(255,255,255,.55),transparent 70%)!important;}

/* ---- tablecloth: white linen, weave, folds, vignette ---- */
#table{
  background:
    linear-gradient(115deg,transparent 30%,rgba(0,0,0,.035) 31%,transparent 36%),
    linear-gradient(65deg,transparent 58%,rgba(0,0,0,.03) 59%,transparent 64%),
    repeating-linear-gradient(0deg,rgba(110,95,70,.06) 0 1px,transparent 1px 3px),
    repeating-linear-gradient(90deg,rgba(110,95,70,.06) 0 1px,transparent 1px 3px),
    radial-gradient(ellipse at 50% 38%,#fffdf9 0%,#f1eadd 70%,#ded3c0 100%);
  border-radius:18px;box-shadow:0 22px 55px rgba(0,0,0,.55),inset 0 0 90px rgba(80,60,30,.22);
}
.runner-h{background:linear-gradient(180deg,#3a4b78,#232f52 50%,#3a4b78);
  box-shadow:0 3px 6px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.18);}
.runner-v{background:linear-gradient(90deg,#3a4b78,#232f52 50%,#3a4b78);
  box-shadow:3px 0 6px rgba(0,0,0,.28),inset 1px 0 0 rgba(255,255,255,.18);}

/* ---- porcelain service plate ---- */
.plate{position:absolute;width:104px;height:104px;border-radius:50%;z-index:1;pointer-events:none;
  background:
    radial-gradient(circle at 38% 30%,rgba(255,255,255,.95),transparent 45%),
    radial-gradient(circle,#f7f4ee 0 46%,#e4ddd0 47% 49%,#fdfcf9 50% 76%,#dcd4c5 77% 79%,#faf8f4 80%);
  box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 4px rgba(201,168,76,.75),
    inset -4px -6px 10px rgba(120,100,70,.22),
    0 2px 3px rgba(0,0,0,.35),4px 9px 14px rgba(0,0,0,.26);}

/* ---- contact shadows on placed items ---- */
.item.placed svg{filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.45)) drop-shadow(3px 6px 5px rgba(0,0,0,.2));}

/* ---- tray: items keep full size ---- */
.item,.nap-card{flex:0 0 auto!important;}
@media(min-width:769px){
  #tray{flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:22px 26px;padding:6px 4px;}
  #tray-section{overflow:visible;}
  #tray .item{margin:2px;}
}

/* ---- side station ---- */
#tray.station{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:stretch;padding:14px;min-height:0;
  border-radius:14px;border:1px solid #7a5230;
  background:repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 2px,transparent 2px 9px),linear-gradient(180deg,#5d3b21,#3b2413 60%,#2c1a0d);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.12),inset 0 -8px 18px rgba(0,0,0,.5),0 14px 30px rgba(0,0,0,.5);}
.unit{background:linear-gradient(180deg,#4d2f19,#34200f);border:1px solid #1d1008;border-radius:10px;padding:8px 10px 10px;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 3px 6px rgba(0,0,0,.4);}
.unit.wide{flex:1 1 100%;}
.unit-lbl{font:700 10px Lato,sans-serif;letter-spacing:3px;text-transform:uppercase;color:#2b1a0b;
  background:linear-gradient(180deg,#ecd382,#b88e30);border-radius:3px;padding:2px 10px;margin:0 auto 8px;width:max-content;
  box-shadow:0 1px 2px rgba(0,0,0,.5);}
.bin{display:flex;gap:10px;align-items:flex-end;justify-content:center;padding:8px;border-radius:6px;min-height:60px;
  background:linear-gradient(180deg,#14213f,#0d1630);box-shadow:inset 0 3px 8px rgba(0,0,0,.7);}
.bin.linen{flex-wrap:wrap;gap:12px;background:#1c2a4d;}
@media(max-width:768px){#tray.station{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;}
  .unit,.unit.wide{flex:0 0 auto;}}
.item img{display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4));}
.item.placed img{filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.45)) drop-shadow(3px 6px 5px rgba(0,0,0,.22));}
.plate.photo{background:none center/contain no-repeat;box-shadow:none;
  filter:drop-shadow(0 2px 2px rgba(0,0,0,.4)) drop-shadow(4px 8px 8px rgba(0,0,0,.25));}
#table.photo-cloth{background:radial-gradient(ellipse at 50% 42%,rgba(255,255,255,0) 45%,rgba(110,90,60,.2) 100%),var(--cloth) center/142% 142% no-repeat,#f7f4ee;}
#table.photo-table{background:url(images/table.jpg) center/100% 100% no-repeat,#f7f4ee;}
#table.photo-table::before{display:none;}
#table.photo-table .runner-h,#table.photo-table .runner-v{display:none;}
.runner-h.photo,.runner-v.photo{background:none!important;box-shadow:none!important;overflow:visible;}
.rimg{position:absolute;background:center/100% 100% no-repeat;}

.runner-h{height:46px!important;top:257px!important;}
.runner-v{width:46px!important;left:377px!important;}
.bin.stack>.item+.item{margin-left:-112px!important;}
#guide-salt{left:-10px!important;top:7px!important;}
#guide-pepper{right:-10px!important;top:7px!important;}

#standards{color:#d9c28b;font-size:13px;line-height:1.6;text-align:center;
  background:rgba(255,255,255,.04);border:1px solid rgba(201,168,76,.2);border-radius:14px;padding:8px 14px;}
@media(max-width:768px){#standards{font-size:9px;padding:6px 8px;}}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);



/* ---- SVG art ---- */
let n = 0; const NS = 'xmlns="http://www.w3.org/2000/svg"';
const steel = id => `<defs><linearGradient id="${id}" x1="0" x2="1">
<stop offset="0" stop-color="#55626d"/><stop offset=".12" stop-color="#9aa8b3"/><stop offset=".28" stop-color="#fff"/>
<stop offset=".42" stop-color="#c6d1da"/><stop offset=".6" stop-color="#85939f"/>
<stop offset=".78" stop-color="#d3dde5"/><stop offset="1" stop-color="#4f5c67"/></linearGradient></defs>`;
const shine = '<path d="M14.5 44 V84" stroke="rgba(255,255,255,.7)" stroke-width="1.1" stroke-linecap="round"/>';
const edge = 'stroke="rgba(40,55,70,.35)" stroke-width=".5"';

SVG_FN.fork = () => { const i = 'rf' + n++; return `<svg viewBox="0 0 30 92" ${NS}>${steel(i)}
<path d="M12.4 40 H17.6 L19.6 83 Q15 92 10.4 83 Z" fill="url(#${i})" ${edge}/>
<path d="M5.5 28 H24.5 Q24.5 37 17.6 41 H12.4 Q5.5 37 5.5 28 Z" fill="url(#${i})" ${edge}/>
${[5.5,10.2,14.9,19.6].map(x=>`<rect x="${x}" y="3" width="3.8" height="31" rx="1.9" fill="url(#${i})" ${edge}/>`).join('')}
${[9.3,14,18.7].map(x=>`<rect x="${x}" y="6" width=".9" height="22" fill="rgba(30,45,60,.28)"/>`).join('')}${shine}</svg>`; };

/* knife: straight cutting edge on LEFT, curved spine on right */
SVG_FN.knife = () => { const i = 'rk' + n++; return `<svg viewBox="0 0 30 92" ${NS}>${steel(i)}
<path d="M12.4 40 H17.6 L19.6 83 Q15 92 10.4 83 Z" fill="url(#${i})" ${edge}/>
<path d="M9.5 3 Q23.5 3 23.5 20 V39 H9.5 Z" fill="url(#${i})" ${edge}/>
<path d="M9.5 3 V39" stroke="rgba(20,30,40,.45)" stroke-width="1.1"/>
<path d="M20 8 V34" stroke="rgba(255,255,255,.65)" stroke-width="1.3" stroke-linecap="round"/>
<rect x="9.5" y="37" width="14" height="4" rx="1.6" fill="#a9b8c4" ${edge}/>${shine}</svg>`; };

SVG_FN.spoon = () => { const i = 'rs' + n++; return `<svg viewBox="0 0 30 92" ${NS}>${steel(i)}
<defs><radialGradient id="${i}b" cx=".38" cy=".3"><stop offset="0" stop-color="#fff"/>
<stop offset=".5" stop-color="#b9c6d0"/><stop offset="1" stop-color="#6c7a86"/></radialGradient></defs>
<path d="M13 32 H17 L19.6 83 Q15 92 10.4 83 Z" fill="url(#${i})" ${edge}/>
<ellipse cx="15" cy="17" rx="10.5" ry="15.5" fill="url(#${i})" ${edge}/>
<ellipse cx="15" cy="17" rx="8" ry="13" fill="url(#${i}b)"/>${shine}</svg>`; };

SVG_FN.bread = () => { const i = 'rb' + n++; return `<svg viewBox="0 0 62 62" ${NS}>
<defs><radialGradient id="${i}" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/>
<stop offset=".75" stop-color="#f3eee4"/><stop offset="1" stop-color="#d9d0bf"/></radialGradient></defs>
<circle cx="31" cy="31" r="29" fill="url(#${i})" stroke="#c9bfad" stroke-width="1.2"/>
<circle cx="31" cy="31" r="24.5" fill="none" stroke="rgba(201,168,76,.7)" stroke-width="1"/>
<circle cx="31" cy="31" r="16" fill="rgba(0,0,0,.03)" stroke="#e3dccd" stroke-width=".8"/>
<ellipse cx="22" cy="20" rx="7" ry="3" fill="rgba(255,255,255,.85)" transform="rotate(-35 22 20)"/></svg>`; };

SVG_FN.glass = () => { const i = 'rg' + n++; return `<svg viewBox="0 0 50 74" ${NS}>
<defs><radialGradient id="${i}"><stop offset=".45" stop-color="rgba(215,235,252,.18)"/>
<stop offset=".85" stop-color="rgba(150,200,243,.45)"/><stop offset="1" stop-color="rgba(90,150,215,.9)"/></radialGradient></defs>
<ellipse cx="27" cy="40" rx="22" ry="22" fill="rgba(0,0,0,.08)"/>
<circle cx="25" cy="37" r="23" fill="url(#${i})" stroke="rgba(90,150,215,.95)" stroke-width="1.3"/>
<circle cx="25" cy="37" r="17.5" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1"/>
<circle cx="25" cy="37" r="7" fill="rgba(140,190,240,.3)" stroke="rgba(255,255,255,.5)" stroke-width=".7"/>
<path d="M9 30 A17 17 0 0 1 22 15" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M38 52 A17 17 0 0 1 28 56" stroke="rgba(255,255,255,.6)" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`; };

/* linen napkin: add fabric shading to the existing fold drawings */
const NDEFS = `<defs><linearGradient id="lin" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#fffefb"/><stop offset=".55" stop-color="#f1ebe0"/><stop offset="1" stop-color="#ddd4c4"/></linearGradient>
<linearGradient id="lin2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ece5d8"/><stop offset="1" stop-color="#cfc5b3"/></linearGradient></defs>`;
const origNap = svgNapkin;
svgNapkin = f => origNap(f).replace('>', '>' + NDEFS).replace(/#f0ece3/g, 'url(#lin)').replace(/#e4ddd4/g, 'url(#lin2)');

/* ---- standards layout (BOTTOM seat coords; others rotated) ---- */
SZ.fork = SZ.knife = SZ.spoon = { w: 43, h: 131 };
SZ.glass = { w: 81, h: 100 }; SZ.bread = { w: 80, h: 80 }; SZ.napkin = { w: 127, h: 127 };
SZ.salt = SZ.pepper = { w: 38, h: 59 };
const L = {
  plate:  { x: 120,   y:  92, w: 140, h: 140, circle: true },
  napkin: { x: 120,   y:  92, w: 127, h: 127 },
  fork:   { x:  22.5, y:  92, w:  43, h: 131 },
  knife:  { x: 217.5, y:  92, w:  43, h: 131 },
  spoon:  { x: 264.5, y:  92, w:  43, h: 131 },
  glass:  { x: 217.5, y: -30, w:  81, h: 100 },
  bread:  { x: -54,   y:  92, w:  80, h:  80, circle: true }
};
const rot = (x, y, s) => { const dx = x - 120, dy = y - 120;
  return s === 'top' ? { x: 120 - dx, y: 120 - dy } : s === 'left' ? { x: 120 - dy, y: 120 + dx }
       : s === 'right' ? { x: 120 + dy, y: 120 - dx } : { x, y }; };

const origBuild = buildCovers;
buildCovers = function () {
  origBuild();
  SEATS.forEach(seat => {
    const inner = document.querySelector('#cover-' + seat + ' .cover-inner'); if (!inner) return;
    if (!guides['guide-' + seat + '-plate']) {
      const e = document.createElement('div'); e.className = 'guide circle'; e.id = 'guide-' + seat + '-plate';
      e.dataset.type = 'plate'; e.dataset.seat = seat; inner.appendChild(e);
      guides['guide-' + seat + '-plate'] = { type: 'plate', seat, el: e };
    }
    Object.entries(L).forEach(([type, g]) => {
      const gd = guides['guide-' + seat + '-' + type]; if (!gd) return;
      const c = rot(g.x, g.y, seat); let w = g.w, h = g.h;
      if ((seat === 'left' || seat === 'right') && !g.circle) [w, h] = [h, w];
      const e = gd.el.style;
      e.left = (c.x - w / 2) + 'px'; e.top = (c.y - h / 2) + 'px'; e.width = w + 'px'; e.height = h + 'px';
    });
  });
};
/* ---- photos: white background is cut out automatically, then trimmed ---- */
const HAS = {}, PHOTO = {};
const FIT = ['fork', 'salt', 'pepper'];
function refreshItems(k) {                          // photo arrived after items were built: swap it in
  if (typeof items === 'undefined') return;
  Object.values(items).forEach(it => {
    if (it.placed) return;
    const m = k.indexOf('napkin') === 0 ? it.type === 'napkin' && it.fold === +k.slice(6) : it.type === k;
    if (!m) return;
    if (it.type !== 'napkin') { it.el.style.width = SZ[it.type].w + 'px'; it.el.style.height = SZ[it.type].h + 'px'; it.el.innerHTML = SVG_FN[it.type](); }
    else it.el.innerHTML = svgNapkin(it.fold);
  });
}
function cutout(im) {
  const M = 480, sc = Math.min(1, M / Math.max(im.width, im.height));
  const w = Math.round(im.width * sc), h = Math.round(im.height * sc);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h), p = d.data;
  if (p[3] < 250) return null;                      // already transparent: leave it alone
  const bg = i => p[i + 3] === 0 || (p[i] >= 238 && p[i + 1] >= 238 && p[i + 2] >= 238);
  const seen = new Uint8Array(w * h), st = [];
  const push = (a, b) => { if (a < 0 || b < 0 || a >= w || b >= h) return; const q = b * w + a; if (seen[q] || !bg(q * 4)) return; seen[q] = 1; st.push(q); };
  for (let i = 0; i < w; i++) { push(i, 0); push(i, h - 1); }
  for (let j = 0; j < h; j++) { push(0, j); push(w - 1, j); }
  while (st.length) { const q = st.pop(); p[q * 4 + 3] = 0; const a = q % w, b = (q / w) | 0; push(a + 1, b); push(a - 1, b); push(a, b + 1); push(a, b - 1); }
  for (let q = 0; q < w * h; q++) {                 // soften the cut edge
    if (seen[q]) continue; const a = q % w, b = (q / w) | 0;
    if (!((a > 0 && seen[q - 1]) || (a < w - 1 && seen[q + 1]) || (b > 0 && seen[q - w]) || (b < h - 1 && seen[q + w]))) continue;
    const m = Math.min(p[q * 4], p[q * 4 + 1], p[q * 4 + 2]);
    if (m > 200) p[q * 4 + 3] = Math.max(0, Math.min(255, (250 - m) * 5));
  }
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let q = 0; q < w * h; q++) if (p[q * 4 + 3] > 16) { const a = q % w, b = (q / w) | 0; if (a < x0) x0 = a; if (a > x1) x1 = a; if (b < y0) y0 = b; if (b > y1) y1 = b; }
  if (x1 < 0) return null;
  x.putImageData(d, 0, 0);
  const c2 = document.createElement('canvas'); c2.width = x1 - x0 + 1; c2.height = y1 - y0 + 1;
  c2.getContext('2d').drawImage(c, x0, y0, c2.width, c2.height, 0, 0, c2.width, c2.height);
  return c2.toDataURL('image/png');
}
/* runner and plate first so they appear fastest; runner skips the slow cutout step */
['runner','plate','fork','knife','spoon','bread','glass','salt','pepper','napkin0','napkin1','napkin2','napkin3'].forEach(k => {
  const im = new Image();
  im.onload = () => {
    let u = 'images/' + k + '.png';
    if (k !== 'runner') { try { u = cutout(im) || u; } catch (e) {} }   // opened as a local file? cutout is skipped
    PHOTO[k] = u; HAS[k] = 1; applyScenery(k);
    if (FIT.indexOf(k) > -1) {                      // size the item box to the photo's own proportions
      const t = new Image();
      t.onload = () => { const r = t.naturalWidth / t.naturalHeight;
        if (r > 0) { let w = Math.round(SZ[k].h * r); if (k !== 'fork') w = Math.min(w, 40); SZ[k] = { w, h: SZ[k].h }; }
        refreshItems(k); };
      t.src = u;
    } else refreshItems(k);
  };
  im.src = 'images/' + k + '.png';
});
(function () {                                     // one-piece cloth + runner photo
  const im = new Image();
  im.onload = () => applyScenery('table');
  im.src = 'images/table.jpg';
})();
(function () {                                     // cloth: try all extensions in parallel, first one to load wins
  let done = false;
  ['png', 'jpg', 'jpeg'].forEach(ext => {
    const im = new Image();
    im.onload = () => { if (done) return; done = true; applyScenery('cloth', 'images/cloth.' + ext); };
    im.src = 'images/cloth.' + ext;
  });
})();

const photo = k => `<img src="${PHOTO[k]}" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;pointer-events:none">`;
['fork','knife','spoon','bread','glass','salt','pepper'].forEach(t => {
  const o = SVG_FN[t]; SVG_FN[t] = () => HAS[t] ? photo(t) : o();
});
const svgNapSkin = svgNapkin;
svgNapkin = f => { const k = 'napkin' + Math.min(f || 0, 3); return HAS[k] ? photo(k) : svgNapSkin(f); };

function applyScenery(k, url) {
  if (k === 'table') { document.getElementById('table').classList.add('photo-table'); return; }
  if (k === 'cloth') {
    const t = document.getElementById('table');
    t.style.setProperty('--cloth', 'url("' + url + '")'); t.classList.add('photo-cloth');
  }
  if (k === 'runner') document.querySelectorAll('.runner-h,.runner-v').forEach(r => {
    let d = r.querySelector('.rimg');
    if (!d) {
      r.classList.add('photo');
      d = document.createElement('div'); d.className = 'rimg';
      if (r.classList.contains('runner-h')) d.style.cssText = 'left:0;top:0;width:100%;height:100%';
      else d.style.cssText = 'left:50%;top:50%;width:430px;height:46px;transform:translate(-50%,-50%) rotate(90deg)';
      r.appendChild(d);
    }
    d.style.backgroundImage = 'url("' + PHOTO.runner + '")';
  });
}
SZ.plate = { w: 140, h: 140 };
SVG_FN.plate = () => HAS.plate ? photo('plate') : `<svg viewBox="0 0 104 104" ${NS}>
<defs><radialGradient id="pl${n}" cx=".38" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e3dccf"/></radialGradient></defs>
<circle cx="52" cy="52" r="50" fill="url(#pl${n++})" stroke="#cdc4b3"/>
<circle cx="52" cy="52" r="45" fill="none" stroke="rgba(201,168,76,.75)"/>
<circle cx="52" cy="52" r="30" fill="none" stroke="#e6dfd2"/></svg>`;
const snapOrig = snapItem;                       // plate always sits under cutlery and napkin
snapItem = function (id, gid, g) { snapOrig(id, gid, g); if (items[id] && items[id].type === 'plate') document.getElementById(id).style.zIndex = '10'; };

/* ---- snapping: judged by where the ITEM is, not the finger/cursor ---- */
const SNAP_R = 75;
const itemCentre = id => { const r = document.getElementById(id).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
function nearestGuide(id) {
  const item = items[id]; if (!item) return null;
  const c = itemCentre(id); let best = null, bd = SNAP_R;
  Object.entries(guides).forEach(([gid, g]) => {
    if (placedItems[gid] || item.type !== g.type) return;
    if (item.type === 'napkin' && item.fold < 3) return;
    const r = g.el.getBoundingClientRect();
    const d = Math.hypot(c.x - (r.left + r.width / 2), c.y - (r.top + r.height / 2));
    if (d < bd) { bd = d; best = { gid, g }; }
  });
  return best;
}
trySnap = function (id) { const b = nearestGuide(id); if (b) { snapItem(id, b.gid, b.g); return true; } return false; };
updateGuideHighlight = function (id) { clearHL(); const b = nearestGuide(id); if (b) b.g.el.classList.add('snap-active'); };

/* ---- side station replaces the tray ---- */
const binOf = t => document.getElementById('bin-' + (t === 'salt' || t === 'pepper' ? 'condi' : t));
populateTray = function () {
  const tray = document.getElementById('tray');
  tray.className = 'station';
  const ttl = document.getElementById('tray-title');
  if (ttl) ttl.textContent = 'SIDE STATION — take items from the drawers';
  const U = (lbl, id, cls, wide) => `<div class="unit${wide ? ' wide' : ''}"><div class="unit-lbl">${lbl}</div><div class="bin ${cls || ''}" id="bin-${id}"></div></div>`;
  tray.innerHTML = U('Service Plates', 'plate', 'stack') + U('Glassware', 'glass') + U('Forks', 'fork') + U('Knives', 'knife') + U('Spoons', 'spoon') +
                   U('B&amp;B Plates', 'bread') + U('Condiments', 'condi') + U('Linen Shelf', 'napkin', 'linen', true);
  const mk = type => {
    const { id, el } = createItem(type);
    binOf(type).appendChild(type === 'napkin' ? buildNapkinCard(id, el) : el);
    setupDrag(id);
  };
  SEATS.forEach(() => ['plate','fork','knife','spoon','bread','glass','napkin'].forEach(mk));
  mk('salt'); mk('pepper');
};
backToTray = function (id) {
  const el = document.getElementById(id), item = items[id];
  if (!el || !item) return;
  el.classList.remove('dragging', 'placed', 'shaking');
  Object.assign(el.style, { position: 'relative', left: '', top: '', zIndex: '', transform: '', margin: '' });
  const bin = binOf(item.type) || document.getElementById('tray');
  if (item.type === 'napkin') {
    let card = document.getElementById('card-' + id);
    if (!card) { card = buildNapkinCard(id, el); setupDrag(id); }
    else card.insertBefore(el, card.querySelector('.nap-info'));
    bin.appendChild(card);
  } else bin.appendChild(el);
  playDrop();
};
document.querySelectorAll('#start-screen li,#instructions').forEach(e => { e.innerHTML = e.innerHTML.replace(/tray/g, 'side station'); });

/* =====================================================================
   v3 — smooth touch dragging, sideways-swipe tray, mobile performance
   ===================================================================== */
(function () {
const css3 = `
body.dragging-active{overflow-x:hidden!important;overflow-y:auto!important;}
#instructions,#standards{display:none!important;}
/* a restarted foldPop animation was overriding the drag transform -> napkin jumped to the corner */
.item.dragging,.item.placed{animation:none!important;}
.item,.nap-card{-webkit-touch-callout:none;}
.item.dragging{filter:none!important;}
#tray-progress,.tray-fade,#tray-hint{display:none;}
@media(max-width:768px){
  #tray-section{position:relative;overflow:hidden!important;}
  #tray.station{overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch;
    overscroll-behavior-x:contain;scrollbar-width:none;padding-bottom:10px;}
  #tray.station::-webkit-scrollbar{display:none;}
  /* items: swipe sideways scrolls the tray, drag up/down lifts the item */
  .item,.nap-card{touch-action:pan-x!important;}
  /* cheaper rendering: no stacked filters inside the scrolling tray */
  #tray .item img,#tray .item svg{filter:none!important;}
  .item.placed img,.item.placed svg{filter:drop-shadow(1px 2px 2px rgba(0,0,0,.35))!important;}
  /* always-on full-screen blur layers are what makes iOS/Android stutter */
  #scroll-indicator{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none!important;}
  body.dragging-active #scroll-indicator{display:none;}
  #start-screen,#result-modal{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:rgba(3,8,18,.95)!important;}
  #tray-progress{display:block;height:4px;margin:8px 12% 0;border-radius:3px;background:rgba(255,255,255,.14);overflow:hidden;}
  #tray-progress i{display:block;height:100%;width:30%;border-radius:3px;background:linear-gradient(90deg,#ecd37a,#c9a84c);will-change:transform;}
  .tray-fade{display:flex;position:absolute;top:46px;bottom:22px;width:34px;align-items:center;justify-content:center;
    pointer-events:none;z-index:6;opacity:0;transition:opacity .2s;color:#f0d894;font-size:22px;font-weight:700;}
  #tray-fade-l{left:0;background:linear-gradient(90deg,rgba(26,39,68,.97),rgba(26,39,68,0));}
  #tray-fade-r{right:0;background:linear-gradient(270deg,rgba(26,39,68,.97),rgba(26,39,68,0));}
  #tray-section.can-left #tray-fade-l,#tray-section.can-right #tray-fade-r{opacity:1;}
  #tray-hint{display:block;text-align:center;color:#b9a876;font-size:10px;letter-spacing:.5px;margin:-6px 0 8px;}
  #tray-hint.gone{display:none;}
}`;

const css4 = `
.scroll-zone{position:fixed;left:0;right:0;height:56px;z-index:2500;pointer-events:none;opacity:0;transition:opacity .15s;
  display:none;align-items:center;justify-content:center;color:#f3d67c;font-size:20px;font-weight:700;}
#scroll-zone-up{top:0;background:linear-gradient(180deg,rgba(201,168,76,.45),rgba(201,168,76,0));align-items:flex-start;padding-top:6px;}
#scroll-zone-down{bottom:0;background:linear-gradient(0deg,rgba(201,168,76,.45),rgba(201,168,76,0));align-items:flex-end;padding-bottom:6px;}
@media(max-width:768px){
  body.dragging-active .scroll-zone{display:flex;opacity:.55;}
  body.dragging-active .scroll-zone.hot{opacity:1;}
}`;
const st3 = document.createElement('style'); st3.textContent = css3 + css4; document.head.appendChild(st3);
['up','down'].forEach(k => { const z = document.createElement('div'); z.id = 'scroll-zone-' + k; z.className = 'scroll-zone';
  z.textContent = k === 'up' ? '▲' : '▼'; document.body.appendChild(z); });
const zUp = document.getElementById('scroll-zone-up'), zDown = document.getElementById('scroll-zone-down');
const zoneH = () => Math.max(110, window.innerHeight * 0.2);


/* ---- sideways tray cues (pointer-events:none, so they never block picking up or dropping) ---- */
const tr = document.getElementById('tray'), sec = document.getElementById('tray-section');
const mq = window.matchMedia('(max-width:768px)');
let prog, bar, hint;
if (tr && sec) {
  const mk = (tag, id, html) => { const d = document.createElement(tag); d.id = id; if (html) d.innerHTML = html; return d; };
  sec.appendChild(mk('div', 'tray-fade-l', '‹')); sec.appendChild(mk('div', 'tray-fade-r', '›'));
  sec.querySelectorAll('div[id^="tray-fade"]').forEach(d => d.className = 'tray-fade');
  const ttl = document.getElementById('tray-title');
  hint = mk('div', 'tray-hint', 'swipe sideways ↔ &nbsp;·&nbsp; drag an item up · scroll with a 2nd finger or the screen edge');
  if (ttl) ttl.after(hint);
  prog = mk('div', 'tray-progress', '<i></i>'); bar = prog.firstChild; tr.after(prog);
  let tick = false;
  const upd = () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false;
    const max = tr.scrollWidth - tr.clientWidth, x = tr.scrollLeft, can = mq.matches && max > 4;
    sec.classList.toggle('can-left', can && x > 4); sec.classList.toggle('can-right', can && x < max - 4);
    prog.style.visibility = can ? 'visible' : 'hidden';
    if (can) { const tw = prog.clientWidth, th = Math.max(26, tw * tr.clientWidth / tr.scrollWidth);
      bar.style.width = th + 'px'; bar.style.transform = 'translate3d(' + ((tw - th) * (x / max)) + 'px,0,0)'; } }); };
  tr.addEventListener('scroll', () => { upd(); if (tr.scrollLeft > 10 && hint) hint.classList.add('gone'); }, { passive: true });
  window.addEventListener('resize', upd); window.addEventListener('load', () => setTimeout(upd, 300));
  const popOld = populateTray;
  populateTray = function () { popOld(); tr.scrollLeft = 0; if (hint) hint.classList.remove('gone'); setTimeout(upd, 60); setTimeout(upd, 600); };
  window.__trayUpd = upd;
}

/* ---- smooth drag: transform-only movement, one rAF per frame, cached snap targets ---- */
if (!window.PointerEvent) return;                    // very old browsers keep the original drag code
let D = null, P = null;
const tableScale = () => { const t = document.getElementById('table'); const r = t.getBoundingClientRect(); return (r.width / t.offsetWidth) || 1; };

function nearest(d) {
  const cx = d.x + (0.5 - d.fx) * d.w * d.s, cy = d.y + (0.5 - d.fy) * d.h * d.s + (window.scrollY - d.sy0);
  const R = SNAP_R * Math.max(0.7, d.s); let best = null, bd = R;
  for (const c of d.cands) { const k = Math.hypot(cx - c.x, cy - c.y); if (k < bd) { bd = k; best = c; } }
  return best;
}
function paint(d) {
  const X = d.x - d.fx * d.w * d.s, Y = d.y - d.fy * d.h * d.s;
  d.el.style.transform = 'translate3d(' + X + 'px,' + Y + 'px,0) scale(' + d.s + ')';
}
function frame(ts) {
  if (!D) return; D.raf = 0;
  const H = window.innerHeight, Z = zoneH();
  if (D.y > Z) D.armT = true;                         // edge scroll only after the finger has left that edge once,
  if (D.y < H - Z) D.armB = true;                     // so picking an item up near the screen edge doesn't scroll
  const dt = D.lt && ts ? Math.min(40, ts - D.lt) : 16; D.lt = ts || 0;
  let v = 0;
  if (D.armT && D.y < Z) v = -Math.max(1, Math.pow(Math.min(1, (Z - D.y) / Z), 1.4) * 1.2 * dt);
  else if (D.armB && D.y > H - Z) v = Math.max(1, Math.pow(Math.min(1, (D.y - (H - Z)) / Z), 1.4) * 1.2 * dt);
  if (v) window.scrollBy(0, v); else D.lt = 0;
  const hu = v < 0, hd = v > 0;
  if (hu !== D.hu) { zUp.classList.toggle('hot', hu); D.hu = hu; }
  if (hd !== D.hd) { zDown.classList.toggle('hot', hd); D.hd = hd; }
  paint(D);
  const bst = nearest(D), g = bst ? bst.gid : null;
  if (g !== D.hl) { clearHL(); if (bst) bst.g.el.classList.add('snap-active'); D.hl = g; }
  if (v && !D.raf) D.raf = requestAnimationFrame(frame);
}
const onScrollDuringDrag = () => { if (D && !D.raf) D.raf = requestAnimationFrame(frame); };
/* second finger anywhere = normal up/down page scroll while an item is held */
let S = null;
function sDown(e) { if (!D || e.pointerType !== 'touch' || e.pointerId === D.pid || S) return; S = { pid: e.pointerId, y: e.clientY }; }
function sMove(e) { if (!S || e.pointerId !== S.pid) return; const dy = S.y - e.clientY; S.y = e.clientY; if (dy) window.scrollBy(0, dy); }
function sEnd(e) { if (S && e.pointerId === S.pid) S = null; }
function beginDrag(e, id, sx, sy) {
  const item = items[id], el = document.getElementById(id); if (!item || !el) return;
  const r = el.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight, s = tableScale();
  const cands = [];
  Object.entries(guides).forEach(([gid, g]) => {
    if (placedItems[gid] || item.type !== g.type) return;
    if (item.type === 'napkin' && item.fold < 3) return;
    const gr = g.el.getBoundingClientRect(); cands.push({ gid, g, x: gr.left + gr.width / 2, y: gr.top + gr.height / 2 });
  });
  D = { id, el, w, h, s, cands, pid: e.pointerId, hl: null, raf: 0, armT: e.clientY > zoneH(), armB: e.clientY < window.innerHeight - zoneH(), lt: 0, hu: false, hd: false, x: e.clientX, y: e.clientY, sy0: window.scrollY,
        fx: r.width ? Math.min(1, Math.max(0, (sx - r.left) / r.width)) : .5, fy: r.height ? Math.min(1, Math.max(0, (sy - r.top) / r.height)) : .5 };
  if (hint) hint.classList.add('gone');
  el.classList.remove('do-fold-anim');
  document.body.classList.add('dragging-active'); el.classList.add('dragging');
  Object.assign(el.style, { position: 'fixed', left: '0px', top: '0px', margin: '0', zIndex: '9999', transformOrigin: '0 0', willChange: 'transform' });
  document.body.appendChild(el); paint(D);
  try { el.setPointerCapture(e.pointerId); } catch (_) {}
  window.addEventListener('scroll', onScrollDuringDrag, { passive: true });
  S = null;
  window.addEventListener('pointerdown', sDown, { passive: true });
  window.addEventListener('pointermove', sMove, { passive: true });
  window.addEventListener('pointerup', sEnd, { passive: true });
  window.addEventListener('pointercancel', sEnd, { passive: true });
  window.addEventListener('pointermove', dMove, { passive: false });
  window.addEventListener('pointerup', dEnd, { passive: false });
  window.addEventListener('pointercancel', dEnd, { passive: false });
}
function dMove(e) {
  if (!D || e.pointerId !== D.pid) return;
  if (e.cancelable) e.preventDefault();
  D.x = e.clientX; D.y = e.clientY; if (!D.raf) D.raf = requestAnimationFrame(frame);
}
function dEnd(e) {
  if (!D || e.pointerId !== D.pid) return;
  window.removeEventListener('scroll', onScrollDuringDrag);
  window.removeEventListener('pointerdown', sDown); window.removeEventListener('pointermove', sMove);
  window.removeEventListener('pointerup', sEnd); window.removeEventListener('pointercancel', sEnd);
  S = null; zUp.classList.remove('hot'); zDown.classList.remove('hot');
  window.removeEventListener('pointermove', dMove); window.removeEventListener('pointerup', dEnd); window.removeEventListener('pointercancel', dEnd);
  if (e.cancelable) e.preventDefault();
  const d = D; D = null; cancelAnimationFrame(d.raf);
  if (e.type === 'pointerup') { d.x = e.clientX; d.y = e.clientY; }
  clearHL();
  const best = e.type === 'pointerup' ? nearest(d) : null;
  d.el.classList.remove('dragging'); d.el.style.willChange = ''; d.el.style.transformOrigin = '';
  document.body.classList.remove('dragging-active');
  try { d.el.releasePointerCapture(d.pid); } catch (_) {}
  if (gameActive && best) snapItem(d.id, best.gid, best.g); else backToTray(d.id);
  if (window.__trayUpd) window.__trayUpd();
}
/* touch on a phone: a sideways swipe scrolls the tray, a vertical pull lifts the item */
function pendMove(e) {
  if (!P || e.pointerId !== P.pid) return;
  const dx = e.clientX - P.sx, dy = e.clientY - P.sy;
  if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { const q = P; pendClean(); beginDrag(e, q.id, q.sx, q.sy); }
  else if (Math.abs(dx) > 8) pendClean();           // user is scrolling the tray sideways
}
function pendClean() { P = null;
  window.removeEventListener('pointermove', pendMove); window.removeEventListener('pointerup', pendClean); window.removeEventListener('pointercancel', pendClean); }
startDrag = function (e, id) {
  if (D || P || !gameActive) return;
  const item = items[id]; if (!item || item.placed) return;
  if (e.target.closest && e.target.closest('.fold-btn')) return;
  initAudio();
  if (e.pointerType === 'touch' && mq.matches) {
    P = { id, pid: e.pointerId, sx: e.clientX, sy: e.clientY };
    window.addEventListener('pointermove', pendMove, { passive: true });
    window.addEventListener('pointerup', pendClean, { passive: true });
    window.addEventListener('pointercancel', pendClean, { passive: true });
    return;
  }
  e.preventDefault(); beginDrag(e, id, e.clientX, e.clientY);
};
document.addEventListener('touchmove', e => { if (D && e.cancelable) e.preventDefault(); }, { passive: false });
})();
})();
