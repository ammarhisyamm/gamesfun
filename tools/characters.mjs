// People and animals. Built from the same shapes, light and palette as the village,
// then given hand-placed pixel faces. Local front is +y.
import { Mesh, mat, render, VIEW, hash } from './render.mjs';
import { X, kawung, parang, lurik } from './models.mjs';
import { BASE } from './palette.mjs';
const PI = Math.PI, m = (r, o = 0, tex = null) => mat(r, tex, { o });
export const CAST = {
  sekar:  { skin: 'skin', hair: 'hair', style: 'pony', top: m('red'), skirt: m('blue', 0, kawung('blue', .26)), len: .5, sash: m('gold'), hairpin: 'cream' },
  bima:   { skin: 'skin', hair: 'hair', style: 'messy', top: m('blue', .2, lurik('blue', 'cream', .2)), legs: m('wood'), shorts: 1, sash: m('red', 0, kawung('red', .24)) },
  eyang:  { skin: 'skin', hair: 'grey', style: 'konde', top: m('green'), skirt: m('wood', 0, parang('wood', .3)), len: .1, glasses: 1, sash: m('gold'), old: 1, s: .95 },
  karto:  { skin: 'tan', hair: 'grey', style: 'short', hat: 'caping', top: m('cream', -.2, lurik('cream', 'wood', .2)), legs: m('blue', -1), shorts: 1, mustache: 1, scarf: m('red', 0, kawung('red', .22)), old: 1, s: 1.04 },
  ratna:  { skin: 'skin', hair: 'hair', style: 'hijab', hijab: m('pink'), top: m('violet'), skirt: m('violet', -.7), len: .06, apron: m('cream') },
  jaka:   { skin: 'tan', hair: 'hair', style: 'short', hat: 'blangkon', top: m('hair', 1.2, (p, n, [u]) => (u * 12 % 1) < .3 ? ['gold', -1] : 0), skirt: m('wood', 0, kawung('wood', .28)), len: .1, brows: 1, s: 1.06 },
  laras:  { skin: 'skin', hair: 'hair', style: 'braid', top: m('gold'), skirt: m('violet', 0, parang('violet', .3)), len: .1, apron: m('blue'), flower: 'cream' },
  dimas:  { kid: 1, skin: 'tan', hair: 'hair', style: 'spiky', top: m('red', 0, (p, n, uv, l) => l[2] > .62 && l[2] < .72 ? ['cream', 0] : 0), legs: m('cream', -.6), shorts: 1, s: .8 },
  umar:   { skin: 'tan', hair: 'hair', style: 'messy', top: m('cream', 0, (p, n, uv, l) => (l[2] * 9 % 1) < .45 ? ['blue', 0] : 0), legs: m('blue', -.6), shorts: 1, scarf: m('gold', 0, kawung('gold', .22, 'red')), brows: 1, s: 1.05 },
  wiryo:  { skin: 'tan', hair: 'grey', style: 'short', top: m('violet', -.6, lurik('violet', 'hair', .2)), skirt: m('blue', -.4, kawung('blue', .3)), len: .1, mustache: 1, sash: m('gold'), scarf: m('cream', -.2), old: 1, s: .98 },
  // the little garden helpers that step out of the wayang screen
  puna:   { kid: 1, skin: 'cream', hair: 'hair', style: 'konde', top: m('gold', 0, kawung('gold', .2, 'red')), skirt: m('red', 0, kawung('red', .24)), len: .2, brows: 1, s: .62 },
};
// pose: {w: walk phase -1..1, arm: 0..1 raise (work), t: tool}
// SIZE: overall height next to doors. TALL: body stretch. HEAD: head size. HZ: where the head sits.
export const SIZE = .83, TALL = 1.36, HEAD = .72, HZ = 1.43;
export function person(c, dir = 0, pose = {}) {
  const M = new Mesh(), S = (c.s || 1) * SIZE, w = pose.w || 0, bob = Math.abs(w) * .05; M.push(0, 0, 0, dir, S); const sk = m(c.skin), hz = 1.18 + bob, f = X.woodD;
  // legs
  for (const s of [-1, 1]) { M.grp(); const y = s * w * .2, lift = Math.max(0, s * w) * .08; if (c.skirt) M.ell(s * .12, .06 + y * .8, .06 + lift, .1, .15, .07, f, { u: 8, v: 5 }); else { M.cyl([s * .13, y, .08 + lift], [s * .12, 0, .42], .085, .11, c.shorts ? sk : c.legs, { u: 8 }); if (c.shorts) M.cyl([s * .125, y * .5, .24], [s * .11, 0, .5], .14, .14, c.legs, { u: 9 }); M.ell(s * .13, .05 + y, .06 + lift, .1, .15, .07, f, { u: 8, v: 5 }); } }
  // body
  M.grp(); if (c.skirt) { M.cyl([0, 0, c.len > .3 ? .24 : .07], [0, 0, .58 + bob], c.len > .3 ? .33 : .29, .225, c.skirt, { u: 16 }); if (c.len > .3) for (const s of [-1, 1]) M.cyl([s * .11, w * s * .1, .08], [s * .11, 0, .34], .075, .085, sk, { u: 7 }); }
  M.grp(); M.cyl([0, 0, .44 + bob], [0, 0, .9 + bob], .245, .17, c.top, { u: 16 }); M.ell(0, 0, .88 + bob, .19, .16, .1, c.top);
  if (c.sash) { M.grp(); M.cyl([0, 0, .5 + bob], [0, 0, .6 + bob], .265, .25, c.sash, { u: 14 }); }
  if (c.apron) { M.grp(); const a = i => (i / 6 - .5) * 1.9; for (let i = 0; i < 6; i++) { const q = (i, z, r) => [Math.sin(a(i)) * r, Math.cos(a(i)) * r, z + bob]; M.quad(q(i, .16, .32), q(i + 1, .16, .32), q(i + 1, .72, .235), q(i, .72, .235), c.apron, [Math.sin(a(i + .5)), Math.cos(a(i + .5)), .1]); } }
  // arms
  for (const s of [-1, 1]) { M.grp(); const sw = -s * w * .22, up = (pose.arm || 0), hx = s * (.3 - .12 * up), hy = sw + .05 + .3 * up, h = .5 + bob + .32 * up; M.cyl([s * .19, 0, .84 + bob], [s * .28, (sw + hy) * .4, (h + .84 + bob) / 2], .085, .085, c.top, { u: 8 }); M.cyl([s * .28, (sw + hy) * .4, (h + .84 + bob) / 2], [hx, hy, h], .08, .065, c.shorts || c.len > .3 ? sk : c.top, { u: 8 }); M.ell(hx, hy, h, .075, .075, .075, sk, { u: 8, v: 6 }); }
  if (pose.t) { M.grp(); const z = .82 + bob; if (pose.t == 'cangkul') { M.cyl([0, .1, z - .2], [0, .78, z + (pose.arm > .7 ? .4 : -.35)], .035, .035, X.bambooY, { u: 5 }); M.box(-.13, .74, z + (pose.arm > .7 ? .3 : -.6), .13, .82, z + (pose.arm > .7 ? .55 : -.33), X.grey); } else if (pose.t == 'gembor') { M.cyl([0, .38, z - .12], [0, .38, z + .12], .15, .14, X.blue, { u: 10 }); M.cyl([0, .48, z - .05], [0, .74, z + .08], .035, .05, X.blue, { u: 6 }); } }
  if (c.scarf) { M.grp(); M.cyl([0, 0, .86 + bob], [0, 0, .98 + bob], .22, .17, c.scarf, { u: 12 }); M.box(.06, .13, .55 + bob, .2, .2, .9 + bob, c.scarf); }
  for (const t of M.t) for (const p of [t.a, t.b, t.c]) p[2] *= TALL;
  // head
  const hy = HZ + bob * TALL; M.grp().cyl([0, 0, hy - .32], [0, 0, hy - .16], .075, .07, sk, { u: 8 }); M.push(0, 0, hy - hz * HEAD, 0, HEAD); M.grp(); const hh = c.style == 'hijab'; M.ell(0, 0, hz + .02, .37, .345, .35, mat(c.skin, (p, n) => [c.skin, n[2] < -.62 ? 1 : n[0] * .75 - n[1] * .35 + (n[2] < 0 ? -n[2] * .3 : 0) > .62 ? 2 : 3, 1], { noshade: 1 }), { u: 22, v: 16 }); if (!hh) for (const s of [-1, 1]) M.ell(s * .365, -.02, hz - .04, .06, .07, .09, sk, { u: 8, v: 6 });
  const H = m(c.hair, 0, (p, n, uv, l) => (hash(Math.floor((Math.atan2(l[0], l[1])) * 7), 3) - .5) * 1.1 + (n[2] > .55 && n[2] < .8 ? .8 : 0)); M.grp();
  const cap = (front, low = -.25) => { M.ell(0, -.05, hz + .06, .405, .375, .375, H, { u: 24, v: 14, lo: .32 }); M.ell(0, -.13, hz, .4, .3, .37, H, { u: 20, v: 14, lo: low * 2 }); for (let i = -3; i <= 3; i++) M.ell(i * .1, .27 - Math.abs(i) * .035, hz + .27 - (front ? Math.abs(i) * .02 : 0), .085, .085, .085, H, { u: 7, v: 6 }); };
  if (c.style == 'pony') { cap(1); M.grp(); M.ell(.0, -.42, hz + .2, .12, .12, .12, X.gold, { u: 8, v: 6 }); M.ell(0, -.52, hz + .02, .15, .14, .26, H); M.ell(0, -.55, hz - .22, .1, .1, .16, H); for (const s of [-1, 1]) M.ell(s * .34, .1, hz - .02, .06, .09, .2, H, { u: 7, v: 6 }); }
  if (c.style == 'messy' || c.style == 'spiky') { cap(1); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .22 + (i % 3) * .06; M.cyl([Math.cos(a) * r, Math.sin(a) * r - .05, hz + .3], [Math.cos(a) * r * 1.55, Math.sin(a) * r * 1.55 - .05, hz + (c.style == 'spiky' ? .55 : .45)], .12, .01, H, { u: 6 }); } }
  if (c.style == 'konde') { cap(1); M.grp(); M.ell(0, -.42, hz + .12, .2, .16, .19, H); M.ell(.1, -.5, hz + .24, .05, .05, .05, X.gold, { u: 6, v: 5 }); }
  if (c.style == 'braid') { cap(1); M.grp(); for (let i = 0; i < 5; i++) M.ell(.3 - i * .012, .1 + i * .03, hz - .14 - i * .13, .1 - i * .008, .1 - i * .008, .085, H, { u: 8, v: 6 }); M.ell(.26, .24, hz - .8, .06, .06, .06, X.red, { u: 6, v: 5 }); }
  if (c.style == 'short') cap(0);
  if (c.flower) { M.grp(); for (let i = 0; i < 5; i++) M.ell(-.3 + Math.cos(i * 1.26) * .07, .2, hz + .22 + Math.sin(i * 1.26) * .07, .055, .045, .055, m(c.flower), { u: 6, v: 5 }); M.ell(-.3, .25, hz + .22, .04, .03, .04, X.gold, { u: 5, v: 4 }); }
  if (hh) { const J = c.hijab; M.grp(); M.ell(0, -.06, hz + .03, .43, .37, .41, J, { u: 24, v: 16 }); const N = 18; for (let i = 0; i < N; i++) { const a = i / N * 2 * PI, b = (i + 1) / N * 2 * PI, q = (a, r, y) => [Math.cos(a) * r, y - Math.abs(Math.sin(a)) * .02, hz - .02 + Math.sin(a) * r * 1.02]; M.quad(q(a, .3, .27), q(b, .3, .27), q(b, .41, .1), q(a, .41, .1), J, [Math.cos(a) * .7, .6, Math.sin(a) * .7 + .1]); } M.grp(); M.cyl([0, 0, .72 + bob], [0, .0, hz - .2], .32, .2, J, { u: 16 }); M.ell(.12, .24, .86 + bob, .04, .03, .04, X.gold, { u: 6, v: 5 }); }
  if (c.hat == 'caping') { M.grp(); M.cyl([0, -.1, hz + .24], [0, -.1, hz + .6], .62, .03, mat('weave', (p, n, [u, v]) => (v * 9 % 1 < .22 ? -.9 : 0) + (u * 16 % 1 < .15 ? -.5 : 0)), { u: 22 }); }
  if (c.hat == 'blangkon') { M.grp(); const b = m('wood', -.5, kawung('wood', .2, 'weave')); M.ell(0, -.04, hz + .1, .425, .4, .36, b, { u: 22, v: 12, lo: .16 }); M.cyl([0, -.03, hz + .1], [0, -.03, hz + .2], .43, .425, m('wood', .8), { u: 20, open: 1 }); M.ell(0, -.44, hz + .12, .12, .1, .12, b, { u: 10, v: 8 }); }
  M.pop(); M.pop(); return { M, hz: hy * S, S: S * HEAD, dir };
}
const proj = (v, p) => { const k = Math.SQRT1_2 * v.S; return [(p[0] - p[1]) * k, (p[0] + p[1]) * k * Math.sin(v.e) - p[2] * v.S * Math.cos(v.e)]; };
const put = (o, x, y, r, l) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < o.w && y < o.h && o.px[y * o.w + x]) o.px[y * o.w + x] = BASE[r] + l; };
export const CW = 32, CH = 46, CY = 40;
export function sprite(c, d, pose) { const dir = d * PI / 4, P = person(c, dir, pose), o = render(P.M, { w: CW, h: CH, ox: CW / 2, oy: CY, sres: 40, frame: false });
  const at = a => { const r = .35 * P.S, q = dir + PI / 2 + a; return [Math.cos(q) * r, Math.sin(q) * r]; }, view = PI / 4; // camera azimuth 45deg
  for (const s of [-1, 1]) { const a = -s * .42, [x, y] = at(a), q = dir + PI / 2 + a, vis = Math.cos(q - view); if (vis < .3) continue; const [X, Y] = proj(VIEW, [x, y, P.hz - .03 * P.S]); const ex = Math.floor(X + o.ox), ey = Math.floor(Y + o.oy); const id = o.px[ey * o.w + ex]; if (!id) continue;
    const small = 1; if (small) { put(o, ex, ey, 'hair', pose.blink ? 3 : 0); if (!pose.blink) put(o, ex, ey + 1, 'hair', 0); } else if (pose.blink || c.closed) { put(o, ex, ey + 1, 'hair', 1); put(o, ex + (vis > .7 ? 1 : 0), ey + 1, 'hair', 1); } else { for (let i = 0; i < 3; i++) put(o, ex, ey + i - 1, 'hair', 0); if (vis > .62) { const k = X > 0 ? -1 : 1; for (let i = 0; i < 3; i++) put(o, ex + k, ey + i - 1, 'hair', i ? 0 : 1); put(o, ex + (k > 0 ? 0 : -1), ey - 1, 'cream', 4); } }
    if (c.glasses) put(o, ex + (X > 0 ? -1 : 1), ey, 'gold', 2);
    const [bx, by] = at(-s * .72), bv = Math.cos(dir + PI / 2 - s * .72 - view); if (bv > .35) { const [U, V] = proj(VIEW, [bx, by, P.hz - .15 * P.S]); put(o, U + o.ox, V + o.oy, c.skin == 'tan' ? 'roof' : 'pink', 3); } }
  const mv = Math.cos(dir + PI / 2 - view); if (mv > .55) { const [x, y] = at(0), [U, V] = proj(VIEW, [x, y, P.hz - .16 * P.S]); if (c.mustache) for (let i = -1; i < 2; i++) put(o, U + o.ox + i, V + o.oy, 'grey', 3); }
  return o; }
// close-up for dialogue. mood: 0 calm, 1 happy, 2 sad
export const PS = 72;
export function portrait(c, mood = 0) { const v = { S: 90 / SIZE / (c.s || 1), e: .13 }, dir = -PI / 4 + .2, P = person(c, dir, {}), oy = 39 + P.hz * v.S * Math.cos(v.e) + (c.hat == 'caping' ? 3 : 0), o = render(P.M, { w: PS, h: PS, ox: PS / 2, oy, view: v, sres: 90, gap: .1, big: 1, sun: [-.35, .75, .55].map((q, i, a) => q / Math.hypot(...a)) });
  const face = (a, dz) => { const q = dir + PI / 2 + a, r = .36 * P.S * Math.cos(Math.asin(Math.min(.9, Math.abs(dz) / .35))); const [X, Y] = proj(v, [Math.cos(q) * r, Math.sin(q) * r, P.hz + dz * P.S]); return [Math.round(X + o.ox), Math.round(Y + o.oy)]; };
  const br = c.hair == 'grey' ? ['grey', 1] : ['hair', 1], iris = c.skin == 'tan' ? ['wood', 2] : ['wood', 1], bl = c.skin == 'tan' ? ['roof', 3] : ['pink', 3];
  for (const s of [-1, 1]) { const [x, y] = face(-s * .46, -.02), k = X => x + X * (s < 0 ? 1 : 1);
    if (mood == 1 || (c.old && mood != 2 && c.glasses)) { [[-3, 1], [-2, 0], [-1, -1], [0, -1], [1, -1], [2, 0], [3, 1]].forEach(([a, b]) => { put(o, k(a), y + b, 'hair', 0); put(o, k(a), y + b + 1, 'hair', 1); }); }
    else { for (let j = -4; j <= 4; j++) for (let i = -2; i <= 2; i++) { if (Math.abs(i) == 2 && Math.abs(j) == 4) continue; put(o, k(i), y + j, j < 1 ? 'hair' : iris[0], j < 1 ? 0 : iris[1]); } put(o, k(-1), y - 2, 'cream', 4); put(o, k(0), y - 2, 'cream', 4); put(o, k(-1), y - 1, 'cream', 4); put(o, k(1), y + 2, 'cream', 3); for (let i = -3; i <= 3; i++) put(o, k(i), y - 4 - (Math.abs(i) < 2 ? 1 : 0), 'hair', 0); }
    for (let i = -3; i <= 3; i++) { const t = mood == 2 ? (i * s < 0 ? -1 : 1) * (Math.abs(i) > 1 ? 1 : 0) : (Math.abs(i) > 2 ? 1 : 0); put(o, k(i), y - 9 + t, ...br); if (c.brows) put(o, k(i), y - 8 + t, ...br); }
    if (c.glasses) for (let q = 0; q < 40; q++) { const a = q / 40 * 2 * PI; put(o, Math.round(x + Math.cos(a) * 7), Math.round(y + Math.sin(a) * 6), 'gold', 2); }
    const [u, w] = face(-s * .72, -.13); for (let i = -2; i <= 2; i++) for (let j = 0; j < 2; j++) if ((i + j) & 1 || Math.abs(i) < 2) put(o, u + i, w + j, ...bl); }
  if (c.glasses) { const [a, y] = face(0, -.02); for (let i = -3; i < 4; i++) put(o, a + i, y - 1, 'gold', 2); }
  const [x, y] = face(0, -.17), dk = c.skin == 'tan' ? ['tan', 1] : ['skin', 1]; put(o, x, y - 5, ...dk); put(o, x + 1, y - 5, ...dk);
  if (mood == 1) { for (let i = -3; i <= 3; i++) { put(o, x + i, y - (Math.abs(i) == 3 ? 1 : 0), 'red', 0); if (Math.abs(i) < 3) put(o, x + i, y + 1, 'red', 1); if (Math.abs(i) < 2) put(o, x + i, y + 2, 'red', 3); } } else if (mood == 2) [[-2, 1], [-1, 0], [0, 0], [1, 0], [2, 1]].forEach(([a, b]) => put(o, x + a, y + b, 'red', 0)); else [[-2, 0], [-1, 1], [0, 1], [1, 1], [2, 0]].forEach(([a, b]) => put(o, x + a, y + b, 'red', 1));
  if (c.mustache) for (let i = -6; i <= 6; i++) for (let j = 0; j < 3 - Math.floor(Math.abs(i) / 3); j++) put(o, x + i, y - 3 + j + (Math.abs(i) > 4 ? 1 : 0), 'grey', j ? 2 : 3);
  if (c.old) for (const s of [-1, 1]) { const [a, b] = face(-s * .62, -.1); put(o, a + s * 1, b + 4, ...dk); put(o, a, b + 5, ...dk); }
  return o; }

// ---------- animals ----------
const eye = (M, x, y, z, r = .04) => { M.grp(); for (const s of [-1, 1]) M.ell(s * x, y, z, r, r, r, X.dark, { u: 6, v: 5 }); };
export const ANIMALS = {
  ayam: (M, f) => { const c = m('cream'), z = .3; for (const s of [-1, 1]) M.cyl([s * .07, f ? s * .06 : 0, 0], [s * .06, 0, .18], .025, .025, X.gold, { u: 5 }); M.grp(); M.ell(0, 0, z, .17, .25, .17, c); M.ell(0, -.25, z + .14, .06, .12, .16, X.pot, { u: 8, v: 6 }); for (const s of [-1, 1]) M.ell(s * .15, -.03, z + .02, .05, .16, .1, m('weave'), { u: 8, v: 6 }); const p = f == 2; M.grp(); M.ell(0, p ? .32 : .2, p ? .17 : z + .25, .11, .11, .13, c); M.cyl([0, p ? .4 : .28, p ? .14 : z + .24], [0, p ? .48 : .39, p ? .06 : z + .22], .045, .01, X.gold, { u: 5 }); M.ell(0, p ? .28 : .19, p ? .32 : z + .4, .03, .09, .06, X.red, { u: 6, v: 5 }); eye(M, .1, p ? .35 : .23, p ? .19 : z + .28, .03); },
  bebek: (M, f) => { const c = m('cream', .3); M.ell(0, 0, .1, .19, .3, .15, c); M.ell(0, -.28, .2, .07, .1, .08, c, { u: 8, v: 6 }); M.grp(); M.cyl([0, .18, .15], [0, .24, .38], .08, .07, c); M.ell(0, .25, .42, .11, .12, .11, m('green')); M.ell(0, .38, .39, .07, .09, .03, X.gold, { u: 7, v: 5 }); eye(M, .1, .28, .45, .03); },
  kucing: (M, f) => { const t = mat('roof', (p, n, uv, l) => (Math.sin(l[1] * 22) > .5 ? -1 : .4)), sit = f == 2; if (sit) { M.ell(0, -.05, .2, .17, .2, .22, t); M.ell(0, .1, .12, .1, .12, .12, X.cream); } else { for (const s of [-1, 1]) for (const q of [-1, 1]) M.cyl([s * .09, q * .18 + (f ? s * q * .07 : 0), 0], [s * .08, q * .16, .2], .045, .05, t, { u: 6 }); M.ell(0, 0, .26, .14, .28, .14, t); } M.grp(); const hy = sit ? .1 : .32, hz = sit ? .5 : .42; M.ell(0, hy, hz, .18, .16, .16, t); M.ell(0, hy + .13, hz - .05, .08, .05, .06, X.cream, { u: 8, v: 6 }); for (const s of [-1, 1]) M.cyl([s * .11, hy, hz + .1], [s * .13, hy, hz + .26], .07, .01, t, { u: 5 }); eye(M, .08, hy + .14, hz + .02, .03); M.grp(); let p = [0, -.22, sit ? .1 : .3]; for (let i = 1; i < 5; i++) { const q = [sit ? i * .07 : 0, -.22 - i * .07 + (sit ? .03 * i : 0), (sit ? .08 : .3 + i * .09)]; M.cyl(p, q, .045, .04, t, { u: 6 }); p = q; } },
  kerbau: (M, f) => { const c = m('hair', 1), d = m('hair', .3); for (const s of [-1, 1]) for (const q of [-1, 1]) M.cyl([s * .26, q * .5, 0], [s * .25, q * .48, .5], .12, .15, d, { u: 8 }); M.grp(); M.ell(0, 0, .78, .42, .82, .42, c); M.ell(0, .45, .95, .32, .36, .32, c); M.grp(); M.ell(0, 1, f ? .72 : .88, .22, .3, .23, c); M.ell(0, 1.25, f ? .62 : .78, .17, .12, .14, m('grey', -1)); for (const s of [-1, 1]) { M.ell(s * .32, .86, f ? .84 : 1, .16, .06, .08, c, { u: 8, v: 6 }); let p = [s * .16, .92, f ? 1 : 1.08]; for (let i = 1; i <= 5; i++) { const a = i / 5, q = [s * (.16 + .42 * Math.sin(a * 2)), .92 - a * .35, (f ? .92 : 1.08) + a * .22]; M.cyl(p, q, .07 * (1.15 - a), .07 * (1 - a) + .01, X.grey, { u: 6 }); p = q; } } eye(M, .19, 1.12, f ? .78 : .94, .045); M.cyl([0, -.8, .9], [.05, -.9, .35], .03, .05, d, { u: 5 }); },
};
export function animal(k, d, f, w, h, cy) { const M = new Mesh(); M.push(0, 0, 0, d * PI / 4, { ayam: .66, kucing: .64, bebek: .72, kerbau: .86 }[k]); ANIMALS[k](M, f); return render(M, { w, h, ox: w / 2, oy: cy, sres: 40, frame: false }); }
