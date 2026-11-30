// Draft riso drawings, generated as data so the site can animate the ink line.
// These are DRAFTS for Tam to redraw by hand. Run: npm run art
// Output: components/art/drawings.ts
//
// Style rules from the brief: wobbly warm-ink lines (1.5 to 3px), corners that do
// not fully close, flat fills printed 3 to 4px off the line, one or two colors per
// drawing plus ink, one object centered, no background scene, never green.
import rough from 'roughjs';
import { writeFileSync } from 'node:fs';

const gen = rough.generator();
let seed = 7;
const r1 = (n) => Math.round(n * 10) / 10;
const shrink = (d) => d.replace(/-?\d+\.\d+/g, (m) => String(r1(parseFloat(m))));
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

function drawing(w, h) {
  const fills = [];
  const ink = [];
  const text = [];
  const api = {
    // Wobbly ink line. Weight varies a little per stroke, like a real pen.
    ink(d, { w: weight, c } = {}) {
      const sw = weight ?? r1(1.6 + rand() * 1.3);
      const out = gen.toPaths(gen.path(d, { seed: seed++, roughness: 0.9, bowing: 1.2, strokeWidth: sw, disableMultiStroke: true }));
      out.forEach((p) => ink.push({ d: shrink(p.d), w: sw, ...(c ? { c } : {}) }));
    },
    // A straight line that stops a little short or runs a little long, so corners do not close.
    line(x1, y1, x2, y2, opts) {
      const t0 = (rand() - 0.5) * 0.06;
      const t1 = 1 + (rand() - 0.5) * 0.06;
      const ax = x1 + (x2 - x1) * t0, ay = y1 + (y2 - y1) * t0;
      const bx = x1 + (x2 - x1) * t1, by = y1 + (y2 - y1) * t1;
      api.ink(`M${r1(ax)} ${r1(ay)} L${r1(bx)} ${r1(by)}`, opts);
    },
    box(x, y, bw, bh, opts) {
      api.line(x, y, x + bw, y, opts);
      api.line(x + bw, y, x + bw, y + bh, opts);
      api.line(x + bw, y + bh, x, y + bh, opts);
      api.line(x, y + bh, x, y, opts);
    },
    circle(cx, cy, d, opts) {
      const sw = opts?.w ?? r1(1.6 + rand() * 1.1);
      gen.toPaths(gen.ellipse(cx, cy, d, d, { seed: seed++, roughness: 0.8, strokeWidth: sw, disableMultiStroke: true }))
        .forEach((p) => ink.push({ d: shrink(p.d), w: sw }));
    },
    // Flat color, slightly roughened at the edge. `raw` keeps the path exact (for rings).
    fill(d, c, { raw = false, o } = {}) {
      if (raw) return fills.push({ d, c, ...(o ? { o } : {}) });
      gen.toPaths(gen.path(d, { seed: seed++, roughness: 0.5, fill: '#000', fillStyle: 'solid', stroke: 'none' }))
        .filter((p) => p.fill && p.fill !== 'none')
        .forEach((p) => fills.push({ d: shrink(p.d), c, ...(o ? { o } : {}) }));
    },
    circleFill(cx, cy, d, c) {
      gen.toPaths(gen.ellipse(cx, cy, d, d, { seed: seed++, roughness: 0.5, fill: '#000', fillStyle: 'solid', stroke: 'none' }))
        .filter((p) => p.fill && p.fill !== 'none')
        .forEach((p) => fills.push({ d: shrink(p.d), c }));
    },
    // Short hand-lettered words. Drafted in type; Tam letters these by hand.
    letter(x, y, t, size, { rotate = 0, anchor = 'middle', c } = {}) {
      text.push({ x, y, t, size, rotate, anchor, ...(c ? { c } : {}) });
    },
    hatch(x, y, n = 3, len = 14, gap = 5) {
      for (let i = 0; i < n; i++) api.line(x + i * gap, y + len, x + i * gap + len * 0.6, y, { w: 1.3 });
    },
    done: (extra = {}) => ({ w, h, fills, ink, text, ...extra }),
  };
  return api;
}

const arch = (x1, x2, spring, bottom) => {
  const r = (x2 - x1) / 2;
  return `M${x1} ${bottom} L${x1} ${spring} A${r} ${r} 0 0 1 ${x2} ${spring} L${x2} ${bottom}`;
};
const archClosed = (x1, x2, spring, bottom) => `${arch(x1, x2, spring, bottom)} Z`;

const out = {};

/* 1. Hero storefront: arched window with Tam's photo, scalloped mustard awning, red door. */
{
  const a = drawing(600, 660);
  // awning stripes (mustard) and scallops
  const n = 10, tl = 86, tr = 514, bl = 64, br = 536, top = 214, bot = 262;
  const tx = (i) => tl + ((tr - tl) * i) / n;
  const bx = (i) => bl + ((br - bl) * i) / n;
  for (let i = 0; i < n; i += 2) {
    const sw = (bx(i + 1) - bx(i)) / 2;
    a.fill(`M${tx(i)} ${top} L${tx(i + 1)} ${top} L${bx(i + 1)} ${bot} A${sw} ${sw * 0.6} 0 0 1 ${bx(i)} ${bot} Z`, 'mustard');
  }
  // window frame ring (red), door (red), door glass (mustard, warm light inside), lamp
  a.fill(`${archClosed(106, 334, 410, 586)} ${archClosed(122, 318, 410, 572)}`, 'red', { raw: true });
  a.fill(archClosed(372, 488, 452, 624), 'red');
  a.fill(archClosed(392, 468, 474, 540), 'mustard');
  a.fill('M504 316 L536 316 L544 340 L496 340 Z', 'mustard');
  a.fill('M300 530 l-8 -9 a5 5 0 0 1 8 -6 a5 5 0 0 1 8 6 Z', 'red'); // heart on the shelf

  // ink
  a.box(40, 96, 520, 28);
  a.line(70, 124, 70, 628);
  a.line(530, 124, 530, 628);
  a.box(120, 140, 360, 58);
  a.letter(300, 178, "TAM'S SOUVENIR SHOP", 25);
  a.line(tl, top, tr, top);
  a.line(tl, top, bl, bot);
  a.line(tr, top, br, bot);
  for (let i = 1; i < n; i++) a.line(tx(i), top, bx(i), bot, { w: 1.3 });
  let sc = `M${bl} ${bot}`;
  for (let i = 0; i < n; i++) { const sw = (bx(i + 1) - bx(i)) / 2; sc += ` A${sw} ${sw * 0.6} 0 0 0 ${bx(i + 1)} ${bot}`; }
  a.ink(sc);
  a.ink(arch(106, 334, 410, 586));
  a.ink(arch(122, 318, 410, 572), { w: 1.6 });
  a.box(96, 586, 248, 14);
  a.line(122, 548, 318, 548, { w: 1.5 }); // window shelf
  a.box(140, 526, 16, 22, { w: 1.3 }); // jar
  a.line(137, 526, 159, 526, { w: 1.6 });
  a.ink('M176 548 L176 532 L198 532 L198 548 M198 536 Q208 538 198 544', { w: 1.4 }); // cup
  a.ink('M222 548 L226 528 L250 528 L254 548 M232 528 Q238 518 244 528', { w: 1.4 }); // tiny bag
  a.ink('M300 530 l-8 -9 a5 5 0 0 1 8 -6 a5 5 0 0 1 8 6 Z', { w: 1.3 });
  a.ink('M290 336 L304 322 M296 352 L314 334', { w: 1.4, c: 'paper' }); // glass glint
  a.ink(arch(372, 488, 452, 624));
  a.ink(arch(392, 468, 474, 540), { w: 1.6 });
  a.box(392, 560, 76, 44, { w: 1.5 });
  a.circle(474, 590, 10);
  a.box(406, 490, 48, 22, { w: 1.4 });
  a.letter(430, 506, 'OPEN', 13);
  a.line(500, 300, 520, 300);
  a.line(520, 300, 520, 316);
  a.ink('M504 316 L536 316 L544 340 L496 340 Z');
  a.box(356, 624, 148, 12);
  a.ink('M18 640 C160 636 300 642 582 637');
  a.hatch(80, 270, 3); a.hatch(500, 380, 3); a.hatch(82, 600, 2); a.hatch(346, 300, 3);
  out.storefront = a.done({
    photo: { x: 122, y: 312, w: 196, h: 262, clip: archClosed(122, 318, 410, 572) },
  });
}

/* 2. Featured arch for Quiescent: spotlight from a small lamp, soft blue ring. */
{
  const a = drawing(420, 560);
  a.fill('M196 26 L224 26 L400 540 L20 540 Z', 'mustard', { o: 0.38 });
  a.fill(`${archClosed(22, 398, 214, 540)} ${archClosed(40, 380, 214, 540)}`, 'blue', { raw: true });
  a.fill('M190 8 L230 8 L238 26 L182 26 Z', 'mustard');
  a.ink(arch(22, 398, 214, 540));
  a.ink(arch(40, 380, 214, 540), { w: 1.5 });
  a.ink('M190 8 L230 8 L238 26 L182 26 Z');
  a.line(210, 0, 210, 8);
  a.box(8, 540, 404, 16);
  out.arch = a.done({ inner: { x: 40, y: 44, w: 340, h: 496 } });
}

/* 3. Film canister: where the film roll starts. */
{
  const a = drawing(220, 230);
  a.fill('M40 44 L150 44 L150 190 L40 190 Z', 'cobalt');
  a.fill('M40 92 L150 92 L150 142 L40 142 Z', 'mustard');
  a.fill('M150 112 L220 104 L220 150 L150 150 Z', 'ink');
  a.box(40, 44, 110, 146);
  a.box(30, 28, 130, 16);
  a.box(30, 190, 130, 16);
  a.box(80, 10, 30, 18);
  a.line(40, 92, 150, 92, { w: 1.4 });
  a.line(40, 142, 150, 142, { w: 1.4 });
  a.letter(95, 114, 'SOUVENIR', 13);
  a.letter(95, 132, 'FILM · 4', 12);
  a.ink('M150 112 L220 104 M150 150 L220 150', { w: 1.6 });
  out.canister = a.done();
}

/* 4. Project magnets. */
{
  const a = drawing(200, 200); // the shop itself
  a.fill(archClosed(50, 150, 96, 172), 'mustard', {});
  a.fill(archClosed(86, 114, 132, 172), 'red');
  a.ink(arch(50, 150, 96, 172));
  a.ink('M44 112 Q56 126 68 112 Q80 126 92 112 Q104 126 116 112 Q128 126 140 112 Q150 124 158 112', { w: 1.6 });
  a.ink(arch(86, 114, 132, 172), { w: 1.6 });
  a.line(36, 174, 164, 174);
  a.circleFill(100, 76, 12, 'red');
  out.magnetShop = a.done();
}
{
  const a = drawing(200, 200); // observatory: a telescope reading the sky
  a.fill('M38 128 L140 62 L154 84 L52 150 Z', 'cobalt');
  a.fill('M150 40 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z', 'mustard');
  a.fill('M168 92 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z', 'mustard');
  a.ink('M38 128 L140 62 L154 84 L52 150 Z');
  a.line(96, 108, 70, 180);
  a.line(96, 108, 124, 180);
  a.line(96, 108, 98, 182);
  a.ink('M150 40 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z', { w: 1.3 });
  out.magnetObservatory = a.done();
}
{
  const a = drawing(200, 200); // finpulse: a card with a pulse line
  a.fill('M28 54 L172 54 L172 150 L28 150 Z', 'blue');
  a.fill('M44 72 L72 72 L72 92 L44 92 Z', 'mustard');
  a.box(28, 54, 144, 96);
  a.box(44, 72, 28, 20, { w: 1.3 });
  a.ink('M40 126 L82 126 L94 100 L108 142 L120 116 L160 116', { w: 2.4, c: 'red' });
  out.magnetFinpulse = a.done();
}

/* 5. Keychain charms. Each hangs from a ring at the top. */
const charm = (draw) => {
  const a = drawing(120, 170);
  draw(a);
  a.circle(60, 16, 22, { w: 2 });
  a.line(60, 27, 60, 44, { w: 1.6 });
  return a.done();
};
out.charmVietnam = charm((a) => { // non la, the conical hat
  a.fill('M12 120 L60 46 L108 120 Z', 'kraft');
  a.ink('M12 120 L60 46 L108 120');
  a.ink('M8 120 Q60 134 112 120', { w: 2.2 });
  a.ink('M30 124 Q60 158 90 124', { w: 2, c: 'red' });
  a.line(40, 100, 80, 100, { w: 1.2 }); a.line(30, 112, 90, 112, { w: 1.2 }); a.line(50, 84, 70, 84, { w: 1.2 });
});
out.charmMountain = charm((a) => { // Mt Rainier
  a.fill('M8 140 L46 72 L60 88 L78 50 L112 140 Z', 'blue');
  a.fill('M66 74 L78 50 L92 78 L84 72 L76 80 Z', 'paper');
  a.ink('M8 140 L46 72 L60 88 L78 50 L112 140');
  a.ink('M66 74 L76 80 L84 72 L92 78', { w: 1.4 });
  a.line(6, 140, 114, 140);
});
out.charmBook = charm((a) => {
  a.fill('M26 50 L94 50 L94 140 L26 140 Z', 'cobalt');
  a.fill('M70 140 L70 162 L76 155 L82 162 L82 140 Z', 'mustard');
  a.box(26, 50, 68, 90);
  a.line(36, 50, 36, 140, { w: 1.4 });
  a.ink('M70 140 L70 162 L76 155 L82 162 L82 140', { w: 1.4 });
});
out.charmCamera = charm((a) => {
  a.fill('M12 66 L108 66 L108 138 L12 138 Z', 'mustard');
  a.fill('M38 52 L66 52 L66 66 L38 66 Z', 'mustard');
  a.circleFill(60, 102, 34, 'cobalt');
  a.box(12, 66, 96, 72);
  a.box(38, 52, 28, 14, { w: 1.5 });
  a.circle(60, 102, 46);
  a.circle(60, 102, 26, { w: 1.4 });
  a.box(88, 74, 12, 8, { w: 1.2 });
});
out.charmMeditation = charm((a) => { // a small candle
  a.fill('M42 86 L78 86 L78 152 L42 152 Z', 'mustard');
  a.fill('M60 52 C70 64 70 78 60 80 C50 78 50 64 60 52 Z', 'red');
  a.box(42, 86, 36, 66);
  a.ink('M60 52 C70 64 70 78 60 80 C50 78 50 64 60 52 Z', { w: 1.5 });
  a.line(60, 80, 60, 86, { w: 1.4 });
  a.ink('M34 152 L86 152', { w: 2.4 });
});

/* 6. Oak rack the charms hang from. */
{
  const a = drawing(1000, 70);
  a.fill('M16 14 L984 14 L984 50 L16 50 Z', 'kraft');
  a.box(16, 14, 968, 36);
  a.ink('M60 26 C260 22 420 32 700 26 S900 28 950 25', { w: 1.1 });
  a.ink('M90 40 C300 36 520 44 760 38', { w: 1.1 });
  a.circle(40, 32, 10, { w: 1.4 }); a.circle(960, 32, 10, { w: 1.4 });
  out.rack = a.done();
}

/* 7. Register for the Say hi counter. */
{
  const a = drawing(360, 290);
  a.fill('M34 118 L326 118 L346 278 L14 278 Z', 'red');
  a.fill('M218 56 L320 56 L320 118 L218 118 Z', 'mustard');
  a.ink('M34 118 L326 118 L346 278 L14 278');
  a.line(14, 278, 34, 118);
  a.box(218, 56, 102, 62);
  a.letter(269, 92, 'THANK YOU', 14);
  a.box(64, 104, 120, 14, { w: 1.6 }); // receipt slot
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    a.fill(`M${60 + c * 34} ${150 + r * 30} l24 0 l0 18 l-24 0 Z`, 'paper');
    a.box(60 + c * 34, 150 + r * 30, 24, 18, { w: 1.3 });
  }
  a.box(214, 150, 92, 78, { w: 1.4 });
  a.letter(260, 196, 'COME AGAIN!', 12);
  a.line(20, 246, 340, 246, { w: 1.5 });
  a.circle(180, 262, 8, { w: 1.3 });
  out.register = a.done();
}

/* 8. A hand-drawn divider. */
{
  const a = drawing(1000, 24);
  a.ink('M10 12 C200 8 380 15 470 11', { w: 1.6 });
  a.ink('M530 12 C700 15 820 9 990 12', { w: 1.6 });
  a.fill('M500 2 L510 12 L500 22 L490 12 Z', 'red');
  a.ink('M500 2 L510 12 L500 22 L490 12 Z', { w: 1.4 });
  out.divider = a.done();
}

const body = `// GENERATED by scripts/draw-art.mjs. Do not edit by hand; edit the script and run \`npm run art\`.
// These are DRAFT drawings. Tam redraws each chosen one by hand before it goes live.
import type { Drawing } from './types';

export const drawings = ${JSON.stringify(out)} satisfies Record<string, Drawing>;

export type DrawingName = keyof typeof drawings;
`;
writeFileSync('components/art/drawings.ts', body);
console.log('wrote components/art/drawings.ts', Math.round(body.length / 1024) + 'KB', Object.keys(out).join(', '));
