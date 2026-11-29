/* realism.js — load AFTER the main <script>, just before </body>:
   <script src="realism.js"></script>
   Upgrades: linen cloth, porcelain plates, metallic cutlery, top-down glass,
   and a standards-based cover layout (BA / classic cover). */
(function () {
'use strict';

/* ─── CSS ─── */
const css = `
#table{
  background:
    repeating-linear-gradient(0deg,rgba(120,100,70,.055) 0 1px,transparent 1px 3px),
    repeating-linear-gradient(90deg,rgba(120,100,70,.055) 0 1px,transparent 1px 3px),
    radial-gradient(ellipse at 50% 40%,#fcfaf5 0%,#eee6d8 100%);
}
.plate{
  position:absolute;width:100px;height:100px;border-radius:50%;z-index:1;pointer-events:none;
  background:radial-gradient(circle,#fff 0 50%,#efeae1 51% 54%,#fff 55% 78%,#e6dfd2 79% 81%,#fbfaf7 82%);
  box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 5px rgba(201,168,76,.7),
             0 7px 14px rgba(0,0,0,.28),0 1px 2px rgba(0,0,0,.35);
}
.item.placed svg{filter:drop-shadow(1px 3px 3px rgba(0,0,0,.38));}
#standards{color:#d9c28b;font-size:13px;line-height:1.6;text-align:center;
  background:rgba(255,255,255,.04);border:1px solid rgba(201,168,76,.2);
  border-radius:14px;padding:8px 14px;}
@media(max-width:768px){#standards{font-size:9px;padding:6px 8px;}}
`;
const st = document.createElement('style');
st.textContent = css;
document.head.appendChild(st);

/* ─── Standards strip ─── */
const ins = document.getElementById('instructions');
if (ins) {
  const s = document.createElement('div');
  s.id = 'standards';
  s.innerHTML = '<b>Standard cover:</b> Fork left · Knife right (blade toward plate) · ' +
    'Spoon right of knife · Glass above knife tip · B&amp;B plate top-left · Napkin on plate';
  ins.after(s);
}

/* ─── SVG art (same viewBoxes, so sizing logic is untouched) ─── */
let n = 0;
const NS = 'xmlns="http://www.w3.org/2000/svg"';
const steel = id => `<defs><linearGradient id="${id}" x1="0" x2="1">
<stop offset="0" stop-color="#6f7f8d"/><stop offset=".3" stop-color="#eef4f9"/>
<stop offset=".58" stop-color="#b3c3cf"/><stop offset="1" stop-color="#788896"/></linearGradient></defs>`;
const shine = '<path d="M15 44 V82" stroke="rgba(255,255,255,.55)" stroke-width="1.2" stroke-linecap="round"/>';

SVG_FN.fork = () => { const i = 'rf' + n++; return `<svg viewBox="0 0 30 92" ${NS}>${steel(i)}
<path d="M12.4 40 H17.6 L19.4 83 Q15 91 10.6 83 Z" fill="url(#${i})"/>
<path d="M5.5 28 H24.5 Q24.5 37 17.6 41 H12.4 Q5.5 37 5.5 28 Z" fill="url(#${i})"/>
<rect x="5.5" y="3" width="3.6" height="30" rx="1.8" fill="url(#${i})"/>
<rect x="10.2" y="3" width="3.6" height="30" rx="1.8" fill="url(#${i})"/>
<rect x="14.9" y="3" width="3.6" height="30" rx="1.8" fill="url(#${i})"/>
<rect x="19.6" y="3" width="3.6" height="30" rx="1.8" fill="url(#${i})"/>${shine}</svg>`; };

/* knife: straight cutting edge on the LEFT, curved spine on the right */
SVG_FN.knife = () => { const i = 'rk' + n++; return `<svg viewBox="0 0 30 92" ${NS}>${steel(i)}
<path d="M12.4 40 H17.6 L19.4 83 Q15 91 10.6 83 Z" fill="url(#${i})"/>
<path d="M9.5 4 Q23 4 23 20 V39 H9.5 Z" fill="url(#${i})"/>
<path d="M9.5 4 V39" stroke="rgba(0,0,0,.25)" stroke-width="1"/>
<rect x="9.5" y="37" width="13.5" height="4" rx="1.5" fill="#9fb0bd"/>${shine}</svg>`; };

SVG_FN.spoon = () => { const i = 'rs' + n++; return `<svg viewBox="0 0 30 92" ${NS}>${steel(i)}
<path d="M13 32 H17 L19 83 Q15 91 11 83 Z" fill="url(#${i})"/>
<ellipse cx="15" cy="17" rx="10" ry="15.5" fill="url(#${i})"/>
<ellipse cx="15" cy="17" rx="7" ry="12" fill="rgba(60,80,100,.18)"/>
<ellipse cx="12.5" cy="12" rx="2.6" ry="6" fill="rgba(255,255,255,.55)"/>${shine}</svg>`; };

SVG_FN.bread = () => { const i = 'rb' + n++; return `<svg viewBox="0 0 62 62" ${NS}>
<defs><radialGradient id="${i}"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#f4efe6"/>
<stop offset="1" stop-color="#e2dacb"/></radialGradient></defs>
<circle cx="31" cy="31" r="29" fill="url(#${i})" stroke="#cfc6b6" stroke-width="1.4"/>
<circle cx="31" cy="31" r="24" fill="none" stroke="rgba(201,168,76,.65)" stroke-width="1"/>
<circle cx="31" cy="31" r="15" fill="none" stroke="#e8e1d4" stroke-width=".8"/>
<ellipse cx="22" cy="21" rx="6" ry="3" fill="rgba(255,255,255,.8)" transform="rotate(-35 22 21)"/></svg>`; };

/* glass viewed from above, as a guest would see it on a laid table */
SVG_FN.glass = () => { const i = 'rg' + n++; return `<svg viewBox="0 0 50 74" ${NS}>
<defs><radialGradient id="${i}"><stop offset=".5" stop-color="rgba(200,228,252,.22)"/>
<stop offset=".88" stop-color="rgba(150,200,243,.5)"/><stop offset="1" stop-color="rgba(100,165,228,.85)"/></radialGradient></defs>
<circle cx="25" cy="37" r="23" fill="url(#${i})" stroke="rgba(100,160,225,.95)" stroke-width="1.4"/>
<circle cx="25" cy="37" r="16" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1"/>
<circle cx="25" cy="37" r="6" fill="rgba(150,200,243,.35)"/>
<path d="M9.5 29 A17 17 0 0 1 23 15" stroke="rgba(255,255,255,.95)" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`; };

/* ─── Standards layout (coordinates for the BOTTOM seat; other seats are rotated) ─── */
SZ.bread = { w: 58, h: 58 };
const L = {
  napkin: { x: 120, y: 108, w: 94, h: 94 },   // centred on plate
  fork:   { x:  50, y: 108, w: 32, h: 97 },   // left of plate
  knife:  { x: 190, y: 108, w: 32, h: 97 },   // right of plate, blade in
  spoon:  { x: 224, y: 108, w: 32, h: 97 },   // right of knife
  glass:  { x: 190, y:  20, w: 60, h: 74 },   // above knife tip
  bread:  { x:  42, y:  26, w: 58, h: 58, circle: true } // top-left, above fork
};
const rot = (x, y, s) => {
  const dx = x - 120, dy = y - 120;
  return s === 'top'   ? { x: 120 - dx, y: 120 - dy }
       : s === 'left'  ? { x: 120 - dy, y: 120 + dx }
       : s === 'right' ? { x: 120 + dy, y: 120 - dx } : { x, y };
};

const origBuild = buildCovers;
buildCovers = function () {
  origBuild();
  SEATS.forEach(seat => {
    const inner = document.querySelector('#cover-' + seat + ' .cover-inner');
    if (!inner) return;
    const pc = rot(120, 108, seat);
    const plate = document.createElement('div');
    plate.className = 'plate';
    plate.style.left = (pc.x - 50) + 'px';
    plate.style.top  = (pc.y - 50) + 'px';
    inner.insertBefore(plate, inner.firstChild);

    Object.entries(L).forEach(([type, g]) => {
      const gd = guides['guide-' + seat + '-' + type];
      if (!gd) return;
      const c = rot(g.x, g.y, seat);
      let w = g.w, h = g.h;
      if ((seat === 'left' || seat === 'right') && !g.circle) [w, h] = [h, w];
      gd.el.style.left = (c.x - w / 2) + 'px';
      gd.el.style.top = (c.y - h / 2) + 'px';
      gd.el.style.width = w + 'px';
      gd.el.style.height = h + 'px';
    });
  });
};
})();
