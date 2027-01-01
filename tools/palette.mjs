// The one and only palette ("LUT") of the game. Every sprite, tile, portrait and icon
// is drawn with these ramps, so the whole village always shares the same light and mood.
// Each ramp: [deep shadow / outline, shadow, half-tone, sunlit, highlight]
// Shadows lean to violet, highlights lean to warm yellow.
export const RAMPS = {
  water:   ['#1d3b5e','#235a78','#2c7f8e','#46a39d','#a5e3cd'], // must stay first: animated at runtime
  grass:   ['#2a5550','#3a7a52','#5f9f3f','#8cc23f','#bfdc56'],
  leaf:    ['#1d3a42','#25564c','#377c46','#5fa33e','#a4cc48'],
  lime:    ['#2a5044','#3c783f','#66a338','#9cc93e','#dce76a'],
  pink:    ['#6d2350','#a93464','#d94c76','#f47f92','#ffc1bf'],
  gold:    ['#844534','#ba6c30','#dd9630','#f7c544','#ffec8c'],
  roof:    ['#4f2442','#7f3546','#b04b42','#db7043','#ffa75f'],
  wood:    ['#33233c','#523544','#774c47','#a36c4d','#d19962'],
  weave:   ['#604350','#8d6853','#b78e5d','#dfbf7b','#f9e6aa'],
  stone:   ['#484668','#6a688a','#918ea2','#bfb8b4','#e9e1cb'],
  path:    ['#6b6699','#9088b2','#cdb088','#f0d793','#fdeebb'],
  soil:    ['#3b2539','#5a3542','#7a4a41','#9f664a','#c68c5d'],
  wet:     ['#271b33','#3a2637','#4d2f39','#633d3d','#7f5346'],
  skin:    ['#83443f','#b5674f','#d68b60','#f3b984','#ffdcae'],
  tan:     ['#62333c','#8d4b45','#b06a4c','#d18f61','#eeb984'],
  blue:    ['#232f63','#2c4c90','#3873b6','#58a1d6','#afdff0'],
  red:     ['#55193b','#8a2540','#b93541','#e2544a','#ff9a72'],
  green:   ['#1c4349','#256355','#338460','#59ad70','#a3d892'],
  cream:   ['#7f6e8b','#b19fa6','#d9c5ae','#f8e8c8','#fffaea'],
  violet:  ['#33265c','#503a80','#7350a0','#9f74c1','#dcb8e6'],
  hair:    ['#1c162d','#29203c','#3a2b48','#523c58','#80607a'],
  snow:    ['#6f7ba8','#9db0d2','#c9d9ea','#ecf3f7','#ffffff'],
  white:   ['#7b86a3','#a9b4c6','#d3dadd','#f1f3ee','#ffffff'],
  grey:    ['#5d5a7c','#8886a0','#aeabbc','#d6d2d6','#f6f3ee'],
  // plants that follow the calendar on their own: blossom trees, fruit, and evergreens that never turn
  bungur:  ['#25505a','#2f7a52','#57a043','#8cc63f','#cfe65c'],
  buah:    ['#844534','#ba6c30','#dd9630','#f7c544','#ffec8c'],
  palem:   ['#1f4046','#2b6350','#469044','#7ab83e','#c0da58'],
};
export const NAMES = Object.keys(RAMPS);
export const COLORS = [[0,0,0]];
export const BASE = {};
for (const n of NAMES) {
  BASE[n] = COLORS.length;
  for (const h of RAMPS[n]) COLORS.push([1,3,5].map(i => parseInt(h.slice(i, i+2), 16)));
}
// in-between tones live after the full ones: pal('grass', 2.5) sits halfway between tone 2 and 3
export const HALF = COLORS.length, mid = (a, b) => a.map((v, i) => Math.round((v + b[i]) / 2));
for (const n of NAMES) for (let i = 0; i < 4; i++) COLORS.push(mid(COLORS[BASE[n] + i], COLORS[BASE[n] + i + 1]));
export const pal = (r, l) => { const h = Math.max(0, Math.min(8, Math.round(l * 2))); return h & 1 ? HALF + (BASE[r] - 1) / 5 * 4 + (h >> 1) : BASE[r] + (h >> 1); };
