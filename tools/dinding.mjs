// Doors, windows and hanging lanterns shared by every building.
import { mat } from './render.mjs';
import { X } from './models.mjs';
const PI = Math.PI;
export const glow = (r, l = 4) => mat(r, null, { glow: l });
export const win = (M, x, z, y, w = .8, h = .8, f = X.wood) => { M.lights ??= []; M.lights.push([...M.P([x, y + .5, z]), 1]); M.box(x - w / 2 - .08, y, z - .08, x + w / 2 + .08, y + .07, z + h + .08, f); M.box(x - w / 2, y + .02, z, x + w / 2, y + .09, z + h, X.glass); M.box(x - .03, y + .05, z, x + .03, y + .12, z + h, f); M.box(x - w / 2, y + .05, z + h * .55, x + w / 2, y + .12, z + h * .55 + .05, f); };
export const door = (M, x, z, y, m = X.blue, w = 1, h = 1.6) => { M.grp().box(x - w / 2 - .1, y, z, x + w / 2 + .1, y + .08, z + h + .1, X.woodD); M.box(x - w / 2, y + .04, z, x + w / 2, y + .11, z + h, m); M.box(x - .02, y + .1, z, x + .02, y + .13, z + h, X.woodD); M.ell(x + .13, y + .15, z + h * .48, .05, .05, .05, X.gold, { u: 6, v: 4 }); };
export const side = (M, x, f) => { M.push(x, 0, 0, -PI / 2); f(); M.pop(); };
export const lantern = (M, x, y, z, r = 'gold') => { M.lights.push([...M.P([x, y, z]), 1.3]); M.grp().cyl([x, y, z], [x, y, z + .3], .02, .02, X.dark, { u: 4 }); M.ell(x, y, z - .08, .14, .14, .17, glow(r), { u: 9, v: 7 }); };

