/* =====================================================================
   NUMÉRIA — les 10 mondes et les 100 niveaux
   Les réponses sont CALCULÉES par le code à partir de l'énigme :
   impossible d'avoir une réponse fausse par erreur de frappe.
   Pour changer un niveau : modifie ses nombres, la réponse suit toute seule.
   ===================================================================== */
(function (root) {
'use strict';

/* ---------- calculs ---------- */
const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
const ADD = OPS['+'], SUB = OPS['−'], MUL = OPS['×'], DIV = OPS['÷'];
const FOG = '☁';
const SYMBOLS = '▲●■★◆';

// calcule [n, op, n, op, n…] en faisant × et ÷ avant + et −
function evalTokens(t) {
  t = t.slice();
  for (let i = 1; i < t.length;) {
    if (t[i] === '×' || t[i] === '÷') t.splice(i - 1, 3, OPS[t[i]](t[i - 1], t[i + 1]));
    else i += 2;
  }
  let r = t[0];
  for (let i = 1; i < t.length; i += 2) r = OPS[t[i]](r, t[i + 1]);
  return r;
}
function tokens(expr, vals) {
  const out = []; let num = '';
  for (const ch of expr) {
    if (/[0-9]/.test(ch)) { num += ch; continue; }
    if (num) { out.push(+num); num = ''; }
    if (ch === ' ') continue;
    if (ch in OPS) out.push(ch);
    else if (vals && ch in vals) out.push(vals[ch]);
    else throw new Error('Symbole inconnu : ' + ch);
  }
  if (num) out.push(+num);
  return out;
}
const calc = (expr, vals) => evalTokens(tokens(expr, vals));
const sum = a => a.reduce((x, y) => x + y, 0);
const prod = a => a.reduce((x, y) => x * y, 1);
const digits = n => String(n).split('').reduce((s, d) => s + +d, 0);

/* ---------- aides pour les suites ---------- */
// walk(2, [x=>x*3, x=>x-3]) : 2, 6, 3, 9, 6…
function walk(start, fns) {
  const memo = [start];
  return i => { while (memo.length <= i) memo.push(fns[(memo.length - 1) % fns.length](memo[memo.length - 1])); return memo[i]; };
}
function fibo(i) { let a = 1, b = 1; for (let k = 0; k < i; k++) [a, b] = [b, a + b]; return a; }
function lookSay(i) { let s = '1'; for (let k = 0; k < i; k++) s = s.replace(/(\d)\1*/g, m => m.length + m[0]); return +s; }
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37];

/* ---------- fabrique d'un niveau ---------- */
function lvl(viz, answer, o, ctx, defQ, defHint) {
  return {
    viz, answer,
    q: o.q || defQ,
    hint: o.hint || defHint,
    explain: typeof o.explain === 'function' ? o.explain(ctx) : (o.explain || ''),
    time: o.time || 0,
    boss: !!o.boss
  };
}
function mark(arr, list, val) { (list || []).forEach(i => { arr[i] = val; }); }

// Suite : f(i) donne le i-ème nombre, n nombres visibles, puis le « ? »
function seq(f, n, o = {}) {
  const items = []; for (let i = 0; i < n; i++) items.push(f(i));
  const ans = f(n);
  const shown = items.slice(); mark(shown, o.fog, FOG);
  return lvl({ type: 'seq', items: [...shown, '?'], col: !!o.col }, ans, o, { items, ans },
    'Quel nombre vient ensuite ?', 'Regarde comment on passe d\'un nombre au suivant.');
}
// Lignes « a ◯ b = c » : fn donne c ; la dernière ligne est la question
function rows(sym, fn, pairs, o = {}) {
  const full = pairs.map(([a, b]) => [a, b, fn(a, b)]);
  const ans = full[full.length - 1][2];
  const shown = full.map(r => r.slice()); shown[shown.length - 1][2] = '?';
  (o.fog || []).forEach(([r, c]) => { shown[r][c] = FOG; });
  const q = sym === '◯' ? 'Trouve la règle ◯, puis le nombre qui manque.'
    : sym === '★' ? 'Trouve la règle secrète ★.' : 'Ici, « + » ne veut pas dire « plus »…';
  return lvl({ type: 'rows', sym, rows: shown }, ans, o, { full, ans }, q, 'Compare les deux nombres de gauche avec celui de droite.');
}
// Pyramide : chaque brique = les deux du dessous (+ ou ×). ask = [ligne, colonne], ligne 0 = le haut
function pyr(base, o = {}) {
  const f = OPS[o.op || '+'];
  const full = [base.slice()];
  while (full[0].length > 1) { const r = full[0]; full.unshift(r.slice(1).map((v, i) => f(r[i], v))); }
  const [ar, ac] = o.ask || [0, 0];
  const ans = full[ar][ac];
  const shown = full.map(r => r.slice()); shown[ar][ac] = '?';
  (o.fog || []).forEach(([r, c]) => { shown[r][c] = FOG; });
  (o.blank || []).forEach(([r, c]) => { shown[r][c] = ''; });
  const word = o.op === '×' ? 'le produit (×)' : 'la somme';
  return lvl({ type: 'pyr', rows: shown, op: o.op || '+' }, ans, o, { full, ans },
    ar === 0 && full[0].length === 1 ? 'Trouve la brique du haut.' : 'Trouve la brique qui manque.',
    'Chaque brique = ' + word + ' des deux briques juste en dessous.');
}
// Cercles : centre = somme (ou produit) des 3 nombres autour. ask = [cercle, 'c' ou 0..2]
function circles(list, o = {}) {
  const fn = o.fn === 'prod' ? prod : sum;
  const full = list.map(out => ({ out: out.slice(), c: fn(out) }));
  const [k, pos] = o.ask;
  const ans = pos === 'c' ? full[k].c : full[k].out[pos];
  const shown = full.map(x => ({ out: x.out.slice(), c: x.c }));
  if (pos === 'c') shown[k].c = '?'; else shown[k].out[pos] = '?';
  (o.fog || []).forEach(([kk, p]) => { if (p === 'c') shown[kk].c = FOG; else shown[kk].out[p] = FOG; });
  return lvl({ type: 'circles', circles: shown }, ans, o, { full, ans }, 'Trouve le nombre qui manque.',
    o.fn === 'prod' ? 'Le centre = les 3 nombres autour multipliés.' : 'Le centre = la somme des 3 nombres autour.');
}
// Équations avec des formes : chaque forme cache un nombre
function eqs(vals, lines, ask, o = {}) {
  const shown = lines.map(e => ({ e, v: calc(e, vals) }));
  (o.fog || []).forEach(i => { shown[i].v = FOG; });
  const ans = calc(ask, vals);
  const hasSym = [...(lines.join('') + ask)].some(c => SYMBOLS.includes(c));
  return lvl({ type: 'eqs', lines: [...shown, { e: ask, v: '?' }] }, ans, o, { vals, ans },
    hasSym ? 'Chaque forme cache un nombre. Trouve le résultat.' : 'Calcule. Attention à l\'ordre des calculs !',
    hasSym ? 'Commence par la ligne avec une seule sorte de forme.' : 'On fait × et ÷ avant + et −.');
}
// Grille : sums = totaux des lignes et colonnes affichés ; box = mini-sudoku
function grid(vals, o = {}) {
  const rs = vals.map(sum);
  const cs = vals[0].map((_, j) => sum(vals.map(r => r[j])));
  const [ar, ac] = o.ask;
  const ans = vals[ar][ac];
  const shown = vals.map(r => r.slice()); shown[ar][ac] = '?';
  (o.blank || []).forEach(([r, c]) => { shown[r][c] = ''; });
  (o.fog || []).forEach(([r, c]) => { shown[r][c] = FOG; });
  if (o.only) { // mini-sudoku : on ne montre que certaines cases
    shown.forEach((r, i) => r.forEach((v, j) => { if (v !== '?' && !o.only.some(([a, b]) => a === i && b === j)) shown[i][j] = ''; }));
  }
  const viz = { type: 'grid', cells: shown, box: !!o.box };
  if (o.sums) {
    viz.rs = rs.map((v, i) => (o.fogRows || []).includes(i) ? FOG : v);
    viz.cs = cs.map((v, j) => (o.fogCols || []).includes(j) ? FOG : v);
  }
  return lvl(viz, ans, o, { vals, rs, cs, ans },
    o.sums ? 'Les nombres au bout = le total de la ligne ou de la colonne.' : 'Trouve le nombre qui manque.',
    o.sums ? 'Cherche une ligne ou une colonne où il ne manque qu\'un seul nombre.' : 'Regarde une ligne complète.');
}
// Signes cachés : on trouve les signes (réponse = texte, ex. « ×+ »)
function signs(nums, ops, o = {}) {
  const t = []; nums.forEach((n, i) => { t.push(n); if (i < ops.length) t.push(ops[i]); });
  const res = evalTokens(t);
  const expr = t.join(' ');
  return lvl({ type: 'signs', nums, res }, ops.join(''), o, { ops, res, expr },
    ops.length > 1 ? 'Trouve les signes qui manquent, dans l\'ordre.' : 'Trouve le signe qui manque.',
    ops.length > 1 ? 'N\'oublie pas : × et ÷ se calculent avant + et −.' : 'Essaie les 4 signes un par un.');
}
// Formes géométriques dessinées
const SHAPE = {
  rectArea: p => p.w * p.h,
  rectPerim: p => 2 * (p.w + p.h),
  angle: p => 180 - p.a - p.b,
  triCount: p => p.parts * (p.parts + 1) / 2 * (p.h + 1),
  squares: p => { let s = 0; for (let k = 1; k <= p.n; k++) s += k * k; return s; },
  lArea: p => p.W * p.H - p.cw * p.ch,
  polySum: p => (p.n - 2) * 180,
  strip: p => p.n * (p.n + 1) / 2
};
const SHAPE_Q = {
  rectArea: 'Quelle est l\'aire du rectangle ?',
  rectPerim: 'Quel est le tour (périmètre) du rectangle ?',
  angle: 'Combien mesure l\'angle « ? » (en degrés) ?',
  triCount: 'Combien de triangles en tout ? (petits ET grands)',
  squares: 'Combien de carrés en tout ? (petits ET grands)',
  lArea: 'Quelle est l\'aire de cette forme ?',
  polySum: 'Quelle est la somme des angles de cette forme (en degrés) ?',
  strip: 'Combien de rectangles en tout ? (petits ET grands)'
};
const SHAPE_HINT = {
  rectArea: 'Aire = longueur × largeur.',
  rectPerim: 'Le tour = les 4 côtés additionnés.',
  angle: 'Dans un triangle, les 3 angles font toujours 180°.',
  triCount: 'Compte les triangles faits de 1 morceau, puis de 2, puis de 3…',
  squares: 'Compte les carrés de 1×1, puis de 2×2, puis de 3×3…',
  lArea: 'Imagine le grand rectangle complet, puis enlève le morceau qui manque.',
  polySum: 'Coupe la forme en triangles depuis un coin. Chaque triangle = 180°.',
  strip: 'Compte les rectangles de 1 case, puis de 2 cases, puis de 3…'
};
function shape(kind, p, o = {}) {
  const ans = SHAPE[kind](p);
  return lvl({ type: 'shape', kind, p }, ans, o, { p, ans }, SHAPE_Q[kind], SHAPE_HINT[kind]);
}

/* =====================================================================
   LES MONDES
   ===================================================================== */
const WORLDS = [
{ name: 'Les bases', rule: 'Suites, + et −', color: '#2EC4B6', levels: [
  seq(i => 2 + 2 * i, 4, { hint: 'Regarde de combien on avance à chaque fois.', explain: 'On ajoute 2 à chaque fois : 8 + 2 = 10.' }),
  seq(i => 25 - 5 * i, 4, { hint: 'Cette fois, les nombres descendent.', explain: 'On enlève 5 à chaque fois : 10 − 5 = 5.' }),
  rows('◯', ADD, [[7, 2], [5, 6], [8, 4]], { hint: '7 et 2 donnent 9. Quel calcul simple fait ça ?', explain: '◯ veut dire +. Donc 8 + 4 = 12.' }),
  pyr([3, 4, 2], { hint: '3 + 4 = 7. Chaque brique = la somme des deux briques en dessous.', explain: 'Chaque brique = la somme des deux en dessous : 7 + 6 = 13.' }),
  rows('◯', SUB, [[9, 3], [15, 8], [20, 6]], { hint: 'Ici, le résultat est plus petit que le premier nombre.', explain: '◯ veut dire −. Donc 20 − 6 = 14.' }),
  pyr([4, 5, 6], { ask: [2, 1], hint: 'Même règle que la pyramide d\'avant : 4 + ? = 9.', explain: '4 + 5 = 9 et 5 + 6 = 11. Puis 9 + 11 = 20.' }),
  seq(i => 1 + i * (i + 1) / 2, 5, { hint: 'Regarde les écarts : +1, +2, +3…', explain: 'L\'écart grandit de 1 à chaque fois : 11 + 5 = 16.' }),
  circles([[2, 7, 4], [5, 1, 8], [3, 6, 9]], { ask: [2, 2], q: 'Trouve le nombre qui manque dans le dernier cercle.', explain: '3 + 6 + 9 = 18.' }),
  seq(fibo, 6, { hint: 'Additionne les deux nombres juste avant.', explain: 'Chaque nombre = la somme des deux d\'avant : 5 + 8 = 13.' }),
  seq(i => i % 2 === 0 ? 3 + 3 * (i / 2) : 20 - 3 * ((i - 1) / 2), 6, { boss: true, q: 'BOSS : quel nombre vient ensuite ?', hint: 'Deux suites sont mélangées. Lis un nombre sur deux.', explain: '3, 6, 9, 12 (+3) et 20, 17, 14 (−3). Le suivant est donc 12.' })
]},
{ name: 'Symboles', rule: 'Des formes cachent des nombres', color: '#FF8C42', levels: [
  eqs({ '▲': 5 }, ['▲+▲'], '▲', { q: 'Chaque forme cache un nombre. Combien vaut ▲ ?', hint: 'Deux ▲ font 10.', explain: '▲ + ▲ = 10, donc ▲ = 5.' }),
  eqs({ '●': 4 }, ['●+●+●'], '●+2', { hint: 'Trois ● font 12. Combien fait un seul ● ?', explain: '● = 12 ÷ 3 = 4. Donc ● + 2 = 6.' }),
  eqs({ '▲': 4, '●': 3 }, ['▲+▲', '▲+●'], '●', { hint: 'Trouve d\'abord ▲ avec la première ligne.', explain: '▲ = 4, donc ● = 7 − 4 = 3.' }),
  eqs({ '■': 7, '●': 3 }, ['■+■', '■−●'], '●+●', { hint: 'Commence par ■.', explain: '■ = 7, puis ● = 7 − 4 = 3. Donc ● + ● = 6.' }),
  eqs({ '▲': 5, '●': 4 }, ['▲+●', '▲−●'], '▲', { hint: 'Additionne les deux lignes : les ● s\'annulent.', explain: '(▲ + ●) + (▲ − ●) = 9 + 1 = 10, donc ▲ + ▲ = 10 et ▲ = 5.' }),
  eqs({ '★': 5, '▲': 6, '●': 4 }, ['★+★+★', '★+▲', '▲−●'], '●', { hint: 'Trouve ★, puis ▲, puis ●.', explain: '★ = 5, ▲ = 11 − 5 = 6, ● = 6 − 2 = 4.' }),
  eqs({ '■': 7, '▲': 3, '●': 5 }, ['■+■+■', '■+▲', '▲+▲+●'], '●', { explain: '■ = 7, ▲ = 10 − 7 = 3, ● = 11 − 3 − 3 = 5.' }),
  eqs({ '▲': 4, '●': 6, '■': 7 }, ['▲+●', '●+■', '▲+■'], '▲+●+■', { hint: 'Additionne les 3 lignes : chaque forme y est deux fois.', explain: '10 + 13 + 11 = 34, c\'est deux fois ▲ + ● + ■. Donc ▲ + ● + ■ = 17.' }),
  eqs({ '★': 6, '◆': 5, '■': 2 }, ['★+★', '★+◆+◆', '◆+■'], '★+◆−■', { explain: '★ = 6, ◆ = (16 − 6) ÷ 2 = 5, ■ = 7 − 5 = 2. Donc 6 + 5 − 2 = 9.' }),
  eqs({ '▲': 6, '●': 4, '■': 8, '◆': 3 }, ['▲+▲+▲', '▲+●+●', '●+■+■', '■+◆'], '▲+●+■+◆', { boss: true, q: 'BOSS : trouve la somme des 4 formes.', explain: '▲ = 6, ● = (14 − 6) ÷ 2 = 4, ■ = (20 − 4) ÷ 2 = 8, ◆ = 11 − 8 = 3. Total : 6 + 4 + 8 + 3 = 21.' })
]},
{ name: 'Multiplier', rule: '× et ÷, ordre des calculs', color: '#A78BFA', levels: [
  seq(i => 2 * 2 ** i, 4, { hint: 'Ici, on ne fait pas +. On fait ×.', explain: 'On multiplie par 2 à chaque fois : 16 × 2 = 32.' }),
  rows('◯', MUL, [[3, 4], [5, 2], [6, 3]], { hint: '3 et 4 donnent 12.', explain: '◯ veut dire ×. Donc 6 × 3 = 18.' }),
  rows('◯', DIV, [[12, 3], [20, 5], [18, 6]], { hint: 'Le résultat est bien plus petit que le premier nombre.', explain: '◯ veut dire ÷. Donc 18 ÷ 6 = 3.' }),
  pyr([2, 3, 1], { op: '×', explain: '2 × 3 = 6 et 3 × 1 = 3, puis 6 × 3 = 18.' }),
  eqs({ '▲': 6, '●': 4 }, ['▲×▲', '▲×●'], '▲+●×2', { hint: 'Trouve ▲ et ●, puis fais × avant +.', explain: '▲ = 6, ● = 24 ÷ 6 = 4. On fait × avant + : 6 + 4 × 2 = 14.' }),
  eqs({}, [], '2+3×4−6÷2', { explain: 'D\'abord 3 × 4 = 12 et 6 ÷ 2 = 3. Puis 2 + 12 − 3 = 11.' }),
  seq(i => { let f = 1; for (let k = 2; k <= i + 1; k++) f *= k; return f; }, 5, { hint: 'On multiplie par 2, puis par 3, puis par 4…', explain: '×2, ×3, ×4, ×5… donc 120 × 6 = 720.' }),
  circles([[2, 3, 4], [1, 5, 3], [2, 3, 5]], { fn: 'prod', ask: [2, 1], explain: '2 × 3 × 5 = 30.' }),
  seq(walk(2, [x => x * 3, x => x - 3]), 6, { hint: 'Deux opérations se suivent, encore et encore.', explain: '×3 puis −3, encore et encore : 18 − 3 = 15.' }),
  pyr([3, 4, 2], { op: '×', ask: [2, 1], blank: [[1, 0], [1, 1]], boss: true, q: 'BOSS : chaque brique = le produit des deux du dessous.', hint: 'Si la brique cachée vaut x, en haut on a (3 × x) × (x × 2) = 96.', explain: 'Avec 4 : 3 × 4 = 12 et 4 × 2 = 8, puis 12 × 8 = 96.' })
]},
{ name: 'Grilles', rule: 'Lignes et colonnes', color: '#4EA8FF', levels: [
  grid([[3, 5], [4, 6]], { ask: [1, 1], sums: true, hint: 'Regarde la ligne du bas : 4 + ? = 10.', explain: '4 + 6 = 10. Et dans la colonne : 5 + 6 = 11.' }),
  grid([[2, 7, 1], [5, 3, 4], [6, 2, 8]], { ask: [2, 2], sums: true, explain: 'Ligne du bas : 16 − 6 − 2 = 8.' }),
  grid([[4, 8, 2], [3, 5, 9], [1, 6, 7]], { ask: [0, 1], blank: [[1, 2]], sums: true, explain: 'Ligne du haut : 14 − 4 − 2 = 8.' }),
  grid([[2, 7, 6], [9, 5, 1], [4, 3, 8]], { ask: [0, 0], blank: [[2, 2]], q: 'Chaque ligne, colonne et diagonale fait 15.', hint: 'Regarde la ligne du haut.', explain: '15 − 7 − 6 = 2.' }),
  grid([[8, 1, 6], [3, 5, 7], [4, 9, 2]], { ask: [1, 0], q: 'Toutes les lignes et colonnes ont le même total.', hint: 'Additionne une ligne complète pour trouver ce total.', explain: 'Le total est 8 + 1 + 6 = 15. Donc 15 − 5 − 7 = 3.' }),
  grid([[5, 2, 6], [1, 8, 4], [7, 3, 9]], { ask: [0, 1], blank: [[0, 2]], sums: true, hint: 'La ligne du haut a 2 cases vides. Regarde plutôt la colonne.', explain: 'Colonne du milieu : 13 − 8 − 3 = 2.' }),
  grid([[6, 2, 5, 1], [3, 7, 2, 8], [4, 1, 9, 3], [2, 5, 3, 7]], { ask: [1, 1], blank: [[1, 2], [2, 1]], sums: true, hint: 'Trouve d\'abord la case vide de la 3e colonne.', explain: '3e colonne : 19 − 5 − 9 − 3 = 2. Puis 2e ligne : 20 − 3 − 2 − 8 = 7.' }),
  grid([[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]], { ask: [3, 3], box: true, only: [[0, 0], [0, 3], [1, 1], [1, 2], [2, 0], [2, 3], [3, 1], [3, 2]], q: 'Mini-sudoku : 1, 2, 3 et 4 une seule fois par ligne, par colonne et par carré.', hint: 'Dans la ligne du bas, il y a déjà 3 et 2. Dans la colonne de droite, 4 et 3.', explain: 'Ligne du bas : il manque 1 et 4. La colonne de droite a déjà un 4, donc c\'est 1.' }),
  grid([[16, 3, 2, 13], [5, 10, 11, 8], [9, 6, 7, 12], [4, 15, 14, 1]], { ask: [2, 1], blank: [[1, 3], [3, 0]], q: 'Toutes les lignes et colonnes ont le même total.', hint: 'Calcule le total avec la ligne du haut.', explain: 'Le total est 16 + 3 + 2 + 13 = 34. Donc 34 − 9 − 7 − 12 = 6.' }),
  grid([[7, 4, 9], [2, 8, 3], [6, 1, 5]], { ask: [1, 1], blank: [[0, 1], [1, 0], [2, 2]], sums: true, boss: true, q: 'BOSS : plusieurs cases sont vides.', hint: 'Commence par la ligne du haut.', explain: 'Ligne du haut : 20 − 7 − 9 = 4. Colonne du milieu : 13 − 4 − 1 = 8.' })
]},
{ name: 'Chrono', rule: 'Attention au temps !', color: '#FF5A8A', levels: [
  seq(i => 3 + 3 * i, 4, { time: 20, explain: 'On ajoute 3 : 12 + 3 = 15.' }),
  rows('◯', ADD, [[6, 7], [8, 5], [9, 8]], { time: 20, explain: '◯ = +. Donc 9 + 8 = 17.' }),
  eqs({ '▲': 7 }, ['▲+▲'], '▲', { time: 15, explain: '▲ + ▲ = 14, donc ▲ = 7.' }),
  pyr([5, 2, 4], { time: 20, explain: '5 + 2 = 7, 2 + 4 = 6, puis 7 + 6 = 13.' }),
  seq(i => 3 * 3 ** i, 3, { time: 15, explain: 'On multiplie par 3 : 27 × 3 = 81.' }),
  circles([[3, 5, 2], [6, 1, 4], [2, 8, 5]], { ask: [2, 'c'], time: 20, explain: '2 + 8 + 5 = 15.' }),
  grid([[9, 4], [7, 6]], { ask: [1, 0], sums: true, time: 15, explain: 'Ligne du bas : 13 − 6 = 7.' }),
  eqs({}, [], '5+5×5', { time: 15, q: 'Calcule vite ! Attention à l\'ordre.', explain: 'D\'abord 5 × 5 = 25, puis 5 + 25 = 30.' }),
  seq(i => (i + 1) ** 2, 5, { time: 15, hint: '1 × 1, 2 × 2, 3 × 3…', explain: 'Ce sont les carrés : 6 × 6 = 36.' }),
  eqs({ '★': 8, '●': 4, '■': 5 }, ['★+★+★', '★+●', '●+■+■'], '★−●+■', { time: 40, boss: true, q: 'BOSS : trouve le résultat avant la fin du temps.', explain: '★ = 8, ● = 12 − 8 = 4, ■ = (14 − 4) ÷ 2 = 5. Donc 8 − 4 + 5 = 9.' })
]},
{ name: 'Signes cachés', rule: 'Trouve + − × ÷', color: '#7BD389', levels: [
  signs([8, 3], ['+'], { explain: '8 + 3 = 11.' }),
  signs([9, 4], ['−'], { explain: '9 − 4 = 5.' }),
  signs([6, 7], ['×'], { explain: '6 × 7 = 42.' }),
  signs([36, 4], ['÷'], { explain: '36 ÷ 4 = 9.' }),
  signs([5, 3, 2], ['+', '−'], { explain: '5 + 3 − 2 = 6.' }),
  signs([4, 5, 2], ['×', '+'], { explain: '4 × 5 + 2 = 20 + 2 = 22.' }),
  signs([12, 3, 2], ['÷', '×'], { explain: '12 ÷ 3 × 2 = 4 × 2 = 8.' }),
  signs([2, 3, 4], ['+', '×'], { explain: 'On fait × d\'abord : 2 + 3 × 4 = 2 + 12 = 14.' }),
  signs([8, 4, 2], ['÷', '÷'], { explain: '8 ÷ 4 ÷ 2 = 2 ÷ 2 = 1.' }),
  signs([8, 2, 3, 5], ['÷', '×', '+'], { boss: true, q: 'BOSS : trouve les 3 signes, dans l\'ordre.', explain: '8 ÷ 2 × 3 + 5 = 4 × 3 + 5 = 12 + 5 = 17.' })
]},
{ name: 'Formes', rule: 'Compter, aires, angles', color: '#F78C6B', levels: [
  shape('rectArea', { w: 6, h: 4 }, { explain: '6 × 4 = 24.' }),
  shape('rectPerim', { w: 7, h: 3 }, { explain: '7 + 3 + 7 + 3 = 20.' }),
  shape('angle', { a: 60, b: 70 }, { explain: '180 − 60 − 70 = 50.' }),
  shape('triCount', { parts: 3, h: 0 }, { explain: '3 petits + 2 moyens + 1 grand = 6.' }),
  shape('squares', { n: 3 }, { explain: '9 petits + 4 moyens + 1 grand = 14.' }),
  shape('lArea', { W: 6, H: 5, cw: 3, ch: 2 }, { explain: 'Grand rectangle 6 × 5 = 30, moins le coin 3 × 2 = 6. Donc 30 − 6 = 24.' }),
  shape('polySum', { n: 5 }, { explain: 'On peut la couper en 3 triangles : 3 × 180 = 540.' }),
  shape('triCount', { parts: 3, h: 1 }, { hint: 'Le trait du milieu fait un 2e étage : compte les triangles de chaque étage.', explain: '6 triangles en haut + 6 triangles qui vont jusqu\'en bas = 12.' }),
  shape('strip', { n: 4 }, { explain: '4 de 1 case + 3 de 2 cases + 2 de 3 cases + 1 de 4 cases = 10.' }),
  shape('squares', { n: 4 }, { boss: true, q: 'BOSS : combien de carrés en tout ?', explain: '16 + 9 + 4 + 1 = 30.' })
]},
{ name: 'Pièges', rule: 'Des règles bizarres', color: '#E056FD', levels: [
  rows('★', (a, b) => a * b + 1, [[2, 3], [4, 2], [5, 3]], { hint: '2 × 3 = 6… et pas 7. Il manque quelque chose.', explain: 'a ★ b = a × b + 1. Donc 5 × 3 + 1 = 16.' }),
  rows('★', (a, b) => +`${a + b}${a - b}`, [[5, 3], [7, 2], [6, 4]], { hint: 'Coupe le résultat en deux morceaux : 8 et 2.', explain: 'On colle a + b et a − b : 10 et 2, donc 102.' }),
  rows('★', (a, b) => a * a + b, [[3, 1], [2, 5], [4, 3]], { hint: 'Le premier nombre est multiplié par lui-même.', explain: 'a ★ b = a × a + b. Donc 4 × 4 + 3 = 19.' }),
  rows('★', (a, b) => +String(a * b).split('').reverse().join(''), [[3, 4], [5, 5], [6, 3]], { hint: '3 × 4 = 12… lu à l\'envers ?', explain: 'On multiplie puis on lit à l\'envers : 6 × 3 = 18, donc 81.' }),
  rows('★', (a, b) => (a + b) * a, [[2, 3], [3, 1], [4, 2]], { hint: '2 + 3 = 5, et 10 = 5 × 2.', explain: 'a ★ b = (a + b) × a. Donc (4 + 2) × 4 = 24.' }),
  seq(lookSay, 5, { col: true, hint: 'Lis le nombre d\'avant à voix haute : « un 1 » → 11.', explain: '111221 se lit « trois 1, deux 2, un 1 » → 312211.' }),
  rows('+', (a, b) => (a + b) % 12 || 12, [[9, 5], [10, 4], [7, 8]], { hint: 'Pense à une horloge.', explain: 'C\'est une horloge : 7 h + 8 h = 15 h, soit 3 h.' }),
  rows('★', (a, b) => digits(a) + digits(b), [[12, 34], [25, 11], [46, 23]], { hint: 'Regarde chaque chiffre un par un.', explain: 'On additionne tous les chiffres : 4 + 6 + 2 + 3 = 15.' }),
  seq(i => PRIMES[i], 6, { hint: 'Ces nombres ne se divisent que par 1 et par eux-mêmes.', explain: 'Ce sont les nombres premiers. Après 13 vient 17.' }),
  rows('+', (a, b) => a * b + a, [[1, 4], [2, 5], [3, 6], [8, 11]], { boss: true, q: 'BOSS : la célèbre énigme. Que vaut 8 + 11 ?', hint: 'Regarde 2 + 5 = 12 : c\'est 2 × 5 + 2.', explain: 'a + b = a × b + a. Donc 8 × 11 + 8 = 96.' })
]},
{ name: 'Brouillard', rule: 'Une partie est cachée', color: '#8FA3BF', levels: [
  seq(i => 4 + 4 * i, 5, { fog: [1, 3], hint: 'Le brouillard ☁ cache des nombres. Regarde ceux qu\'on voit.', explain: 'On ajoute 4 : 4, 8, 12, 16, 20, donc 24.' }),
  pyr([3, 4, 5], { fog: [[2, 1], [1, 1]], explain: '7 − 3 = 4, puis 4 + 5 = 9, puis 7 + 9 = 16.' }),
  grid([[4, 6, 2], [5, 1, 7], [3, 8, 9]], { ask: [2, 1], fog: [[0, 1], [1, 2]], sums: true, explain: 'Ligne du haut : 12 − 4 − 2 = 6. Colonne du milieu : 15 − 6 − 1 = 8.' }),
  circles([[1, 6, 3], [2, 4, 4], [2, 5, 8]], { ask: [2, 2], fog: [[1, 0], [1, 'c']], explain: '15 − 2 − 5 = 8.' }),
  seq(i => 1 + 3 * i, 6, { fog: [0, 1, 3, 5], hint: 'Entre 7 et 13, il y a 2 sauts.', explain: 'De 7 à 13 en 2 sauts : +3 à chaque fois. Donc 16 + 3 = 19.' }),
  pyr([1, 2, 3, 4], { fog: [[3, 1], [3, 2], [2, 2], [1, 0], [1, 1]], hint: 'Commence en bas à gauche : 1 + ☁ = 3.', explain: 'En bas : 1, 2, 3, 4. Puis 3, 5, 7. Puis 8, 12. Et 8 + 12 = 20.' }),
  grid([[4, 9, 2], [3, 5, 7], [8, 1, 6]], { ask: [2, 2], fog: [[0, 1], [1, 0]], q: 'Chaque ligne et chaque colonne fait 15.', explain: 'Ligne du bas : 15 − 8 − 1 = 6.' }),
  seq(i => i % 2 === 0 ? 2 ** (i / 2) : 10 * (i + 1) / 2, 8, { fog: [3, 7], hint: 'Deux suites mélangées. Lis un nombre sur deux.', explain: '1, 2, 4, 8 (×2) et 10, 20, 30, 40 (+10). Le suivant est 16.' }),
  rows('◯', MUL, [[6, 3], [4, 5], [7, 3]], { fog: [[0, 1]], explain: '◯ = × (4 × 5 = 20). Donc 7 × 3 = 21.' }),
  grid([[8, 3, 4], [1, 5, 9], [6, 7, 2]], { ask: [1, 1], fog: [[0, 1], [1, 0], [1, 2], [2, 1]], sums: true, fogRows: [1], fogCols: [0, 2], boss: true, q: 'BOSS : même les totaux sont dans le brouillard.', hint: 'Trouve d\'abord le ☁ de la ligne du haut et celui de la ligne du bas.', explain: 'Haut : 15 − 8 − 4 = 3. Bas : 15 − 6 − 2 = 7. Milieu : 15 − 3 − 7 = 5.' })
]},
{ name: 'Maître', rule: 'Tout est mélangé', color: '#FFC857', levels: [
  seq(walk(2, [x => 2 * x + 1]), 5, { hint: 'Deux opérations à chaque fois.', explain: 'On fait × 2 puis + 1 : 47 × 2 + 1 = 95.' }),
  eqs({ '●': 7, '▲': 3, '■': 4 }, ['●×●', '●−▲', '▲×■'], '●+▲×■', { explain: '● = 7, ▲ = 7 − 4 = 3, ■ = 12 ÷ 3 = 4. Puis 7 + 3 × 4 = 7 + 12 = 19.' }),
  signs([12, 4, 3, 2], ['−', '×', '÷'], { explain: '12 − 4 × 3 ÷ 2 = 12 − 6 = 6.' }),
  pyr([2, 5, 4, 1], { ask: [3, 1], fog: [[2, 0], [2, 1], [2, 2], [1, 0], [1, 1]], hint: 'Les nombres du bas comptent 1, 3, 3 et 1 fois en haut.', explain: '2 + 3 × 5 + 3 × 4 + 1 = 30. Donc la brique vaut 5.' }),
  rows('★', (a, b) => a * a - b * b, [[5, 3], [4, 1], [6, 2]], { hint: 'Chaque nombre est multiplié par lui-même.', explain: 'a ★ b = a × a − b × b. Donc 36 − 4 = 32.' }),
  shape('triCount', { parts: 4, h: 1 }, { explain: '10 triangles par étage, et 2 étages : 20.' }),
  grid([[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]], { ask: [2, 2], box: true, only: [[0, 1], [3, 1], [1, 3], [0, 3], [0, 2], [3, 0]], q: 'Mini-sudoku : 1, 2, 3 et 4 une seule fois par ligne, par colonne et par carré.', hint: 'Remplis d\'abord la ligne du haut.', explain: 'La case vaut 4 : c\'est le seul chiffre possible avec sa ligne, sa colonne et son carré.' }),
  seq(i => { let s = 1; for (let k = 1; k <= i; k++) s += k * k; return s; }, 5, { hint: 'Les écarts : 1, 4, 9, 16…', explain: 'Les écarts sont 1, 4, 9, 16, puis 25 : 31 + 25 = 56.' }),
  seq(i => 3 * 2 ** i, 6, { fog: [1, 4], time: 25, explain: 'On multiplie par 2 : 96 × 2 = 192.' }),
  eqs({ '▲': 7, '●': 4, '■': 5, '★': 9 }, ['▲+▲+▲', '▲×●', '●×●−■', '■×★'], '★×▲−●×■', { boss: true, q: 'BOSS FINAL : trouve chaque forme, puis le résultat.', explain: '▲ = 7, ● = 4, ■ = 16 − 11 = 5, ★ = 45 ÷ 5 = 9. Donc 9 × 7 − 4 × 5 = 63 − 20 = 43.' })
]}
];

/* =====================================================================
   ÉNIGMES CRÉÉES PAR LE CODE (défi du jour + mode infini)
   ===================================================================== */
function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function generate(r, d) { // d = difficulté de 0 à 10
  const R = (a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = a => a[Math.floor(r() * a.length)];
  const types = ['arith', 'rows', 'pyr', 'circ', 'eqs'];
  if (d >= 2) types.push('geo', 'grid');
  if (d >= 3) types.push('signs');
  if (d >= 4) types.push('inter');
  const t = pick(types);
  if (t === 'arith') {
    const step = R(2, 3 + d) * (d > 2 && r() < .35 ? -1 : 1);
    const a = step < 0 ? R(40, 60 + 10 * d) : R(1, 10 + 5 * d);
    return seq(i => a + step * i, 4 + (d > 5 ? 1 : 0), { explain: c => `On ${step > 0 ? 'ajoute' : 'enlève'} ${Math.abs(step)} à chaque fois : ${c.items[c.items.length - 1]} ${step > 0 ? '+' : '−'} ${Math.abs(step)} = ${c.ans}.` });
  }
  if (t === 'geo') {
    const a = R(1, 4), q = R(2, d > 6 ? 4 : 3);
    return seq(i => a * q ** i, 4, { explain: c => `On multiplie par ${q} : ${c.items[3]} × ${q} = ${c.ans}.` });
  }
  if (t === 'inter') {
    const a = R(1, 9), s = R(2, 5), b = R(20, 40), u = R(2, 5);
    return seq(i => i % 2 === 0 ? a + s * (i / 2) : b - u * ((i - 1) / 2), 6, { hint: 'Deux suites mélangées : lis un nombre sur deux.', explain: c => `Un nombre sur deux : ${a}, ${a + s}, ${a + 2 * s}… (+${s}). Le suivant est ${c.ans}.` });
  }
  if (t === 'rows') {
    const ops = d < 2 ? ['+', '−'] : ['+', '−', '×'];
    const op = pick(ops); const max = 5 + 2 * d;
    const pairs = [0, 1, 2].map(() => { let a = R(2, max), b = R(1, op === '×' ? 9 : max); if (op === '−' && b >= a) [a, b] = [b + 1, a]; return [a, b]; });
    return rows('◯', OPS[op], pairs, { explain: c => `◯ veut dire ${op}. Donc ${pairs[2][0]} ${op} ${pairs[2][1]} = ${c.ans}.` });
  }
  if (t === 'pyr') {
    const n = d >= 6 ? 4 : 3; const base = Array.from({ length: n }, () => R(1, 4 + d));
    const askBase = d >= 3 && r() < .5;
    const o = askBase ? { ask: [n - 1, R(0, n - 1)] } : {};
    return pyr(base, Object.assign(o, { explain: c => `Chaque brique = la somme des deux du dessous. La réponse est ${c.ans}.` }));
  }
  if (t === 'circ') {
    const list = [0, 1, 2].map(() => [R(1, 9), R(1, 9), R(1, 9)]);
    const pos = d >= 2 && r() < .6 ? R(0, 2) : 'c';
    return circles(list, { ask: [2, pos], explain: c => `Centre = somme des 3 autour : ${c.full[2].out.join(' + ')} = ${c.full[2].c}. La réponse est ${c.ans}.` });
  }
  if (t === 'eqs') {
    const A = R(2, 6 + d), B = R(1, 9);
    const k = R(2, 3);
    const lines = [Array(k).fill('▲').join('+'), '▲+●'];
    const ask = d >= 4 ? '▲×●' : (d >= 2 ? '●+●' : '●');
    return eqs({ '▲': A, '●': B }, lines, ask, { explain: c => `▲ = ${A}, ● = ${A + B} − ${A} = ${B}. La réponse est ${c.ans}.` });
  }
  if (t === 'grid') {
    const vals = [0, 1, 2].map(() => [R(1, 9), R(1, 9), R(1, 9)]);
    const ar = R(0, 2), ac = R(0, 2);
    const o = { ask: [ar, ac], sums: true };
    if (d >= 5) o.blank = [[(ar + 1) % 3, (ac + 1) % 3]];
    return grid(vals, Object.assign(o, { explain: c => `Ligne ${ar + 1} : ${c.rs[ar]} moins les autres nombres = ${c.ans}.` }));
  }
  // signes : on cherche une énigme avec une seule bonne réponse
  for (let tries = 0; tries < 60; tries++) {
    const k = d >= 7 ? 3 : 2;
    const nums = Array.from({ length: k + 1 }, () => R(2, 9));
    const ops = Array.from({ length: k }, () => pick(['+', '−', '×', '÷']));
    const t2 = []; nums.forEach((n, i) => { t2.push(n); if (i < k) t2.push(ops[i]); });
    const res = evalTokens(t2);
    if (!Number.isInteger(res) || res < 0) continue;
    if (signSolutions(nums, res).length !== 1) continue;
    return signs(nums, ops, { explain: c => `${c.expr} = ${c.res}.` });
  }
  return seq(i => 5 + 5 * i, 4, { explain: c => `On ajoute 5 : ${c.ans}.` });
}
function signSolutions(nums, res) {
  let combos = [[]];
  for (let i = 0; i < nums.length - 1; i++) combos = combos.flatMap(c => Object.keys(OPS).map(o => [...c, o]));
  return combos.filter(ops => { const t = []; nums.forEach((n, i) => { t.push(n); if (i < ops.length) t.push(ops[i]); }); return Math.abs(evalTokens(t) - res) < 1e-9; });
}

const api = { WORLDS, OPS, FOG, SYMBOLS, calc, evalTokens, generate, rng, signSolutions };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.NUMERIA = api;
})(this);
