// People and animals. Built from the same shapes, light and palette as the village,
// then given hand-placed pixel faces. Local front is +y.
import { Mesh, mat, render, VIEW, hash, R } from './render.mjs';
import { X, kawung, parang, lurik } from './models.mjs';
import { pal } from './palette.mjs';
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
  tari:   { skin: 'skin', hair: 'hair', style: 'bob', top: m('white'), skirt: m('blue', -.2), len: .3, coat: m('white'), scarf: m('green', .3), pin: 'red' },
  ayu:    { skin: 'skin', hair: 'wood', style: 'konde', top: m('pink', 0, kawung('pink', .24)), skirt: m('green', -.4, parang('green', .3)), len: .1, sash: m('gold'), flower: 'pink', apron: m('gold', .4) },
  bayu:   { skin: 'tan', hair: 'wood', style: 'messy', top: m('green', 0, lurik('green', 'gold', .22)), legs: m('wood', -.4), sash: m('red', 0, kawung('red', .22)), scarf: m('red'), s: 1.03 },
  hasan:  { skin: 'tan', hair: 'grey', style: 'short', hat: 'peci', top: m('white', -.1), skirt: m('green', -.3, (p, n, [u, v]) => (u * 14 % 1 < .16 || v * 9 % 1 < .16) ? 1 : 0), len: .1, mustache: 1, old: 1, s: 1 },
  togar:  { skin: 'tan', hair: 'hair', style: 'short', hat: 'ikat', top: m('stone', -1.4), legs: m('hair', .6), apron: m('wood', .3), beard: 1, brows: 1, s: 1.08 },
  // the people you meet when you take the minibus
  rukmi:  { skin: 'skin', hair: 'grey', style: 'konde', top: m('violet', .2, kawung('violet', .3)), skirt: m('hair', .4, parang('hair', .3)), len: .1, sash: m('pink'), scarf: m('cream', 0), flower: 'gold', old: 1, s: .97 },
  seno:   { skin: 'skin', hair: 'hair', style: 'short', hat: 'blangkon', top: m('red', -.5, lurik('red', 'hair', .2)), skirt: m('wood', 0, parang('wood', .3)), len: .1, glasses: 1, sash: m('gold'), s: 1.04 },
  mei:    { skin: 'skin', hair: 'hair', style: 'bob', top: m('cream', .2), skirt: m('red', -.2), len: .3, glasses: 1, scarf: m('red', .2), pin: 'gold' },
  asep:   { skin: 'tan', hair: 'hair', style: 'short', hat: 'ikat', top: m('blue', .3, lurik('blue', 'cream', .24)), legs: m('stone', -.8), scarf: m('cream'), mustache: 1, s: 1.02 },
  euis:   { skin: 'tan', hair: 'hair', style: 'braid', hat: 'caping', top: m('green', .3), skirt: m('pink', -.3, kawung('pink', .26)), len: .1, scarf: m('gold', 0, kawung('gold', .22, 'red')) },
  dadang: { skin: 'tan', hair: 'grey', style: 'short', hat: 'peci', top: m('white', -.3), legs: m('green', -.8), scarf: m('green', 0, kawung('green', .24)), beard: 1, old: 1, s: .98 },
  // the little garden helpers that step out of the wayang screen
  rangga: { skin: 'skin', hair: 'hair', style: 'quiff', top: m('cream', .1), legs: m('blue', -.8), apron: m('red', 0, lurik('red', 'cream', .24)), brows: 1, s: 1.02 },
  damar:  { skin: 'tan', hair: 'hair', style: 'wavy', top: m('white', -.2), legs: m('wood', -.4), apron: m('weave', .2), glasses: 1, s: 1.04 },
  // what women wear for prayer
  mukena: { skin: 'skin', hair: 'hair', style: 'hijab', hijab: m('cream', .5), top: m('cream', .3), skirt: m('cream', .2, (p, n, [u, v]) => v < .08 ? ['pink', .6] : 0), len: .02 },
  // people who work and stroll in the city
  wati:   { skin: 'skin', hair: 'hair', style: 'hijab', hijab: m('gold', .2), top: m('roof', .3), skirt: m('hair', .8), len: .06, scarf: m('red') },
  lukman: { skin: 'tan', hair: 'hair', style: 'short', top: m('blue', -.4), legs: m('hair', .5), glasses: 1, scarf: m('gold', 0, (p, n, [u]) => (u * 9 % 1) < .5 ? ['red', 0] : 0), s: 1.03 },
  sari:   { skin: 'skin', hair: 'wood', style: 'braid', top: m('white'), legs: m('blue', -1), apron: m('green', .3), pin: 'gold' },
  rina:   { skin: 'tan', hair: 'hair', style: 'hijab', hijab: m('blue', .5), top: m('white', -.1), skirt: m('stone', -.8), len: .2, sash: m('blue') },
  yoga:   { skin: 'skin', hair: 'hair', style: 'messy', top: m('lime', -.5, (p, n, uv, l) => l[2] > .6 && l[2] < .72 ? ['cream', 0] : 0), legs: m('blue', -.9), s: 1.03 },
  caca:   { kid: 1, skin: 'skin', hair: 'hair', style: 'bob', top: m('pink', .2), skirt: m('gold', .1), len: .3, pin: 'red', s: .78 },
  puna:   { kid: 1, skin: 'cream', hair: 'hair', style: 'konde', top: m('gold', 0, kawung('gold', .2, 'red')), skirt: m('red', 0, kawung('red', .24)), len: .2, brows: 1, s: .62 },
};
// what the village barber can do: the player, with three more haircuts each
Object.assign(CAST, { sekarb: { ...CAST.sekar, style: 'bob', pin: 'gold', hairpin: 0 }, sekarc: { ...CAST.sekar, style: 'braid', flower: 'cream', hairpin: 0 }, sekard: { ...CAST.sekar, style: 'hijab', hijab: m('cream', .1), hairpin: 0 }, bimab: { ...CAST.bima, style: 'short' }, bimac: { ...CAST.bima, style: 'quiff' }, bimad: { ...CAST.bima, style: 'short', hat: 'peci' } });
export const PEMAIN = /^(sekar|bima)[bcd]?$/;
// pose: {w: walk phase -1..1, arm: 0..1 raise (work), t: tool}
// SIZE: overall height next to doors. TALL: body stretch. HEAD: head size. HZ: where the head sits.
export const SIZE = .82, TALL = 1.1, HEAD = .83, HZ = 1.27;
export function person(c, dir = 0, pose = {}) {
  if (c.hat == 'caping' && (pose.lie || pose.ruku || pose.sujud)) c = { ...c, hat: 0 };
  const low = pose.sit || pose.sila || pose.sujud, D = pose.sujud ? .2 : low ? .44 : 0, wrap = c.skirt || c.legs; // folded legs: the body sinks by D
  const M = new Mesh(), S = (c.s || 1) * SIZE, w = pose.w || 0, bob = Math.abs(w) * .05; M.push(0, 0, 0, dir, S); const sk = m(c.skin), hz = 1.18 + bob, f = X.woodD;
  // legs
  if (pose.ride) for (const s of [-1, 1]) { M.grp(); M.cyl([s * .1, .02, .46], [s * .3, .2, .36], .12, .1, c.skirt || c.legs, { u: 9 }); M.cyl([s * .3, .2, .36], [s * .33, .1, .06], .085, .07, sk, { u: 8 }); M.ell(s * .33, .15, .03, .08, .13, .06, f, { u: 8, v: 5 }); }
  else if (pose.sit) for (const s of [-1, 1]) { M.grp(); const cloth = c.skirt && c.len <= .3; M.cyl([s * .11, -.02, .1], [s * .15, .36, .07], .15, .125, wrap, { u: 9 }); M.cyl([s * .15, .37, .06], [s * .14, .4, -.33], cloth ? .125 : .09, cloth ? .125 : .075, cloth || !c.shorts && !c.skirt ? wrap : sk, { u: 8 }); M.ell(s * .14, .46, -.38, .1, .15, .07, f, { u: 8, v: 5 }); }
  else if (pose.sila) { M.grp(); if (c.skirt) M.ell(0, .14, .09, .4, .34, .12, wrap, { u: 16, v: 8 }); for (const s of [-1, 1]) { if (!c.skirt) M.cyl([s * .12, .02, .11], [s * .36, .22, .1], .13, .11, wrap, { u: 8 }); M.grp().cyl([s * .34, .24, .09], [-s * .06, .38, .07], .09, .07, c.skirt ? wrap : c.shorts ? sk : wrap, { u: 7 }); M.ell(-s * .12, .38, .06, .11, .08, .06, sk, { u: 7, v: 5 }); } }
  else if (pose.sujud) { M.grp().ell(0, -.06, .36, .27, .25, .22, wrap, { u: 14, v: 9 }); for (const s of [-1, 1]) { M.cyl([s * .12, -.02, .34], [s * .13, .1, .1], .15, .13, wrap, { u: 8 }); M.cyl([s * .13, .1, .09], [s * .13, -.32, .08], .11, .09, wrap, { u: 8 }); M.ell(s * .13, -.4, .08, .08, .08, .08, sk, { u: 7, v: 5 }); } }
  else for (const s of [-1, 1]) { M.grp(); const y = s * w * .2, lift = Math.max(0, s * w) * .08; if (c.skirt) M.ell(s * .12, .06 + y * .8, .06 + lift, .1, .15, .07, f, { u: 8, v: 5 }); else { M.cyl([s * .13, y, .08 + lift], [s * .12, 0, .42], .085, .11, c.shorts ? sk : c.legs, { u: 8 }); if (c.shorts) M.cyl([s * .125, y * .5, .24], [s * .11, 0, .5], .14, .14, c.legs, { u: 9 }); M.ell(s * .13, .05 + y, .06 + lift, .1, .15, .07, f, { u: 8, v: 5 }); } }
  if (pose.ruku) M.grp().ell(0, -.03, .56, .25, .22, .2, wrap, { u: 14, v: 9 });
  const n0 = M.t.length;
  // body
  M.grp(); if (c.skirt && !pose.ride && !low) { M.cyl([0, 0, c.len > .3 ? .24 : .07], [0, 0, .58 + bob], c.len > .3 ? .33 : .29, .225, c.skirt, { u: 16 }); if (c.len > .3) for (const s of [-1, 1]) M.cyl([s * .11, w * s * .1, .08], [s * .11, 0, .34], .075, .085, sk, { u: 7 }); }
  M.grp(); M.cyl([0, 0, .44 + bob], [0, 0, .9 + bob], .245, .17, c.top, { u: 16 }); M.ell(0, 0, .88 + bob, .19, .16, .1, c.top);
  if (c.sash) { M.grp(); M.cyl([0, 0, .5 + bob], [0, 0, .6 + bob], .265, .25, c.sash, { u: 14 }); }
  if (c.apron) { M.grp(); const lo = low ? .5 : .16; const a = i => (i / 6 - .5) * 1.9; for (let i = 0; i < 6; i++) { const q = (i, z, r) => [Math.sin(a(i)) * r, Math.cos(a(i)) * r, z + bob]; M.quad(q(i, lo, .32), q(i + 1, lo, .32), q(i + 1, .72, .235), q(i, .72, .235), c.apron, [Math.sin(a(i + .5)), Math.cos(a(i + .5)), .1]); } }
  if (c.coat) { M.grp(); const lo = low ? .5 : .2; for (const s of [-1, 1]) { const q = (a, z, r) => [Math.sin(a) * r, Math.cos(a) * r, z + bob]; for (let i = 0; i < 7; i++) { const a = s * (.28 + i * .42), b = s * (.28 + (i + 1) * .42); M.quad(q(a, lo, .34), q(b, lo, .34), q(b, .6, .26), q(a, .6, .26), c.coat, [Math.sin((a + b) / 2), Math.cos((a + b) / 2), .1]); } } }
  // arms
  for (const s of [-1, 1]) { M.grp(); const sw = -s * w * .22, up = (pose.arm || 0), hx = s * (.3 - .12 * up), hy = pose.sit || pose.sila ? .27 : pose.ruku ? .22 : pose.sujud ? .3 : sw + .05 + .3 * up, h = pose.sit || pose.sila ? .57 : pose.ruku ? .42 : pose.sujud ? .95 : .5 + bob + .32 * up; M.cyl([s * .19, 0, .84 + bob], [s * .28, (sw + hy) * .4, (h + .84 + bob) / 2], .085, .085, c.top, { u: 8 }); M.cyl([s * .28, (sw + hy) * .4, (h + .84 + bob) / 2], [hx, hy, h], .08, .065, c.shorts || c.len > .3 ? sk : c.top, { u: 8 }); M.ell(hx, hy, h, .075, .075, .075, sk, { u: 8, v: 6 }); }
  if (pose.t) { M.grp(); const z = .82 + bob; if (pose.t == 'cangkul') { M.cyl([0, .1, z - .2], [0, .78, z + (pose.arm > .7 ? .4 : -.35)], .035, .035, X.bambooY, { u: 5 }); M.box(-.13, .74, z + (pose.arm > .7 ? .3 : -.6), .13, .82, z + (pose.arm > .7 ? .55 : -.33), X.grey); } else if (pose.t == 'kapak') { const u = pose.arm > .7; M.cyl([0, .1, z - .2], [0, .66, z + (u ? .5 : -.3)], .035, .035, X.wood, { u: 5 }); M.box(-.05, .52, z + (u ? .42 : -.46), .05, .8, z + (u ? .66 : -.2), X.grey); } else if (pose.t == 'gembor') { M.cyl([0, .38, z - .12], [0, .38, z + .12], .15, .14, X.blue, { u: 10 }); M.cyl([0, .48, z - .05], [0, .74, z + .08], .035, .05, X.blue, { u: 6 }); } }
  if (c.scarf) { M.grp(); M.cyl([0, 0, .86 + bob], [0, 0, .98 + bob], .22, .17, c.scarf, { u: 12 }); M.box(.06, .13, .55 + bob, .2, .2, .9 + bob, c.scarf); }
  M.t.forEach((t, i) => { for (const p of [t.a, t.b, t.c]) p[2] = low && i < n0 ? p[2] : p[2] * TALL - D * S; });
  // head
  const hy = HZ + bob * TALL - D; M.grp().cyl([0, 0, hy - .32], [0, 0, hy - .16], .075, .07, sk, { u: 8 }); M.push(0, 0, hy - hz * HEAD, 0, HEAD); M.grp(); const hh = c.style == 'hijab'; M.ell(0, 0, hz + .02, .37, .345, .35, mat(c.skin, (p, n) => [c.skin, n[2] < -.62 ? 1 : n[0] * .75 - n[1] * .35 + (n[2] < 0 ? -n[2] * .3 : 0) > .62 ? 2 : 3, 1], { noshade: 1 }), { u: 22, v: 16 }); if (!hh) for (const s of [-1, 1]) M.ell(s * .365, -.02, hz - .04, .06, .07, .09, sk, { u: 8, v: 6 });
  const H = m(c.hair, 0, (p, n, uv, l) => (hash(Math.floor((Math.atan2(l[0], l[1])) * 7), 3) - .5) * 1.1 + (n[2] > .55 && n[2] < .8 ? .8 : 0)); M.grp();
  const cap = (front, low = -.25) => { M.ell(0, -.05, hz + .06, .405, .375, .375, H, { u: 24, v: 14, lo: .32 }); M.ell(0, -.13, hz, .4, .3, .37, H, { u: 20, v: 14, lo: low * 2 }); for (let i = -3; i <= 3; i++) M.ell(i * .1, .27 - Math.abs(i) * .035, hz + .27 - (front ? Math.abs(i) * .02 : 0), .085, .085, .085, H, { u: 7, v: 6 }); };
  if (c.style == 'pony') { cap(1); M.grp(); M.ell(.0, -.42, hz + .2, .12, .12, .12, X.gold, { u: 8, v: 6 }); M.ell(0, -.52, hz + .02, .15, .14, .26, H); M.ell(0, -.55, hz - .22, .1, .1, .16, H); for (const s of [-1, 1]) M.ell(s * .34, .1, hz - .02, .06, .09, .2, H, { u: 7, v: 6 }); }
  if (c.style == 'messy' || c.style == 'spiky') { cap(1); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .22 + (i % 3) * .06; M.cyl([Math.cos(a) * r, Math.sin(a) * r - .05, hz + .3], [Math.cos(a) * r * 1.55, Math.sin(a) * r * 1.55 - .05, hz + (c.style == 'spiky' ? .55 : .45)], .12, .01, H, { u: 6 }); } }
  if (c.style == 'quiff') { cap(0); for (let i = 0; i < 6; i++) { const x = (i - 2.5) * .1; M.cyl([x, .2, hz + .3], [x * .8 + .05, .2 + .06, hz + .53 - Math.abs(i - 3) * .035], .11, .05, H, { u: 7 }); } }
  if (c.style == 'wavy') { cap(1); for (let i = 0; i < 13; i++) { const a = i * 2.4, r = .16 + (i % 4) * .065; M.ell(Math.cos(a) * r, Math.sin(a) * r - .06, hz + .4 - r * .42, .115, .115, .1, H, { u: 8, v: 6 }); } for (const q of [-1, 1]) M.ell(q * .35, -.02, hz + .04, .07, .13, .15, H, { u: 8, v: 6 }); }
  if (c.style == 'konde') { cap(1); M.grp(); M.ell(0, -.42, hz + .12, .2, .16, .19, H); M.ell(.1, -.5, hz + .24, .05, .05, .05, X.gold, { u: 6, v: 5 }); }
  if (c.style == 'braid') { cap(1); M.grp(); for (let i = 0; i < 5; i++) M.ell(.3 - i * .012, .1 + i * .03, hz - .14 - i * .13, .1 - i * .008, .1 - i * .008, .085, H, { u: 8, v: 6 }); M.ell(.26, .24, hz - .8, .06, .06, .06, X.red, { u: 6, v: 5 }); }
  if (c.style == 'short') { if (c.hat == 'peci') M.ell(0, -.08, hz, .39, .33, .36, H, { u: 20, v: 14, lo: -.6 }); else cap(0); }
  if (c.style == 'bob') { cap(1); for (const q of [-1, 1]) M.ell(q * .33, .04, hz - .12, .1, .17, .24, H, { u: 10, v: 8 }); M.ell(0, -.2, hz - .12, .35, .2, .28, H, { u: 16, v: 10 }); if (c.pin) { M.grp(); M.box(-.36, .2, hz + .13, -.22, .27, hz + .18, m(c.pin)); M.box(-.315, .2, hz + .08, -.265, .28, hz + .23, m(c.pin)); } }
  if (c.beard) { M.grp(); M.ell(0, .1, hz - .24, .24, .26, .16, H, { u: 14, v: 9 }); }
  if (c.flower) { M.grp(); for (let i = 0; i < 5; i++) M.ell(-.3 + Math.cos(i * 1.26) * .07, .2, hz + .22 + Math.sin(i * 1.26) * .07, .055, .045, .055, m(c.flower), { u: 6, v: 5 }); M.ell(-.3, .25, hz + .22, .04, .03, .04, X.gold, { u: 5, v: 4 }); }
  if (hh) { const J = c.hijab; M.grp(); M.ell(0, -.06, hz + .03, .43, .37, .41, J, { u: 24, v: 16 }); const N = 18; for (let i = 0; i < N; i++) { const a = i / N * 2 * PI, b = (i + 1) / N * 2 * PI, q = (a, r, y) => [Math.cos(a) * r, y - Math.abs(Math.sin(a)) * .02, hz - .02 + Math.sin(a) * r * 1.02]; M.quad(q(a, .3, .27), q(b, .3, .27), q(b, .41, .1), q(a, .41, .1), J, [Math.cos(a) * .7, .6, Math.sin(a) * .7 + .1]); } M.grp(); M.cyl([0, 0, .72 + bob], [0, .0, hz - .2], .32, .2, J, { u: 16 }); M.ell(.12, .24, .86 + bob, .04, .03, .04, X.gold, { u: 6, v: 5 }); }
  if (c.hat == 'caping') { M.grp(); M.cyl([0, -.1, hz + .24], [0, -.1, hz + .6], .62, .03, mat('weave', (p, n, [u, v]) => (v * 9 % 1 < .22 ? -.9 : 0) + (u * 16 % 1 < .15 ? -.5 : 0)), { u: 22 }); }
  if (c.hat == 'peci') { M.grp(); M.cyl([0, -.04, hz + .14], [0, -.05, hz + .46], .385, .34, m('hair', -.2), { u: 24, cap: m('hair', .4) }); }
  if (c.hat == 'ikat') { M.grp(); const b = m('red', 0, kawung('red', .2)); M.cyl([0, -.03, hz + .1], [0, -.04, hz + .24], .425, .41, b, { u: 22, open: 1 }); M.cyl([.1, -.42, hz + .16], [.2, -.6, hz + .02], .07, .02, b, { u: 6 }); }
  if (c.hat == 'blangkon') { M.grp(); const b = m('wood', -.5, kawung('wood', .2, 'weave')); M.ell(0, -.04, hz + .1, .425, .4, .36, b, { u: 22, v: 12, lo: .16 }); M.cyl([0, -.03, hz + .1], [0, -.03, hz + .2], .43, .425, m('wood', .8), { u: 20, open: 1 }); M.ell(0, -.44, hz + .12, .12, .1, .12, b, { u: 10, v: 8 }); }
  M.pop(); M.pop();
  // bowing and lying are the same body, turned about its left-right axis
  let post = null; if (pose.ruku || pose.sujud || pose.lie) { const th = pose.lie ? -PI / 2 : pose.ruku ? 1.42 : 1.95, C0 = Math.cos(th), S0 = Math.sin(th), cd = Math.cos(dir), sd = Math.sin(dir), pv = pose.lie ? 0 : (pose.ruku ? .52 : .32) * S;
    const turn = (v, nrm) => { const xl = v[0] * cd + v[1] * sd, yl = -v[0] * sd + v[1] * cd, z = v[2] - (nrm ? 0 : pv); if (!nrm && !pose.lie && z < 0) return v; const y2 = yl * C0 + z * S0 + (nrm || !pose.lie ? 0 : .72 * S), z2 = -yl * S0 + z * C0 + (nrm ? 0 : pose.lie ? .2 * S : pv); return [xl * cd - y2 * sd, xl * sd + y2 * cd, z2]; };
    M.t.forEach((t, i) => { if (!pose.lie && i < n0) return; for (const k of ['a', 'b', 'c']) t[k] = turn(t[k]); for (const k of ['na', 'nb', 'nc']) t[k] = turn(t[k], 1); }); post = turn; }
  return { M, hz: hy * S, S: S * HEAD, dir, post };
}
const proj = (v, p) => { const k = Math.SQRT1_2 * v.S; return [(p[0] - p[1]) * k, (p[0] + p[1]) * k * Math.sin(v.e) - p[2] * v.S * Math.cos(v.e)]; };
// faces are painted on top in smooth little shapes, in texels
const blob = (o, x, y, rx, ry, r, l, f) => { for (let j = Math.floor(y - ry); j <= y + ry; j++) for (let i = Math.floor(x - rx); i <= x + rx; i++) { if (((i + .5 - x) / rx) ** 2 + ((j + .5 - y) / ry) ** 2 > 1 || (f && !f(i + .5 - x, j + .5 - y))) continue; const k = j * o.w + i; if (i >= 0 && j >= 0 && i < o.w && j < o.h && o.px[k]) o.px[k] = pal(r, l); } };
const arc = (o, x, y, w, bend, th, r, l) => { for (let i = -20; i <= 20; i++) { const t = i / 20; blob(o, x + t * w, y + bend * (1 - t * t), th * (1 - .35 * t * t), th * (1 - .35 * t * t), r, l); } };
export const CW = 36, CH = 46, CY = 40;
const HV = { ...VIEW, S: VIEW.S * R };
// sitting on a bench hangs the feet below the seat, so that picture has more room underneath
export const cyOf = pose => pose.sit ? 32 : CY;
export function sprite(c, d, pose) { const CY = cyOf(pose); const dir = d * PI / 4, P = person(c, dir, pose), o = render(P.M, { w: CW, h: CH, ox: CW / 2, oy: CY, sres: 60, frame: false, ao: .3, soft: .03 }), X0 = CW * R / 2, Y0 = CY * R;
  const at = (a, k = .35) => { const r = k * P.S, q = dir + PI / 2 + a; return [Math.cos(q) * r, Math.sin(q) * r]; }, view = PI / 4; // camera azimuth 45deg
  const spot = (a, dz, k) => { const [x, y] = at(a, k), v3 = [x, y, P.hz + dz * P.S], [X, Y] = proj(HV, P.post ? P.post(v3) : v3); return [X + X0, Y + Y0, pose.lie ? .62 : pose.ruku || pose.sujud ? -1 : Math.cos(dir + PI / 2 + a - view)]; };
  for (const s of [-1, 1]) { const [bx, by, bv] = spot(-s * .74, -.15); if (bv > .3) blob(o, bx, by, 1.9 * Math.max(.5, bv), 1.1, c.skin == 'tan' ? 'roof' : 'pink', 3);
    const [x, y, vis] = spot(-s * .42, -.04); if (vis < .25) continue; const w = .75 + 1 * vis; if (pose.blink) { arc(o, x, y + .8, w, .9, .6, 'hair', .5); } else { blob(o, x, y, w, 2.7, 'hair', 0); if (vis > .5) { blob(o, x - .5, y - 1.1, .75, .8, 'cream', 4); blob(o, x + .2, y + 1.3, .8, .7, 'wood', 1.5); } }
    if (c.brows || c.old) arc(o, x, y - 4.1, w + .4, -.5, .6, c.hair == 'grey' ? 'grey' : 'hair', c.hair == 'grey' ? 1.5 : .5);
    if (c.glasses && vis > .35) for (let q = 0; q < 26; q++) blob(o, x + Math.cos(q / 26 * 2 * PI) * 3.1 * vis, y + Math.sin(q / 26 * 2 * PI) * 3.4, .55, .55, 'gold', 2); }
  const [mx, my, mv] = spot(0, -.2); if (mv > .4 && !c.beard) { if (c.mustache) arc(o, mx, my - .8, 2.8, -.9, .95, 'grey', 3); else arc(o, mx, my, 1.3, .8, .5, 'red', .8); }
  return o; }
// close-up for dialogue. mood: 0 calm, 1 happy, 2 sad
export const PS = 72;
export function portrait(c, mood = 0) { const v = { S: 78 / SIZE / (c.s || 1), e: .13 }, v2 = { ...v, S: v.S * R }, dir = -PI / 4 + .2, P = person(c, dir, {}), oy = 40 + P.hz * v.S * Math.cos(v.e) + (c.hat == 'caping' ? 3 : 0), o = render(P.M, { w: PS, h: PS, ox: PS / 2, oy, view: v, sres: 110, gap: .1, big: 1, ao: .3, soft: .05, line: .7, sun: [-.35, .75, .55].map((q, i, a) => q / Math.hypot(...a)) });
  const f = R * 78 / 90 * HEAD / .72, face = (a, dz) => { const q = dir + PI / 2 + a, r = .36 * P.S * Math.cos(Math.asin(Math.min(.9, Math.abs(dz) / .35))); const [X, Y] = proj(v2, [Math.cos(q) * r, Math.sin(q) * r, P.hz + dz * P.S]); return [X + PS, Y + oy * R]; };
  const br = c.hair == 'grey' ? ['grey', 1] : c.hair == 'wood' ? ['wood', .5] : ['hair', 1], iris = c.skin == 'tan' ? ['wood', 2] : ['wood', 1.5], bl = c.skin == 'tan' ? ['roof', 3] : ['pink', 3], dk = c.skin == 'tan' ? ['tan', 1] : ['skin', 1];
  for (const s of [-1, 1]) { const [u, w] = face(-s * .72, -.14); blob(o, u, w, 3.4 * f, 1.7 * f, bl[0], c.skin == 'tan' ? 2.5 : 3.5); blob(o, u, w, 2.2 * f, 1 * f, ...bl);
    const [x, y] = face(-s * .46, -.02), W = (s > 0 ? 1 : .92) * f;
    if (mood == 1 || (c.old && mood != 2 && c.glasses)) arc(o, x, y + 1 * f, 3.6 * W, -3 * f, .8 * f, 'hair', 0);
    else { blob(o, x, y, 2.9 * W, 4.5 * f, 'hair', 0); blob(o, x, y + 1.4 * f, 2.2 * W, 2.7 * f, iris[0], iris[1]); blob(o, x, y + .2 * f, 1.5 * W, 2 * f, 'hair', 0); blob(o, x, y + 3 * f, 1.4 * W, .8 * f, iris[0], iris[1] + 1); blob(o, x - 1 * f, y - 1.9 * f, 1.15 * f, 1.35 * f, 'cream', 4); blob(o, x + 1.1 * f, y + 1.9 * f, .6 * f, .6 * f, 'cream', 3.5); arc(o, x, y - 3.7 * f, 3.4 * W, -1.4 * f, .7 * f, 'hair', 0); if (c.skirt && !c.mustache) for (const q of [0, 1]) blob(o, x + s * (3.3 + q * .6) * W, y - (3.6 + q * .5) * f, .7 * f, .6 * f, 'hair', 0); }
    const t = mood == 2 ? -s * 1.3 * f : 0; for (let i = -14; i <= 14; i++) { const q = i / 14; blob(o, x + q * 3.6 * W, y - 8.6 * f - 1.1 * f * (1 - q * q) + t * q * (s > 0 ? 1 : 1), .85 * f * (c.brows ? 1.6 : 1) * (1 - .4 * q * q), .7 * f * (c.brows ? 1.5 : 1), ...br); }
    if (c.glasses) for (let q = 0; q < 90; q++) { const a = q / 90 * 2 * PI; blob(o, x + Math.cos(a) * 6.6 * f, y + Math.sin(a) * 6 * f, .6 * f, .6 * f, 'gold', 2.5); } }
  if (c.glasses) { const [a, y] = face(0, -.02); arc(o, a, y - .5 * f, 2.6 * f, -1 * f, .55 * f, 'gold', 2.5); }
  const [x, y] = face(0, -.17); blob(o, x + .4 * f, y - 4.2 * f, 1.3 * f, .75 * f, ...dk);
  if (mood == 1) { blob(o, x, y - .6 * f, 3.3 * f, 3.2 * f, 'red', 0, (i, j) => j > 0); blob(o, x, y + 1.6 * f, 2 * f, 1.1 * f, 'red', 3); arc(o, x, y - .5 * f, 3 * f, .2, .5 * f, 'cream', 4); } else arc(o, x, y + (mood == 2 ? 1 : 0) * f, 2.3 * f, (mood == 2 ? -1.3 : 1.2) * f, .6 * f, 'red', mood == 2 ? 0 : 1);
  if (c.beard && mood == 1) { }
  if (c.mustache) for (const s of [-1, 1]) for (let i = 0; i <= 16; i++) { const q = i / 16; blob(o, x + s * q * 5.6 * f, y - 2.3 * f + q * q * 1.8 * f, 1 * f, (1.6 - q) * f, 'grey', q < .4 ? 3 : 2.5); }
  if (c.old) for (const s of [-1, 1]) { const [a, b] = face(-s * .62, -.1); arc(o, a + s * f, b + 4 * f, 1.6 * f, .7 * f, .4 * f, dk[0], 1.7); }
  return o; }

// ---------- animals ----------
const eye = (M, x, y, z, r = .04) => { M.grp(); for (const s of [-1, 1]) M.ell(s * x, y, z, r, r, r, X.dark, { u: 6, v: 5 }); };
export const ANIMALS = {
  ayam: (M, f) => { const c = m('cream'), z = .3; for (const s of [-1, 1]) M.cyl([s * .07, f ? s * .06 : 0, 0], [s * .06, 0, .18], .025, .025, X.gold, { u: 5 }); M.grp(); M.ell(0, 0, z, .17, .25, .17, c); M.ell(0, -.25, z + .14, .06, .12, .16, X.pot, { u: 8, v: 6 }); for (const s of [-1, 1]) M.ell(s * .15, -.03, z + .02, .05, .16, .1, m('weave'), { u: 8, v: 6 }); const p = f == 2; M.grp(); M.ell(0, p ? .32 : .2, p ? .17 : z + .25, .11, .11, .13, c); M.cyl([0, p ? .4 : .28, p ? .14 : z + .24], [0, p ? .48 : .39, p ? .06 : z + .22], .045, .01, X.gold, { u: 5 }); M.ell(0, p ? .28 : .19, p ? .32 : z + .4, .03, .09, .06, X.red, { u: 6, v: 5 }); eye(M, .1, p ? .35 : .23, p ? .19 : z + .28, .03); },
  bebek: (M, f) => { const c = m('cream', .3); M.ell(0, 0, .1, .19, .3, .15, c); M.ell(0, -.28, .2, .07, .1, .08, c, { u: 8, v: 6 }); M.grp(); M.cyl([0, .18, .15], [0, .24, .38], .08, .07, c); M.ell(0, .25, .42, .11, .12, .11, m('green')); M.ell(0, .38, .39, .07, .09, .03, X.gold, { u: 7, v: 5 }); eye(M, .1, .28, .45, .03); },
  kucing: (M, f) => { const t = mat('roof', (p, n, uv, l) => (Math.sin(l[1] * 22) > .5 ? -1 : .4)), sit = f == 2; if (sit) { M.ell(0, -.05, .2, .17, .2, .22, t); M.ell(0, .1, .12, .1, .12, .12, X.cream); } else { for (const s of [-1, 1]) for (const q of [-1, 1]) M.cyl([s * .09, q * .18 + (f ? s * q * .07 : 0), 0], [s * .08, q * .16, .2], .045, .05, t, { u: 6 }); M.ell(0, 0, .26, .14, .28, .14, t); } M.grp(); const hy = sit ? .1 : .32, hz = sit ? .5 : .42; M.ell(0, hy, hz, .18, .16, .16, t); M.ell(0, hy + .13, hz - .05, .08, .05, .06, X.cream, { u: 8, v: 6 }); for (const s of [-1, 1]) M.cyl([s * .11, hy, hz + .1], [s * .13, hy, hz + .26], .07, .01, t, { u: 5 }); eye(M, .08, hy + .14, hz + .02, .03); M.grp(); let p = [0, -.22, sit ? .1 : .3]; for (let i = 1; i < 5; i++) { const q = [sit ? i * .07 : 0, -.22 - i * .07 + (sit ? .03 * i : 0), (sit ? .08 : .3 + i * .09)]; M.cyl(p, q, .045, .04, t, { u: 6 }); p = q; } },
  kuda: (M, f) => { const c = m('roof', -.35), d = m('wood', -.4), mn = m('cream'), g = f == 1 ? 1 : f == 2 ? -1 : 0; for (const s of [-1, 1]) for (const q of [-1, 1]) { const w = g * s * q * .2; M.grp(); M.cyl([s * .17, q * .42 + w, .1], [s * .17, q * .42 + w * .3, .52], .06, .075, c, { u: 7 }); M.cyl([s * .17, q * .42 + w * .3, .52], [s * .16, q * .4, .86], .08, .13, c, { u: 7 }); M.cyl([s * .17, q * .42 + w, 0], [s * .17, q * .42 + w, .16], .075, .065, q > 0 ? mn : d, { u: 7 }); } M.grp(); M.ell(0, 0, .95, .27, .58, .27, c); M.ell(0, -.36, .98, .27, .28, .28, c); M.cyl([0, .4, 1], [0, .74, 1.5], .2, .13, c, { u: 12 }); M.grp(); M.ell(0, .8, 1.55, .14, .2, .16, c); M.cyl([0, .84, 1.54], [0, 1.1, 1.36], .125, .085, c, { u: 10 }); M.ell(0, 1.1, 1.36, .09, .08, .08, d, { u: 8, v: 6 }); M.box(-.035, .86, 1.55, .035, 1.0, 1.68, mn); for (const s of [-1, 1]) M.cyl([s * .08, .74, 1.66], [s * .1, .74, 1.82], .045, .01, c, { u: 5 }); M.grp(); for (let i = 0; i < 6; i++) M.ell(0, .72 - i * .085, 1.7 - i * .115, .06, .12, .12, mn, { u: 8, v: 6 }); let p = [0, -.56, 1.05]; for (let i = 1; i < 5; i++) { const q = [g * .04 * i, -.6 - i * .05, 1.05 - i * .16]; M.cyl(p, q, .08, .09 - i * .012, mn, { u: 7 }); p = q; } M.grp(); M.cyl([0, -.1, .97], [0, .22, .97], .285, .285, m('red', 0, kawung('red', .2)), { u: 18, open: 1 }); M.ell(0, .05, 1.23, .16, .22, .06, X.wood, { u: 10, v: 6 }); eye(M, .125, .9, 1.58, .03); },
  kerbau: (M, f) => { const c = m('hair', 1), d = m('hair', .3); for (const s of [-1, 1]) for (const q of [-1, 1]) M.cyl([s * .26, q * .5, 0], [s * .25, q * .48, .5], .12, .15, d, { u: 8 }); M.grp(); M.ell(0, 0, .78, .42, .82, .42, c); M.ell(0, .45, .95, .32, .36, .32, c); M.grp(); M.ell(0, 1, f ? .72 : .88, .22, .3, .23, c); M.ell(0, 1.25, f ? .62 : .78, .17, .12, .14, m('grey', -1)); for (const s of [-1, 1]) { M.ell(s * .32, .86, f ? .84 : 1, .16, .06, .08, c, { u: 8, v: 6 }); let p = [s * .16, .92, f ? 1 : 1.08]; for (let i = 1; i <= 5; i++) { const a = i / 5, q = [s * (.16 + .42 * Math.sin(a * 2)), .92 - a * .35, (f ? .92 : 1.08) + a * .22]; M.cyl(p, q, .07 * (1.15 - a), .07 * (1 - a) + .01, X.grey, { u: 6 }); p = q; } } eye(M, .19, 1.12, f ? .78 : .94, .045); M.cyl([0, -.8, .9], [.05, -.9, .35], .03, .05, d, { u: 5 }); },
};
export function animal(k, d, f, w, h, cy) { const M = new Mesh(); M.push(0, 0, 0, d * PI / 4, { ayam: .66, kucing: .64, bebek: .72, kerbau: .86, kuda: .95 }[k]); ANIMALS[k](M, f); if (k == 'kuda') for (const t of M.t) for (const p of [t.a, t.b, t.c]) p[2] = p[2] < .8 ? p[2] * .72 : .576 + (p[2] - .8) * .8; return render(M, { w, h, ox: w / 2, oy: cy, sres: 60, frame: false, ao: .35, soft: .03 }); }
