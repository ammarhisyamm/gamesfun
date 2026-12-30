// Tiny software renderer: 3D shapes in, palette-indexed pixel art out.
import { COLORS, pal } from './palette.mjs';
import zlib from 'node:zlib';
import fs from 'node:fs';

export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const hash = (x, y = 0, z = 0) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647 ^ 0x5bd1e995); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const sm = t => t * t * (3 - 2 * t);
export const noise = (x, y, s = 0) => { const i = Math.floor(x), j = Math.floor(y), a = sm(x - i), b = sm(y - j);
  return (hash(i, j, s) * (1 - a) + hash(i + 1, j, s) * a) * (1 - b) + (hash(i, j + 1, s) * (1 - a) + hash(i + 1, j + 1, s) * a) * b; };
const norm = v => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const SUN = norm([-0.42, 0.5, 0.78]);

let GID = 1;
export class Mesh {
  constructor() { this.t = []; this.g = GID++; this.st = [[1, 0, 0, 0, 0, 1]]; this.m = [1, 0, 0, 0, 0, 1]; }
  grp() { this.g = GID++; return this; }
  // local frame: rotate about z by a, scale, translate
  push(x = 0, y = 0, z = 0, a = 0, s = 1) { const [c0, s0, tx, ty, tz, k] = this.m; this.st.push(this.m); const c = Math.cos(a), n = Math.sin(a);
    this.m = [c0 * c - s0 * n, s0 * c + c0 * n, tx + (c0 * x - s0 * y) * k, ty + (s0 * x + c0 * y) * k, tz + z * k, k * s]; return this; }
  pop() { this.m = this.st.pop(); return this; }
  P(p) { const [c, s, x, y, z, k] = this.m; return [x + (c * p[0] - s * p[1]) * k, y + (s * p[0] + c * p[1]) * k, z + p[2] * k]; }
  N(n) { const [c, s] = this.m; return norm([c * n[0] - s * n[1], s * n[0] + c * n[1], n[2]]); }
  tri(a, b, c, mat, na, nb, nc, ua, ub, uc, two) {
    const l = [a, b, c]; a = this.P(a); b = this.P(b); c = this.P(c);
    const f = norm(cross(sub(b, a), sub(c, a)));
    this.t.push({ a, b, c, l, mat, g: this.g, na: na ? this.N(na) : f, nb: nb ? this.N(nb) : f, nc: nc ? this.N(nc) : f, ua: ua || [0, 0], ub: ub || [0, 0], uc: uc || [0, 0], two });
  }
  // quad with uv in world units along a->b (u) and a->d (v)
  quad(a, b, c, d, mat, n) { const w = Math.hypot(...sub(b, a)), h = Math.hypot(...sub(d, a));
    this.tri(a, b, c, mat, n, n, n, [0, 0], [w, 0], [w, h], !n); this.tri(a, c, d, mat, n, n, n, [0, 0], [w, h], [0, h], !n); return this; }
  poly(pts, mat, n) { for (let i = 1; i < pts.length - 1; i++) this.tri(pts[0], pts[i], pts[i + 1], mat, n, n, n, 0, 0, 0, !n); return this; }
  box(x0, y0, z0, x1, y1, z1, mat, top = mat) {
    this.quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], mat, [0, 1, 0]);
    this.quad([x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], mat, [1, 0, 0]);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y0, z1], [x1, y0, z1], mat, [0, -1, 0]);
    this.quad([x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], mat, [-1, 0, 0]);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1], top, [0, 0, 1]); return this; }
  ell(cx, cy, cz, rx, ry, rz, mat, o = {}) { const U = o.u || 16, V = o.v || 10, lo = o.lo ?? -Math.PI / 2, hi = o.hi ?? Math.PI / 2;
    const p = (i, j) => { const a = i / U * 2 * Math.PI, b = lo + (hi - lo) * j / V, c = Math.cos(b), n = [Math.cos(a) * c, Math.sin(a) * c, Math.sin(b)];
      return [[cx + n[0] * rx, cy + n[1] * ry, cz + n[2] * rz], norm([n[0] / rx, n[1] / ry, n[2] / rz]), [i / U, j / V]]; };
    for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const A = p(i, j), B = p(i + 1, j), C = p(i + 1, j + 1), D = p(i, j + 1);
      this.tri(A[0], B[0], C[0], mat, A[1], B[1], C[1], A[2], B[2], C[2]); this.tri(A[0], C[0], D[0], mat, A[1], C[1], D[1], A[2], C[2], D[2]); } return this; }
  // tapered cylinder between two points
  cyl(a, b, r0, r1, mat, o = {}) { const U = o.u || 10, d = norm(sub(b, a)), L = Math.hypot(...sub(b, a)), e = Math.abs(d[2]) > .9 ? [1, 0, 0] : [0, 0, 1], s = norm(cross(d, e)), t = cross(d, s), sl = (r0 - r1) / L;
    const n = i => { const w = i / U * 2 * Math.PI; return [0, 1, 2].map(k => s[k] * Math.cos(w) + t[k] * Math.sin(w)); }, at = (c, m, r) => [0, 1, 2].map(k => c[k] + m[k] * r);
    for (let i = 0; i < U; i++) { const m = n(i), q = n(i + 1), nm = norm([0, 1, 2].map(k => m[k] + d[k] * sl)), nq = norm([0, 1, 2].map(k => q[k] + d[k] * sl));
      const A = at(a, m, r0), B = at(a, q, r0), C = at(b, q, r1), D = at(b, m, r1), u0 = i / U, u1 = (i + 1) / U;
      this.tri(A, B, C, mat, nm, nq, nq, [u0, 0], [u1, 0], [u1, L]); this.tri(A, C, D, mat, nm, nq, nm, [u0, 0], [u1, L], [u0, L]);
      if (r1 && !o.open) this.tri(b, D, C, o.cap || mat, d, d, d); if (r0 && !o.open) { const g = d.map(v => -v); this.tri(a, B, A, o.cap || mat, g, g, g); } } return this; }
  // a leaf / petal: diamond card from p along dir with a width, bending down
  leaf(p, dir, len, w, mat, droop = 0, n) { const d = norm(dir), s = norm(cross(d, [0, 0, 1])), k = (t, o) => [p[0] + d[0] * len * t + s[0] * o, p[1] + d[1] * len * t + s[1] * o, p[2] + d[2] * len * t - droop * t * t + s[2] * o];
    const N = 4; for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, wa = w * Math.sin(Math.PI * Math.min(1, a * .85 + .12)), wb = i == N - 1 ? 0 : w * Math.sin(Math.PI * Math.min(1, b * .85 + .12));
      const A = k(a, -wa), B = k(a, wa), C = k(b, wb), D = k(b, -wb); this.tri(A, B, C, mat, n, n, n, [a, -1], [a, 1], [b, 1], !n); this.tri(A, C, D, mat, n, n, n, [a, -1], [b, 1], [b, -1], !n); } return this; }
  add(o) { for (const q of o.t) this.t.push(q); return this; }
}

export const VIEW = { S: 22.627417, e: Math.PI / 6 };
const proj = v => { const k = Math.SQRT1_2 * v.S, a = k, b = k * Math.sin(v.e), c = v.S * Math.cos(v.e), d = Math.SQRT1_2 * Math.cos(v.e), f = Math.sin(v.e);
  return p => [(p[0] - p[1]) * a, (p[0] + p[1]) * b - p[2] * c, (p[0] + p[1]) * d + p[2] * f]; };

export const R = 2; // texels per logical art pixel
// returns {w,h,px (palette index),z (height of the visible surface), g}; sizes are in texels, options in logical pixels
export function render(meshes, o) {
  const k0 = o.R || R, w = o.w * k0, h = o.h * k0, ox = o.ox * k0, oy = o.oy * k0, v0 = o.view || VIEW, view = { ...v0, S: v0.S * k0 }, pr = proj(view), T = []; for (const m of [].concat(meshes)) for (const t of m.t) T.push(t);
  const n = w * h, zb = new Float32Array(n).fill(-1e9), id = new Int32Array(n).fill(-1), ba = new Float32Array(n), bb = new Float32Array(n);
  const vd = [Math.SQRT1_2 * Math.cos(view.e), Math.SQRT1_2 * Math.cos(view.e), Math.sin(view.e)];
  const raster = (A, B, C, W, H, Z, cb) => { const ar = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (Math.abs(ar) < 1e-9) return;
    const x0 = Math.max(0, Math.ceil(Math.min(A[0], B[0], C[0]) - .5)), x1 = Math.min(W - 1, Math.floor(Math.max(A[0], B[0], C[0]) - .5)), y0 = Math.max(0, Math.ceil(Math.min(A[1], B[1], C[1]) - .5)), y1 = Math.min(H - 1, Math.floor(Math.max(A[1], B[1], C[1]) - .5));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const X = x + .5, Y = y + .5;
      const v = ((X - A[0]) * (C[1] - A[1]) - (Y - A[1]) * (C[0] - A[0])) / ar, u = ((B[0] - A[0]) * (Y - A[1]) - (B[1] - A[1]) * (X - A[0])) / ar; if (u < -1e-6 || v < -1e-6 || u + v > 1.000001) continue;
      const d = A[2] + v * (B[2] - A[2]) + u * (C[2] - A[2]), i = y * W + x; if (d > Z[i]) { Z[i] = d; cb && cb(i, v, u); } } };
  T.forEach((t, k) => { const f = p => { const q = pr(p); return [q[0] + ox, q[1] + oy, q[2]]; }; raster(f(t.a), f(t.b), f(t.c), w, h, zb, (i, v, u) => { id[i] = k; ba[i] = v; bb[i] = u; }); });
  // shadow map
  const L = o.sun || SUN, sx = norm(cross([0, 0, 1], L)), sy = cross(L, sx), Q = (o.sres || 26) * 1.6; let mx = 1e9, my = 1e9, Mx = -1e9, My = -1e9; const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  for (const t of T) for (const p of [t.a, t.b, t.c]) { const a = dot(p, sx) * Q, b = dot(p, sy) * Q; if (a < mx) mx = a; if (a > Mx) Mx = a; if (b < my) my = b; if (b > My) My = b; }
  const SW = Math.ceil(Mx - mx) + 8, SH = Math.ceil(My - my) + 8, S = new Float32Array(SW * SH).fill(-1e9), lp = p => [dot(p, sx) * Q - mx + 4, dot(p, sy) * Q - my + 4, dot(p, L)];
  if (o.shadow !== false) for (const t of T) if (!t.mat.noshadow) raster(lp(t.a), lp(t.b), lp(t.c), SW, SH, S);
  const px = new Uint8Array(n), zz = new Float32Array(n), g = new Int32Array(n), lev = new Float32Array(n), ramp = new Array(n), up = new Uint8Array(n), wp = new Float32Array(n * 3), wn = new Float32Array(n * 3), soft = o.soft ?? .07, PC = [[0, 0]]; for (let i = 0; i < 12; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / 12); PC.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const geo = i => { const t = T[id[i]], v = ba[i], u = bb[i], q = 1 - u - v, mix = (a, b, c) => [a[0] * q + b[0] * v + c[0] * u, a[1] * q + b[1] * v + c[1] * u, (a[2] || 0) * q + (b[2] || 0) * v + (c[2] || 0) * u]; let nn = norm(mix(t.na, t.nb, t.nc)); if (dot(nn, vd) < 0 && t.two) nn = nn.map(a => -a); return [t, mix(t.a, t.b, t.c), nn, mix]; };
  for (let i = 0; i < n; i++) if (id[i] >= 0) { const [, p, nn] = geo(i); wp.set(p, i * 3); wn.set(nn, i * 3); }
  // how much sky each surface can see: corners, eaves and the ground under things get darker
  const aoR = o.ao ?? .85, AO = []; { const rad = aoR * view.S * .8; for (let i = 0; i < 20; i++) { const a = i * 2.39996, r = rad * Math.pow((i + .7) / 20, .8); AO.push([Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)]); } }
  const occ = i => { const x = i % w, y = i / w | 0, a = i * 3, nx = wn[a], ny = wn[a + 1], nz = wn[a + 2]; let s = 0; for (const [dx, dy] of AO) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (id[j] < 0) continue; const b = j * 3, ex = wp[b] - wp[a], ey = wp[b + 1] - wp[a + 1], ez = wp[b + 2] - wp[a + 2], d = Math.hypot(ex, ey, ez); if (d < .03 || d > aoR * 1.6) continue; const c = (ex * nx + ey * ny + ez * nz) / d - .12; if (c > 0) s += c * (1 - d / (aoR * 1.6)); } return Math.min(1, s / AO.length * 3.1); };
  for (let i = 0; i < n; i++) { if (id[i] < 0) continue; const [t, p, nn, mix] = geo(i), lo = mix(t.l[0], t.l[1], t.l[2]), uv = mix(t.ua, t.ub, t.uc);
    const s = lp([p[0] + nn[0] * .06, p[1] + nn[1] * .06, p[2] + nn[2] * .06]); let nl = dot(nn, L); if (t.two && t.mat.thin) nl = Math.abs(nl) * .8 + .2;
    let sun = 1; if (nl <= .02) sun = 0; else if (o.shadow !== false && !t.mat.noshade) { let c = 0; const rr = soft * Q; for (const [a, b] of PC) { const X = s[0] + a * rr | 0, Y = s[1] + b * rr | 0; if (X < 0 || Y < 0 || X >= SW || Y >= SH || S[Y * SW + X] <= s[2] + .06 + soft * .5) c++; } sun = c / PC.length; }
    const lit = sun > .5, ao = t.mat.noao ? 0 : occ(i), amb = .72 + .62 * Math.max(0, nn[2]) + .25 * Math.max(0, nn[1]) - ao * 1.25, dir = 1.35 + nl * 2.25 - ao * .8; let r = t.mat.r, l = amb + (dir - amb) * sun * Math.min(1, nl * 6 + .15);
    if (t.mat.tex) { const e = t.mat.tex(p, nn, uv, lo, lit); if (Array.isArray(e)) { r = e[0]; l = e[2] ? e[1] - (e[3] ? 0 : ao * .5) : l + e[1]; } else l += e; }
    if (t.mat.glow) l = Math.max(l, t.mat.glow);
    lev[i] = Math.max(0, Math.min(4, l + (t.mat.o || 0))); ramp[i] = r; g[i] = t.g; zz[i] = p[2]; up[i] = nn[2] > .5 && ao < .55 && !t.mat.glow ? 1 : 0; }
  // edges: a dark rim where an object ends in front of something further away, a light one along sunny corners
  if (o.outline !== false) { const L0 = lev.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (id[i] < 0 || T[id[i]].mat.noline) continue; let e = 0;
    for (const [dx, dy, k] of [[1, 0, 2], [0, 1, 2], [-1, 0, 1.3], [0, -1, .9]]) { const X = x + dx, Y = y + dy; const j = Y * w + X; const out = X < 0 || Y < 0 || X >= w || Y >= h; if (out ? o.frame === false : (id[j] >= 0 && (g[j] === g[i] || zb[j] > zb[i] - (o.gap || .16)))) continue; if (out && o.big) continue; e = Math.max(e, k); }
    if (e) lev[i] = Math.max(0, L0[i] - e * (o.line ?? .8)); else if (y > 0 && x > 0 && L0[i] > 1.9) { for (const j of [i - w, i - 1, i + 1]) if (id[j] >= 0 && g[j] === g[i] && Math.abs(zb[j] - zb[i]) < .12) { const a = i * 3, b = j * 3, c = wn[a] * wn[b] + wn[a + 1] * wn[b + 1] + wn[a + 2] * wn[b + 2]; if (c < .6 && wn[a + 2] > wn[b + 2] + .2) { lev[i] = Math.min(4, L0[i] + .5); break; } } } } }
  const DB = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let i = 0; i < n; i++) if (id[i] >= 0) { const d = !o.dither ? 0 : (DB[(i / w & 3) * 4 + (i % w & 3)] - 7.5) / 16 * .16; px[i] = pal(ramp[i], lev[i] + d); }
  return { w, h, up, px, z: zz, g, ox, oy, id, T };
}
export const mat = (r, tex, o = {}) => ({ r, tex, ...o });

const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
export function png(file, w, h, px, scale = 1) { // indexed png, index 0 = transparent
  const W = w * scale, H = h * scale, raw = Buffer.alloc((W + 1) * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) raw[y * (W + 1) + 1 + x] = px[(y / scale | 0) * w + (x / scale | 0)];
  const ch = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]); let c = ~0; for (const v of b) c = CRC[(c ^ v) & 255] ^ c >>> 8; const l = Buffer.alloc(4), e = Buffer.alloc(4); l.writeUInt32BE(d.length); e.writeUInt32BE(~c >>> 0); return Buffer.concat([l, b, e]); };
  const hd = Buffer.alloc(13); hd.writeUInt32BE(W); hd.writeUInt32BE(H, 4); hd[8] = 8; hd[9] = 3;
  fs.writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), ch('IHDR', hd), ch('PLTE', Buffer.from(COLORS.flat())), ch('tRNS', Buffer.from([0])), ch('IDAT', zlib.deflateSync(raw, { level: 9 })), ch('IEND', Buffer.alloc(0))])); }
