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
  box-shadow:0 0 0 10px #5b3a1f,0 0 0 12px #8a5d33,0 0 0 15px #2f1d0e,
             0 34px 70px rgba(0,0,0,.65),inset 0 0 90px rgba(80,60,30,.22);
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

#standards{color:#d9c28b;font-size:13px;line-height:1.6;text-align:center;
  background:rgba(255,255,255,.04);border:1px solid rgba(201,168,76,.2);border-radius:14px;padding:8px 14px;}
@media(max-width:768px){#standards{font-size:9px;padding:6px 8px;}}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

const ins = document.getElementById('instructions');
if (ins) {
  const s = document.createElement('div'); s.id = 'standards';
  s.innerHTML = '<b>Standard cover:</b> Fork left · Knife right (blade toward plate) · Spoon right of knife · ' +
    'Glass above knife tip · B&amp;B plate top-left · Napkin on plate';
  ins.after(s);
}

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
SZ.bread = { w: 58, h: 58 };
const L = {
  napkin: { x: 120, y: 108, w: 94, h: 94 },
  fork:   { x:  50, y: 108, w: 32, h: 97 },
  knife:  { x: 190, y: 108, w: 32, h: 97 },
  spoon:  { x: 224, y: 108, w: 32, h: 97 },
  glass:  { x: 190, y:  20, w: 60, h: 74 },
  bread:  { x:  42, y:  26, w: 58, h: 58, circle: true }
};
const rot = (x, y, s) => { const dx = x - 120, dy = y - 120;
  return s === 'top' ? { x: 120 - dx, y: 120 - dy } : s === 'left' ? { x: 120 - dy, y: 120 + dx }
       : s === 'right' ? { x: 120 + dy, y: 120 - dx } : { x, y }; };

const origBuild = buildCovers;
buildCovers = function () {
  origBuild();
  SEATS.forEach(seat => {
    const inner = document.querySelector('#cover-' + seat + ' .cover-inner'); if (!inner) return;
    const pc = rot(120, 108, seat), p = document.createElement('div');
    p.className = 'plate'; p.style.left = (pc.x - 52) + 'px'; p.style.top = (pc.y - 52) + 'px';
    inner.insertBefore(p, inner.firstChild);
    Object.entries(L).forEach(([type, g]) => {
      const gd = guides['guide-' + seat + '-' + type]; if (!gd) return;
      const c = rot(g.x, g.y, seat); let w = g.w, h = g.h;
      if ((seat === 'left' || seat === 'right') && !g.circle) [w, h] = [h, w];
      const e = gd.el.style;
      e.left = (c.x - w / 2) + 'px'; e.top = (c.y - h / 2) + 'px'; e.width = w + 'px'; e.height = h + 'px';
    });
  });
};
})();
