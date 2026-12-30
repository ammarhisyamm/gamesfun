// The village map (Kampung Kenanga) and the inside of Eyang's house.
// Handy axes: u = x - y (screen right), v = x + y (screen down). 1 tile = 32x16 px.
import { Mesh, mat, render, noise, hash, rng } from './render.mjs';
import * as G from './models.mjs';
const { X } = G, fl = Math.floor, fr = v => v - fl(v), cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const W = 1408, H = 1024, OX = 704, OY = 40, ZS = 19.5959;

const seg = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = cl(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t); };
const ROADS = [ // [half width, points...]
  [1.15, [31, 31], [38, 36], [41.3, 41], [41.5, 47], [41, 53], [37, 58], [33, 62], [31, 74]],
  [.8, [41, 52.5], [34, 53.5], [27, 53], [27, 49.5]], [.85, [25, 27], [19, 24.2]], [.8, [25, 30], [18, 30.3], [12, 28.5], [9, 24], [7.5, 19], [5, 15], [0, 10]],
  [.75, [17, 30.5], [14.5, 37.5], [10, 38.4], [4, 40.4], [-3, 43]], [.8, [28, 25], [25.4, 19.5], [22, 17.8], [17, 17.6]], [.95, [33.5, 27], [36.5, 23.6], [38.4, 23.3]], [.85, [43.6, 23.3], [47.5, 20.8], [48.5, 17.6]], [.8, [41.5, 47], [48, 47.4], [54, 45.8]],
];
const PLAZA = [30, 28, 5.4];
const roadD = (x, y) => { let d = 9; for (const [w, ...p] of ROADS) for (let i = 1; i < p.length; i++) d = Math.min(d, seg(x, y, p[i - 1], p[i]) - w); return d; };
const wob = (x, y, s = 1.3, a = .5) => (noise(x * s, y * s, 11) - .5) * a;
const riverU = v => 24.8 - v * .1 + 1.3 * Math.sin(v * .09), lakeR = (u, v) => Math.hypot((u - 19) / 9.6, (v - 107) / 13.5);
const waterD = (x, y) => { const u = x - y, v = x + y; return Math.min(Math.abs(u - riverU(v)) - 2.6 - wob(x, y, .5, 1.4), (lakeR(u, v) - 1) * 9 - wob(x, y, .5, 1.6)); };
const terr = v => v < 12 ? 2.4 : v < 21 ? 1.6 : v < 30 ? .8 : 0;
const hillPath = (x, y) => { let d = 9; const p = ROADS[3]; for (let i = 3; i < p.length; i++) d = Math.min(d, seg(x, y, p[i - 1], p[i])); return d; };
export function height(x, y) { const u = x - y, v = x + y; if (waterD(x, y) < 0) return terr(v - .5) - .45; if (hillPath(x, y) < 1.05 && v < 32.5) return cl((32 - v) / 22 * 2.4, 0, 2.4); return terr(v + (u < -5 ? wob(x, y, .35, 5) : 0)); }
export const FIELD = { x: 32, y: 44, w: 6, h: 5 }, SAWAH = { x: 18, y: 13, w: 4, h: 3 };
const inR = (x, y, r, m = 0) => x > r.x - m && y > r.y - m && x < r.x + r.w + m && y < r.y + r.h + m;
const paddy = (x, y) => { const u = x - y, v = x + y; return v < 29.6 && v > -2 && u > -4.4 && u < 18.6 && waterD(x, y) > .8 && roadD(x, y) > .4; };
const bund = (x, y) => { const v = x + y, u = x - y, e = Math.min(...[12, 21, 30].map(k => k - v > 0 ? k - v : 9)); return e < .75 || fr((u + 4.4) / 7.6 + (v < 12 ? .3 : v < 21 ? .6 : 0)) < .09; };

// pixel stamps keep ground detail crisp at 1:1
const T1 = ['#.#', '.#.'], T2 = ['#..#', '.##.'], T3 = ['.#.', '###'], stamp = (px, py, cw, ch, s, st, den) => { const a = fl(px / cw), b = fl(py / ch), k = hash(a, b, s); if (k > den) return 0; const t = st[fl(k * 997) % st.length], x = fl(px - a * cw - hash(a, b, s + 1) * (cw - 4)), y = fl(py - b * ch - hash(a, b, s + 2) * (ch - 2)); return t[y]?.[x] == '#'; };
const groundTex = (p, n, uv, l, lit) => { const [x, y, z] = p, u = x - y, v = x + y, px = u * 16 + 2000, py = v * 8 - z * ZS + 2000;
  if (waterD(x, y) < 0 && z < height(x, y) + .05) { const d = -waterD(x, y); return ['water', d < .35 ? 0 : d < .8 ? -.4 : -1 - (noise(x * .7, y * .7) > .6 ? .5 : 0)]; }
  if (inR(x, y, FIELD, .12) || inR(x, y, SAWAH, .12)) return ['soil', (stamp(px, py, 9, 6, 3, [T3, ['##']], .5) ? 1 : -.4)];
  if (paddy(x, y) && !bund(x, y)) return ['blue', lit ? -1.2 + (noise(x * 1.2, y * 1.2, 5) > .6 ? 1 : 0) : -.5];
  const rd = roadD(x, y) + wob(x, y, 1.7, .5) + wob(x, y, 5, .25), pd = Math.hypot(x - PLAZA[0], y - PLAZA[1]) - PLAZA[2] + wob(x, y, 1, .5);
  if (pd < 0) { const r = fl(y / .5), c = x / .62 + (r & 1) * .5, k = hash(fl(c), r, 9), gap = fr(y / .5) < .13 || fr(c) < .1; if (gap && noise(x * .8, y * .8, 4) > .6) return ['grass', -.6]; return ['path', gap ? -1.05 : k > .82 ? .8 : k < .16 ? -.7 : 0]; }
  if (rd < 0) { if (hillPath(x, y) < 1 && v < 32 && v > 9) { const s = fr(v / 1.05); return ['stone', s < .16 ? -1.3 : s > .8 ? .8 : 0]; } if (stamp(px, py, 13, 8, 21, [['##', '##'], ['###', '.##'], ['##']], .3)) return ['stone', .3]; if (rd > -.22 && stamp(px, py, 6, 4, 8, [T1, T3], .55)) return ['grass', 0]; return ['path', noise(x * 1.4, y * 1.4, 6) > .72 ? .7 : stamp(px, py, 11, 6, 31, [['###'], ['##'], ['####']], .3) ? -.9 : 0]; }
  if (rd < .1 || pd < .14) return ['grass', -1.3];
  const m = noise(x * .28, y * .28, 2) * .65 + noise(x * .9, y * .9, 3) * .35; let o = m > .62 ? .55 : m < .33 ? -1 : 0; if (stamp(px, py, 9, 6, 1, [T1, T2, ['#.', '##'], T1], .42)) o += m > .5 ? .9 : -1; else if (stamp(px + 5, py + 3, 23, 13, 5, [['#']], .3)) return [hash(fl(px / 60), fl(py / 40)) > .5 ? 'cream' : 'gold', 4, 1]; return ['grass', o]; };
const wallTex = (h, wat) => (p, n, uv, l, lit) => { const d = h - p[2], a = (p[0] - p[1]) * 16; if (wat) return ['water', hash(fl(a), 3) > .45 ? 4 - (fr(d * 2 + hash(fl(a), 7)) < .3 ? 1 : 0) : 2.6, 1]; if (d < .1 + hash(fl(a / 2), 5) * .13) return ['grass', d < .06 ? .5 : -.7]; const r = fl(d / .2), c = a / 9 + (r & 1) * .5; return hash(fl(c), r, 3) > .7 ? ['stone', -.5] : ['soil', (fr(d / .2) < .2 ? -1 : 0) + hash(fl(c), r) * .8]; };

export function village(opt = {}) {
  const gm = mat('grass', groundTex, { noline: 1 }), g = new Mesh(), S = 4, hc = new Map();
  const hz = (i, j) => { const k = i * 9973 + j; let v = hc.get(k); if (v == null) hc.set(k, v = height((i + .5) / S, (j + .5) / S)); return v; };
  for (let i = -26 * S; i < 92 * S; i++) for (let j = -26 * S; j < 92 * S; j++) { const x = i / S, y = j / S, u = x - y, v = x + y; if (Math.abs(u) > 47 || v < -6 || v > 134) continue; const h = hz(i, j), a = 1 / S, ramp = hillPath(x + a / 2, y + a / 2) < 1 && v < 32 && v > 9; const q = (X, Y) => [X, Y, ramp ? height(X, Y) > h + .15 || height(X, Y) < h - .15 ? h : height(X, Y) : h];
    g.quad(q(x, y), q(x + a, y), q(x + a, y + a), q(x, y + a), gm, [0, 0, 1]);
    for (const [di, dj] of [[1, 0], [0, 1]]) { const h2 = hz(i + di, j + dj); if (h - h2 < .04) continue; const w = waterD(x + a / 2, y + a / 2) < 0 && h - h2 > .5, m = mat('soil', wallTex(h, w), { noline: 1 }); di ? g.quad([x + a, y + a, h2], [x + a, y, h2], [x + a, y, h], [x + a, y + a, h], m, [1, 0, 0]) : g.quad([x, y + a, h2], [x + a, y + a, h2], [x + a, y + a, h], [x, y + a, h], m, [0, 1, 0]); } }
  const M = new Mesh(), blocks = []; let sd = 1; const R = () => rng(sd++ * 7919);
  const at = (x, y, f, b, a = 0, s = 1, dz = 0) => { M.push(x, y, height(x, y) + dz, a, s); f(M, R()); M.pop(); if (b) typeof b == 'number' ? blocks.push([x - b, y - b, x + b, y + b]) : blocks.push([x + b[0], y + b[1], x + b[2], y + b[3]]); };
  // --- home & farm
  at(24, 44, (m, r) => G.joglo(m, r), [-.1, -.1, 6.1, 5.05]);
  at(30.4, 52.2, m => G.sumur(m), .7); at(20.3, 49.5, m => G.kandang(m), [0, 0, 1.8, 1.4]); at(23.2, 46.2, m => G.gentong(m), .3); at(23.1, 47.2, m => G.gentong(m, .75), .3);
  for (const [x, y, c] of [[24.6, 49.7, 'pink'], [25.5, 49.8, 'gold'], [28.6, 49.8, 'pink'], [29.5, 49.7, 'cream']]) at(x, y, (m, r) => G.potted(m, r, c), .2);
  at(31.6, 43.4, m => G.fence(m, 7), [0, -.1, 7, .1]); at(38.8, 43.5, m => G.fence(m, 5), [-.1, 0, .1, 5], Math.PI / 2); at(23.4, 57, m => G.jemuran(m, 0, [mat('wood', G.parang('wood')), mat('blue', G.kawung('blue')), mat('red')]), [0, -.1, 3.3, .1]);
  at(20.6, 53.3, m => G.fence(m, 2), [0, -.1, 2, .1]); at(43.8, 42.6, m => G.lumbung(m), [0, 0, 2.8, 2.5]); at(21.5, 45.5, (m, r) => G.banana(m, r), .3); at(20.2, 47, (m, r) => G.banana(m, r, 0, .8), .3); at(22.2, 43.2, (m, r) => G.palm(m, r), .3); at(32.2, 41.6, (m, r) => G.kamboja(m, r), .3); at(31.3, 50.6, m => G.crate(m, 'red'), .35);
  // --- square
  at(30, 28, m => { m.grp().cyl([0, 0, 0], [0, 0, .42], 1.75, 1.7, X.stone, { u: 22 }); m.cyl([0, 0, .42], [0, 0, .44], 1.45, 1.45, mat('grass'), { u: 20 }); m.push(0, 0, .4); G.beringin(m, rng(77)); m.pop(); }, 1.6);
  at(13, 21, (m, r) => G.pendopo(m, r)); for (const x of [.25, 2.1, 3.9, 5.75]) for (const y of [.25, 2.1, 3.9, 5.75]) blocks.push([13 + x - .12, 21 + y - .12, 13 + x + .12, 21 + y + .12]);
  at(17.3, 26, m => G.gong(m), [-.9, -.2, .9, .2], 0, 1, .4); at(18.4, 22.4, m => G.saron(m), [-.2, -.6, .2, .6], -Math.PI / 2, 1, .4); at(14.7, 26, m => G.bonang(m), [-.7, -.3, .7, .3], 0, 1, .4);
  at(29, 18.6, (m, r) => G.warung(m, r), [-.1, -.1, 4.5, 2.5]); at(34.6, 20.4, m => G.crate(m, 'red'), .4); at(34.7, 21.4, m => G.crate(m, 'gold'), .4); at(35.3, 20.8, m => G.crate(m, 'green'), .4); at(27.2, 21.7, m => G.table(m, .5), .75); at(27.9, 19.4, m => G.sepeda(m), [-.3, -.2, 1.4, .2]);
  at(34.6, 31, m => G.lincak(m, 1.7), [0, 0, 1.7, .6]); at(8, 32, (m, r) => G.joglo(m, r, { size: [5, 4], wall: X.plank, door: X.green, bench: false }), [-.1, -.1, 5.1, 4.05]); at(36.2, 39.6, m => G.pos(m), [0, 0, 2.2, 2], 0); at(33, 62.5, m => G.gapura(m), 0); blocks.push([30.6, 62, 31.85, 63], [34.15, 62, 35.4, 63]);
  for (const [x, y] of [[25.3, 23.4], [35.6, 28.2], [25, 32.6], [39.4, 37], [42.9, 49.4], [31.3, 54.4], [35.8, 60], [20.9, 31.7], [46.6, 22.4], [50.6, 46], [11.2, 30]]) at(x, y, m => G.lamp(m), .15);
  // --- batik house across the river
  at(46, 12.6, (m, r) => G.joglo(m, r, { size: [5, 4], wall: X.creamW, door: X.blue }), [-.1, -.1, 5.1, 4.05]);
  at(52, 17.4, m => G.jemuran(m, 0, [mat('blue', G.kawung('blue')), mat('violet', G.parang('violet')), mat('red', G.kawung('red')), mat('green', G.parang('green'))]), [0, -.1, 4.4, .1]); at(51.4, 20, m => G.jemuran(m, 0, [mat('wood', G.parang('wood')), mat('blue', G.parang('blue')), mat('gold', G.kawung('gold', .3, 'red'))]), [0, -.1, 3.3, .1]);
  at(44.6, 18, m => G.batikFrame(m, mat('cream', G.kawung('cream', .36, 'wood'))), [0, -.2, 1.2, .2]); at(51.6, 15.6, m => G.gentong(m), .35); at(52.4, 15.3, m => G.gentong(m, .8), .3); at(49.9, 19.4, (m, r) => G.potted(m, r, 'violet'), .2);
  // --- water places
  at(38.2, 22.55, m => G.bridge(m, 5.4, !opt.bridge), 0); if (!opt.bridge) blocks.push([39.6, 22, 42.4, 24.6]);
  M.push(53.6, 44.9, .02); G.bridge(M, 4.2, false, 1.5); M.pop(); M.push(60, 42.2, -.42, .5); G.boat(M); M.pop();
  const lr = rng(42); for (let i = 0; i < 30; i++) { const a = lr() * 6.28, q = .55 + lr() * .32, u = 19 + Math.cos(a) * 9.6 * q, v = 107 + Math.sin(a) * 13.5 * q, x = (u + v) / 2, y = (v - u) / 2; if (x > 52 && x < 61.5 && y > 41 && y < 48) continue; M.grp(); M.cyl([x, y, -.44], [x, y, -.42], .3 + lr() * .14, .3, mat('lime', null, { o: -.3 }), { u: 9 }); if (lr() < .35) for (let k = 0; k < 6; k++) M.leaf([x, y, -.4], [Math.cos(k * 1.05), Math.sin(k * 1.05), .9], .3, .09, mat('pink', null, { thin: 1 })); }
  // --- fields
  const rm = [mat('gold', null, { thin: 1, o: .9, noline: 1 }), mat('lime', null, { thin: 1, o: .5, noline: 1 }), mat('lime', null, { thin: 1, o: .8, noline: 1 })], rr = rng(9); for (let x = -8; x < 28; x += .34) for (let y = -14; y < 20; y += .34) { const X0 = x + rr() * .1, Y0 = y + rr() * .1; if (!paddy(X0, Y0) || bund(X0, Y0) || bund(X0 + .2, Y0 + .2) || inR(X0, Y0, SAWAH, .4)) continue; const v = x + y, k = v < 12 ? 0 : v < 21 ? 1 : 2, h = height(X0, Y0), t = k == 2 ? .38 : .55; M.grp(); for (let q = 0; q < 4; q++) { const a = q * 1.57 + rr(); M.leaf([X0, Y0, h], [Math.cos(a) * .4, Math.sin(a) * .4, 1], t, .05, rm[k], .12); } if (!k && rr() < .6) M.ell(X0, Y0 + .1, h + .42, .06, .06, .1, X.gold, { u: 5, v: 4 }); }
  at(14.2, 11.5, m => G.lincak(m, 1.2)); blocks.push([14.2, 11.5, 15.4, 12.1]);
  // scarecrow with a caping
  at(23.4, 12.6, m => { m.grp().cyl([0, 0, 0], [0, 0, 1.4], .05, .05, X.wood); m.cyl([-.55, 0, 1], [.55, 0, 1], .05, .05, X.wood); m.grp().box(-.25, -.08, .55, .25, .1, 1.1, X.red); m.grp().ell(0, 0, 1.35, .2, .18, .2, X.weaveB); m.grp().cyl([0, 0, 1.45], [0, 0, 1.75], .42, .02, X.weave, { u: 14 }); }, .2);
  if (opt.fest) { for (const [x, y, c] of [[25.6, 25, 'red'], [24.8, 29.2, 'gold'], [27.6, 33, 'red'], [32.4, 33.2, 'gold'], [35.4, 29.8, 'red'], [35.2, 25, 'gold'], [31, 60.8, 'red'], [35.4, 61.6, 'gold']]) at(x, y, m => G.umbul(m, c), .1);
    at(20.6, 28.4, m => G.wayangScreen(m), [0, -.15, 4, .15]); at(23.5, 31.8, m => { m.grp().box(-1, -.6, 0, 1, .6, .4, X.wood, X.red); m.push(0, 0, .4, 0, .8); G.tumpeng(m); m.pop(); }, [-1, -.6, 1, .6]); at(26.2, 31.8, m => { m.grp().box(-1.3, -.7, 0, 1.3, .7, .05, X.weave); });
    const pts = [[25.6, 25, 2.4], [30, 28, 3.3], [35.2, 25, 2.4], [30, 28, 3.3], [32.4, 33.2, 2.4], [30, 28, 3.3], [24.8, 29.2, 2.4]]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; M.grp(); let p = a; for (let k = 1; k <= 8; k++) { const t = k / 8, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - Math.sin(t * Math.PI) * .5]; M.cyl(p, q, .02, .02, X.dark, { u: 4 }); if (k % 2) { M.ell(q[0], q[1], q[2] - .16, .13, .13, .14, mat(['red', 'gold', 'pink'][k % 3], null, { glow: 3 }), { u: 8, v: 6 }); M.lights.push([q[0], q[1], q[2] - 1, .9]); } p = q; } } }
  // --- planting: forest edges, bushes, flowers. Same seeds every time, so variants match.
  const r = rng(2024), placed = [], free = (x, y, m) => { const u = x - y, v = x + y; if (waterD(x, y) < m * .8 || roadD(x, y) < m || inR(x, y, FIELD, m) || inR(x, y, SAWAH, m + .4) || paddy(x, y) || Math.hypot(x - 30, y - 28) < PLAZA[2] + m) return 0; for (const b of KEEP) if (x > b[0] - m && y > b[1] - m && x < b[2] + m && y < b[3] + m) return 0; return 1; };
  for (let i = 0; i < 26000; i++) { const u = (r() - .5) * 94, v = r() * 136 - 4, x = (u + v) / 2, y = (v - u) / 2, k = r(), k2 = r(); const edge = Math.max((Math.abs(u) - 36.5) / 4, (v - 116) / 4, u < -14 ? (24 - v) / 6 : 0, u > 27 && v < 58 ? (52 - v) / 6 : 0), dens = cl(.03 + edge, .012, 1); const big = k < dens, m = big ? 1.5 : .55; if (!free(x, y, m)) continue; const sp = big ? 1.75 : .8; if (placed.some(p => Math.hypot(p[0] - x, p[1] - y) < (sp + p[2]) / 2 * 1.1)) continue; const patch = noise(x * .3, y * .3, 77); if (!big && (patch < .52 ? k2 > .012 : k2 > .3)) continue;
    placed.push([x, y, sp]); const a = r();
    if (big) { const hill = u < -14 && v < 34; at(x, y, (m, q) => hill && a < .6 ? G.bamboos(m, q, 9) : a < .16 ? G.palm(m, q, 3.6 + q() * 1.2) : a < .3 ? G.tree(m, q, 'gold', .9) : a < .44 ? G.tree(m, q, 'leaf', 1, { flower: .16 }) : a < .52 ? G.banana(m, q) : a < .74 ? G.tree(m, q, 'lime', .95 + q() * .15) : G.tree(m, q, 'leaf', 1 + q() * .2), hill && a < .6 ? .55 : .3); }
    else at(x, y, (m, q) => a < .11 ? G.bush(m, q, 'leaf', .9) : a < .19 ? G.bush(m, q, 'leaf', 1, { flower: .22 }) : a < .25 ? G.bush(m, q, 'lime', .8) : a < .73 ? (m.push(0, 0, 0, 0, .72), G.flowers(m, q, a < .45 ? 'pink' : a < .64 ? 'gold' : 'violet', 7), m.pop()) : a < .8 ? G.rock(m, q) : (G.grassTuft(m, q), m.push(.3, .2), G.grassTuft(m, q, 'lime'), m.pop()), a < .25 ? .35 : a >= .73 && a < .8 ? .3 : 0); }
  // harvest box by the field and the notice board in the square
  at(36.9, 50.5, m => { m.grp().box(-.62, -.42, .06, .62, .42, .66, X.plankH, X.wood); m.grp().box(-.68, -.48, .66, .68, .48, .76, X.wood); m.box(-.62, .42, .3, .62, .45, .38, X.wood); m.grp().box(-.2, .42, .16, .2, .47, .56, mat('red')); m.box(-.1, .47, .26, .1, .49, .46, X.gold); for (const s of [-1, 1]) m.box(s * .56 - .06, .42, .06, s * .56 + .06, .46, .66, X.wood); }, [-.7, -.5, .7, .5]);
  at(34, 27.4, m => { for (const s of [-1, 1]) m.grp().cyl([s * .85, 0, 0], [s * .85, 0, 1.75], .07, .06, X.wood, { u: 6 }); m.grp().box(-.95, -.05, .6, .95, .06, 1.55, X.plankH); m.grp(); G.tier(m, [-1.15, -.4, 1.15, .45], 1.6, [-.9, -.02, .9, .02], 1.95); for (const [a, z, c, w, h] of [[-.6, .98, 'cream', .42, .42], [-.08, 1.08, 'weave', .36, .34], [.44, .94, 'cream', .46, .48], [-.2, .72, 'gold', .3, .24]]) { m.grp().box(a - w / 2, .06, z - h / 2 + .06, a + w / 2, .09, z + h / 2 + .06, mat(c)); m.ell(a, .1, z + h / 2, .04, .03, .04, X.red, { u: 5, v: 4 }); } }, [-.95, -.2, .95, .2]);
  return { meshes: [g, M], blocks, lights: M.lights };
}
// clear ground kept free of random plants: buildings, talking spots, gathering spots
const KEEP = [[23, 43, 31, 53], [19, 48, 24, 55], [22, 55.5, 28, 58.5], [43, 42, 47.5, 46], [12, 20, 21, 28.5], [20, 27, 25.5, 33], [28, 17.5, 36, 24], [7, 31, 14, 38.5], [35, 38.6, 39.4, 42], [30, 61, 36, 64.5], [44, 11.5, 52, 19.5], [51, 15, 57, 22.5], [24, 50, 43, 56.5], [14, 11, 24, 21], [31, 40.8, 40, 51], [52, 43, 55, 48], [13, 10.5, 17, 18], [25, 18, 29, 24], [24, 22, 36, 35]];
export function navGrid(blocks) { const N = 184, off = -10, out = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = off + (i + .5) / 2, y = off + (j + .5) / 2, u = x - y, v = x + y; const br = (x > 38 && x < 43.9 && y > 22.6 && y < 24) || (x > 53.4 && x < 57.7 && y > 44.9 && y < 46.4); let h = br ? 0 : height(x, y), b = (!br && (waterD(x, y) < .15)) || Math.abs(u) > 41 || v < 8 || v > 118 || inR(x, y, SAWAH) && 0; if (paddy(x, y) && !bund(x, y)) b = 1; if (x > 13 && x < 19 && y > 21 && y < 27) h = .4; else if (x >= 19 && x < 19.6 && y > 23 && y < 25 || y >= 27 && y < 27.6 && x > 15 && x < 17) h = .2;
    for (const q of blocks) if (x > q[0] - .24 && y > q[1] - .24 && x < q[2] + .24 && y < q[3] + .24) { b = 1; break; } out[j * N + i] = b ? 255 : Math.round((h + 1) * 40); } return { N, off, data: out }; }

// ---------- inside the house ----------
export const RW = 400, RH = 300, ROX = 190, ROY = 96;
export function room() { const M = new Mesh(), w = 9, d = 7.5, h = 3, r = rng(5), bl = []; const B = (...a) => bl.push(a); M.lights = [];
  M.grp(); M.quad([0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0], mat('wood', (p, n, [u, v]) => { const c = fl(v / .42); return (fr(v / .42) < .12 ? -1.4 : 0) + (hash(c, fl(u / 2.2 + c * .4)) - .5) * .9 + .1; }), [0, 0, 1]); M.quad([0, d, -.25], [w, d, -.25], [w, d, 0], [0, d, 0], X.woodD, [0, 1, 0]); M.quad([w, d, -.25], [w, 0, -.25], [w, 0, 0], [w, d, 0], X.woodD, [1, 0, 0]);
  const wt = mat('weave', (p, n, [u, v]) => v < .7 ? ['wood', fr(u / .3) < .15 ? -1 : 0] : v < .78 ? ['wood', .8] : ((fl(u / .15) + (fl(v / .15) >> 1)) & 1 ? .2 : -.4), { noshade: 1 }); M.grp(); M.quad([0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h], wt, [0, 1, 0]); M.grp(); M.quad([0, d, 0], [0, 0, 0], [0, 0, h], [0, d, h], wt, [1, 0, 0]); M.grp(); M.box(-.12, -.12, h, w, .05, h + .14, X.wood); M.box(-.12, -.12, h, .05, d, h + .14, X.wood); for (const x of [.05, 3, 6, w - .1]) M.box(x - .06, 0, 0, x + .1, .12, h, X.wood); for (const y of [3.7, d - .1]) M.box(0, y - .06, 0, .12, y + .1, h, X.wood);
  const win = (f) => { M.box(-.6, 0, 1.15, .6, .08, 2.25, X.wood); M.box(-.5, .02, 1.25, .5, .1, 2.15, X.glass); M.box(-.04, .05, 1.25, .04, .14, 2.15, X.wood); M.box(-.5, .05, 1.68, .5, .14, 1.74, X.wood); for (const s of [-1, 1]) M.quad([s * .72, .16, 1], [s * .3, .16, 1.15], [s * .42, .16, 2.4], [s * .72, .16, 2.4], mat('red', G.kawung('red', .22)), [0, 1, 0]); }; M.grp().push(4.5, 0, 0); win(); M.pop(); M.push(0, 2, 0, -Math.PI / 2); win(); M.pop();
  // bed
  M.grp().box(.3, .3, 0, 2.6, 2.1 - .1, .38, X.wood); M.box(.2, .25, 0, .35, 2.05, 1.15, X.plank); M.grp().box(.4, .36, .38, 2.55, 1.94, .58, X.cream); M.grp().box(1.1, .32, .4, 2.6, 1.98, .64, mat('blue', G.kawung('blue', .34))); M.grp().ell(.75, 1.15, .66, .26, .5, .13, X.cream); B(.2, .2, 2.7, 2.1);
  // cupboard, radio
  M.grp().box(6.4, .1, 0, 8.4, .8, 1.35, X.plank, X.wood); for (const x of [6.9, 7.9]) M.ell(x + (x < 7 ? .35 : -.35), .82, .75, .05, .05, .05, X.gold); M.grp().box(6.6, .25, 1.35, 7.3, .6, 1.75, X.red); M.box(6.65, .6, 1.42, 6.95, .62, 1.68, X.cream); M.ell(7.12, .62, 1.55, .08, .03, .08, X.gold); M.grp(); M.push(7.9, .45, 1.35); G.potted(M, r, 'pink'); M.pop(); B(6.4, 0, 8.4, .9);
  // stove (tungku) and pots
  M.push(.2, 4.2, 0); M.grp().box(0, 0, 0, 1, 2.2, .7, X.brick, X.stone); for (const y of [.55, 1.6]) { M.box(1, y - .25, .08, 1.02, y + .25, .48, X.dark); M.ell(1.0, y, .16, .06, .16, .1, mat('gold', null, { glow: 3 })); M.lights.push([1.5, 4.2 + y, .3, .7]); } M.grp().ell(.5, .55, .85, .36, .36, .24, X.dark); M.grp().cyl([.5, 1.6, .7], [.5, 1.6, 1.05], .32, .34, X.grey); M.cyl([.5, 1.6, 1.05], [.5, 1.6, 1.5], .3, .05, X.weaveB); M.pop(); B(.1, 4.1, 1.3, 6.5);
  // table on a tikar
  M.grp().box(3.6, 2.6, 0, 7.2, 5.6, .02, mat('red', (p) => { const e = Math.min(p[0] - 3.6, 7.2 - p[0], p[1] - 2.6, 5.6 - p[1]); return e < .18 ? ['gold', 0] : (fl(p[0] / .3) + fl(p[1] / .3)) & 1 ? ['weave', .2] : ['weave', -.6]; })); M.push(5.4, 4.1, 0); G.table(M, .75); M.pop(); M.push(5.4, 4.1, .6, 0, .5); G.tumpeng(M); M.pop(); B(4.75, 3.45, 6.05, 4.75);
  M.push(8.2, 3, 0); G.gentong(M); M.pop(); B(7.8, 2.6, 8.6, 3.4); M.push(8.3, 6.6, 0); G.crate(M, 'gold'); M.pop(); B(7.9, 6.2, 8.8, 7); M.push(.6, 7, 0); G.crate(M, 'green'); M.pop(); B(.2, 6.6, 1.1, 7.4);
  // wall: wayang, family photo, batik
  M.grp().box(2.95, .1, 1.3, 3.75 - .2, .14, 2.2, X.wood); M.quad([3.02, .15, 1.37], [3.48, .15, 1.37], [3.48, .15, 2.13], [3.02, .15, 2.13], mat('cream', (p, n, [u, v]) => Math.hypot(u - .15, v - .45) < .1 || (v < .33 && Math.abs(u - .15) < .11) ? ['green', 0] : Math.hypot(u - .33, v - .4) < .08 || (v < .3 && Math.abs(u - .33) < .08) ? ['red', 0] : 0), [0, 1, 0]); M.grp(); M.quad([5.35, .1, 1.1], [6.05, .1, 1.1], [6.05, .1, 2.6], [5.35, .1, 2.6], mat('wood', G.parang('wood', .3)), [0, 1, 0]);
  M.grp().box(7.05, .1, 1.75, 7.75, .13, 2.5, X.cream); M.box(7.05, .1, 2.3, 7.75, .15, 2.5, X.red); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) M.box(7.13 + i * .15, .13, 1.82 + j * .15, 7.21 + i * .15, .145, 1.9 + j * .15, (i + j) % 5 == 2 ? X.red : X.stone); // calendar
  M.grp().cyl([8.35, .08, 2.25], [8.35, .16, 2.25], .24, .24, X.wood, { u: 16 }); M.cyl([8.35, .16, 2.25], [8.35, .17, 2.25], .19, .19, X.cream, { u: 16 }); M.box(8.33, .17, 2.25, 8.37, .19, 2.4, X.dark); M.box(8.35, .17, 2.23, 8.47, .19, 2.27, X.dark); // clock
  M.grp().box(.08, 4.3, 1.75, .42, 6.3, 1.82, X.wood); ['red', 'gold', 'green', 'cream', 'violet', 'red'].forEach((c, i) => { M.grp().cyl([.25, 4.5 + i * .32, 1.82], [.25, 4.5 + i * .32, 2.08], .1, .1, mat(c), { u: 8 }); M.cyl([.25, 4.5 + i * .32, 2.08], [.25, 4.5 + i * .32, 2.13], .11, .11, X.wood, { u: 8 }); }); // spice shelf
  for (const [y, q] of [[4.6, .15], [5.1, .19], [5.7, .13]]) { M.grp().cyl([.12, y, 1.35], [.2, y, 1.35], q, q, X.grey, { u: 12 }); M.cyl([.16, y, 1.35 + q], [.16, y, 1.72], .025, .02, X.dark, { u: 4 }); } // hanging pans
  M.grp().cyl([.25, 3.55, 0], [.18, 3.6, 1.5], .035, .03, X.bambooY, { u: 5 }); M.cyl([.27, 3.53, 0], [.24, 3.56, .45], .17, .05, X.weave, { u: 8 }); // broom
  M.grp(); for (const x of [3.5, 3.72]) { M.ell(x, d - .45, .05, .08, .17, .04, X.weave, { u: 8, v: 4 }); M.ell(x, d - .5, .08, .07, .04, .04, X.red, { u: 6, v: 4 }); } // sandals
  M.grp().box(2.75, .3, 0, 3.0, .75, .55, X.wood); M.cyl([2.88, .52, .55], [2.88, .52, .72], .09, .07, X.blue, { u: 8 }); M.grp().box(6.12, .12, .82, 6.3, .2, 2.1, X.gold); M.quad([6.09, .22, .9], [6.33, .22, .9], [6.33, .22, 2.02], [6.09, .22, 2.02], mat('blue', (p, n, [u, v]) => (u * 3 + v) % .7 < .16 ? 1 : 0), [0, 1, 0]); // mirror
  M.grp().box(3.9, d - .8, 0, 5.3, d - .1, .03, mat('roof', G.lurik('roof', 'cream', .3))); M.lights.push([4.5, 1, 1.2, 1.4], [5.4, 4, 1, 1.8], [1, 2, 1.2, 1.2]);
  return { meshes: [M], blocks: bl, lights: M.lights, w, d, exit: [4.6, d - .45] }; }
