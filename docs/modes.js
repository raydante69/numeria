/* =====================================================================
   NUMÉRIA — logique des modes : Équation mystère et Mots croisés de nombres
   (pas d'affichage ici : seulement les règles, testées automatiquement)
   ===================================================================== */
(function (root) {
'use strict';
const L = typeof module !== 'undefined' && module.exports ? require('./levels.js') : root.NUMERIA;
const { evalTokens, rng } = L;
const OPS = ['+', '−', '×', '÷'];

/* ---------------------------------------------------------------
   ÉQUATION MYSTÈRE : deviner une égalité de 8 caractères en 6 essais
   --------------------------------------------------------------- */
const EQ_LEN = 8, EQ_TRIES = 6;

// Découpe « 12+3×4=24 » en morceaux ; renvoie null si l'écriture est fausse
function parseSide(str) {
  const t = []; let num = '';
  for (const ch of str) {
    if (/[0-9]/.test(ch)) { num += ch; continue; }
    if (!OPS.includes(ch)) return null;
    if (!num) return null;                       // deux signes de suite ou signe au début
    if (num.length > 1 && num[0] === '0') return null; // pas de 0 devant
    t.push(+num, ch); num = '';
  }
  if (!num || (num.length > 1 && num[0] === '0')) return null;
  t.push(+num);
  return t;
}
// Vérifie un essai : 'ok' ou un message simple
function eqCheck(guess) {
  if (guess.length !== EQ_LEN) return `Il faut ${EQ_LEN} caractères.`;
  const parts = guess.split('=');
  if (parts.length !== 2) return 'Il faut un seul signe =.';
  const left = parseSide(parts[0]), right = parseSide(parts[1]);
  if (!left || !right) return 'Ce calcul est mal écrit.';
  if (right.length !== 1) return 'À droite du =, il faut un seul nombre.';
  if (left.length < 3) return 'À gauche du =, il faut un calcul.';
  const v = evalTokens(left);
  if (Math.abs(v - right[0]) > 1e-9) return 'Ce n\'est pas une vraie égalité.';
  return 'ok';
}
// Couleurs d'un essai : g = bonne place, y = dans l'équation ailleurs, x = absent
function eqScore(guess, answer) {
  const res = Array(EQ_LEN).fill('x'), left = {};
  for (let i = 0; i < EQ_LEN; i++) {
    if (guess[i] === answer[i]) res[i] = 'g';
    else left[answer[i]] = (left[answer[i]] || 0) + 1;
  }
  for (let i = 0; i < EQ_LEN; i++) {
    if (res[i] === 'g') continue;
    if (left[guess[i]] > 0) { res[i] = 'y'; left[guess[i]]--; }
  }
  return res;
}
// Crée l'équation du jour (même graine = même équation pour tout le monde)
function eqGenerate(seed) {
  const r = rng(seed), R = (a, b) => a + Math.floor(r() * (b - a + 1)), pick = a => a[Math.floor(r() * a.length)];
  for (let tries = 0; tries < 5000; tries++) {
    const three = r() < .45;
    const nums = three ? [R(1, 20), R(1, 20), R(1, 12)] : [R(2, 99), R(2, 99)];
    const ops = three ? [pick(OPS), pick(OPS)] : [pick(OPS)];
    if (ops.some((o, i) => (o === '×' || o === '÷') && nums[i + 1] === 1)) continue;
    const t = []; nums.forEach((n, i) => { t.push(n); if (i < ops.length) t.push(ops[i]); });
    const v = evalTokens(t);
    if (!Number.isInteger(v) || v < 1) continue;
    const s = t.join('') + '=' + v;
    if (s.length !== EQ_LEN) continue;
    if (eqCheck(s) !== 'ok') continue;
    return s;
  }
  return '12+35=47';
}

/* ---------------------------------------------------------------
   MOTS CROISÉS DE NOMBRES : grille 5 × 5
      A o B = C
      o   o   o
      D o E = F
      =   =   =
      G   H   I
   lignes : A o1 B = C, D o2 E = F
   colonnes : A o3 D = G, B o4 E = H, C o5 F = I
   --------------------------------------------------------------- */
const CROSS_LEVELS = [
  { name: 'Facile', ops: ['+', '−'], max: 9, hide: 3, reward: 10 },
  { name: 'Moyen', ops: ['+', '−', '×'], max: 12, hide: 4, reward: 18 },
  { name: 'Difficile', ops: ['+', '−', '×', '÷'], max: 15, hide: 5, reward: 25 },
  { name: 'Expert', ops: ['+', '−', '×', '÷'], max: 25, hide: 5, minMul: 3, reward: 40 }
];
const KEYS = 'ABCDEFGHI';
const EQS = [['A', 1, 'B', 'C'], ['D', 2, 'E', 'F'], ['A', 3, 'D', 'G'], ['B', 4, 'E', 'H'], ['C', 5, 'F', 'I']];
const POS = { A: [0, 0], B: [0, 2], C: [0, 4], D: [2, 0], E: [2, 2], F: [2, 4], G: [4, 0], H: [4, 2], I: [4, 4] };
const OP_POS = { 1: [0, 1], 2: [2, 1], 3: [1, 0], 4: [1, 2], 5: [1, 4] };
const EQ_SIGN_POS = [[0, 3], [2, 3], [3, 0], [3, 2], [3, 4]];
const apply = (a, o, b) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b;

// Résout une grille en remplissant les cases une par une (une seule inconnue par calcul)
function crossSolve(vals, ops, hidden) {
  const v = Object.assign({}, vals); hidden.forEach(k => { delete v[k]; });
  let progress = true;
  while (progress) {
    progress = false;
    for (const [x, oi, y, z] of EQS) {
      const o = ops[oi], miss = [x, y, z].filter(k => v[k] === undefined);
      if (miss.length !== 1) continue;
      const m = miss[0]; let val;
      if (m === z) val = apply(v[x], o, v[y]);
      else if (m === x) val = o === '+' ? v[z] - v[y] : o === '−' ? v[z] + v[y] : o === '×' ? v[z] / v[y] : v[z] * v[y];
      else val = o === '+' ? v[z] - v[x] : o === '−' ? v[x] - v[z] : o === '×' ? v[z] / v[x] : v[x] / v[z];
      if (!Number.isFinite(val)) continue;
      v[m] = val; progress = true;
    }
  }
  return KEYS.split('').every(k => v[k] === vals[k]);
}
function crossGenerate(level, index) {
  const cfg = CROSS_LEVELS[level];
  const r = rng(1000003 * (level + 1) + index * 7919), R = (a, b) => a + Math.floor(r() * (b - a + 1)), pick = a => a[Math.floor(r() * a.length)];
  for (let tries = 0; tries < 20000; tries++) {
    const ops = { 1: pick(cfg.ops), 2: pick(cfg.ops), 3: pick(cfg.ops), 4: pick(cfg.ops), 5: pick(cfg.ops) };
    const vals = { A: R(1, cfg.max), B: R(1, cfg.max), D: R(1, cfg.max), E: R(1, cfg.max) };
    vals.C = apply(vals.A, ops[1], vals.B); vals.F = apply(vals.D, ops[2], vals.E);
    vals.G = apply(vals.A, ops[3], vals.D); vals.H = apply(vals.B, ops[4], vals.E); vals.I = apply(vals.C, ops[5], vals.F);
    if (!KEYS.split('').every(k => Number.isInteger(vals[k]) && vals[k] >= 1 && vals[k] <= 99)) continue;
    const mul = Object.values(ops).filter(o => o === '×' || o === '÷').length;
    if (mul > (level >= 2 ? 4 : 2) || mul < (cfg.minMul || 0)) continue;
    // on essaie plusieurs façons de cacher les cases, et on garde la première qui se résout
    for (let h = 0; h < 60; h++) {
      const hidden = KEYS.split('').sort(() => r() - .5).slice(0, cfg.hide);
      if (crossSolve(vals, ops, hidden)) return { level, index, vals, ops, hidden };
    }
  }
  return null;
}
// Construit la grille 5 × 5 à afficher : {t:'n'|'op'|'eq'|'x', v, k}
function crossCells(g) {
  const cells = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => ({ t: 'x' })));
  for (const k of KEYS) { const [r, c] = POS[k]; cells[r][c] = { t: 'n', k, v: g.vals[k], hidden: g.hidden.includes(k) }; }
  for (const i in OP_POS) { const [r, c] = OP_POS[i]; cells[r][c] = { t: 'op', v: g.ops[i] }; }
  EQ_SIGN_POS.forEach(([r, c]) => { cells[r][c] = { t: 'eq', v: '=' }; });
  return cells;
}

const api = { EQ_LEN, EQ_TRIES, eqCheck, eqScore, eqGenerate, CROSS_LEVELS, crossGenerate, crossSolve, crossCells };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.MODES = api;
})(this);
