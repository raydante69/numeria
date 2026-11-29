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
  const agg = o.fn === 'prod' ? prod : sum;
  const rs = vals.map(agg);
  const cs = vals[0].map((_, j) => agg(vals.map(r => r[j])));
  const [ar, ac] = o.ask;
  const ans = vals[ar][ac];
  const shown = vals.map(r => r.slice()); shown[ar][ac] = '?';
  (o.blank || []).forEach(([r, c]) => { shown[r][c] = ''; });
  (o.fog || []).forEach(([r, c]) => { shown[r][c] = FOG; });
  if (o.only) { // mini-sudoku : on ne montre que certaines cases
    shown.forEach((r, i) => r.forEach((v, j) => { if (v !== '?' && !o.only.some(([a, b]) => a === i && b === j)) shown[i][j] = ''; }));
  }
  const viz = { type: 'grid', cells: shown, box: !!o.box, magic: !!o.magic, fn: o.fn === 'prod' ? 'prod' : 'sum' };
  if (o.sums) {
    viz.rs = rs.map((v, i) => (o.fogRows || []).includes(i) ? FOG : v);
    viz.cs = cs.map((v, j) => (o.fogCols || []).includes(j) ? FOG : v);
  }
  return lvl(viz, ans, o, { vals, rs, cs, ans },
    o.sums ? 'Trouve le nombre qui manque.' : o.magic ? 'Toutes les lignes et toutes les colonnes ont le même total.' : 'Trouve le nombre qui manque.',
    o.sums ? (o.fn === 'prod' ? 'Les nombres au bout ne sont pas des sommes…' : 'Cherche une ligne ou une colonne où il ne manque qu\'un seul nombre.') : 'Regarde une ligne complète.');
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
  strip: p => p.n * (p.n + 1) / 2,
  rectGrid: p => p.m * (p.m + 1) / 2 * p.n * (p.n + 1) / 2
};
const SHAPE_Q = {
  rectArea: 'Quelle est l\'aire du rectangle ?',
  rectPerim: 'Quel est le tour (périmètre) du rectangle ?',
  angle: 'Combien mesure l\'angle « ? » (en degrés) ?',
  triCount: 'Combien de triangles en tout ? (petits ET grands)',
  squares: 'Combien de carrés en tout ? (petits ET grands)',
  lArea: 'Quelle est l\'aire de cette forme ?',
  polySum: 'Quelle est la somme des angles de cette forme (en degrés) ?',
  strip: 'Combien de rectangles en tout ? (petits ET grands)',
  rectGrid: 'Combien de rectangles en tout ? (les carrés comptent aussi)'
};
const SHAPE_HINT = {
  rectArea: 'Aire = longueur × largeur.',
  rectPerim: 'Le tour = les 4 côtés additionnés.',
  angle: 'Dans un triangle, les 3 angles font toujours 180°.',
  triCount: 'Compte les triangles faits de 1 morceau, puis de 2, puis de 3…',
  squares: 'Compte les carrés de 1×1, puis de 2×2, puis de 3×3…',
  lArea: 'Imagine le grand rectangle complet, puis enlève le morceau qui manque.',
  polySum: 'Coupe la forme en triangles depuis un coin. Chaque triangle = 180°.',
  strip: 'Compte les rectangles de 1 case, puis de 2 cases, puis de 3…',
  rectGrid: 'Choisis 2 traits verticaux et 2 traits horizontaux : ça fait un rectangle.'
};
// Boss : 3 énigmes d'affilée
function boss(q, stages) {
  return { boss: true, q, stages, answer: stages[stages.length - 1].answer, hint: stages[0].hint, explain: stages[stages.length - 1].explain, viz: stages[0].viz, time: 0 };
}
function shape(kind, p, o = {}) {
  const ans = SHAPE[kind](p);
  return lvl({ type: 'shape', kind, p }, ans, o, { p, ans }, SHAPE_Q[kind], SHAPE_HINT[kind]);
}

/* =====================================================================
   LES MONDES — chaque monde ajoute une règle. Le niveau 10 = boss en 3 étapes.
   ===================================================================== */
const WORLDS = [
{ name: 'Les bases', rule: 'Suites, plus et moins', color: '#1E9E8F', levels: [
  seq(i => 3 + 4 * i, 4, { hint: 'Regarde de combien on avance à chaque fois.', explain: 'On ajoute 4 à chaque fois : 15 + 4 = 19.' }),
  seq(i => 50 - 6 * i, 4, { hint: 'Cette fois, les nombres descendent.', explain: 'On enlève 6 à chaque fois : 32 − 6 = 26.' }),
  rows('◯', ADD, [[14, 9], [27, 15], [36, 28]], { hint: '14 et 9 donnent 23. Quel calcul simple fait ça ?', explain: '◯ veut dire +. Donc 36 + 28 = 64.' }),
  pyr([6, 9, 4], { hint: '6 + 9 = 15. Chaque brique = la somme des deux du dessous.', explain: '6 + 9 = 15 et 9 + 4 = 13. Puis 15 + 13 = 28.' }),
  seq(i => 2 + i * (i + 1) / 2, 5, { hint: 'Regarde les écarts : +1, +2, +3…', explain: 'L\'écart grandit de 1 à chaque fois : 12 + 5 = 17.' }),
  pyr([7, 6, 4], { ask: [2, 1], blank: [[1, 0], [1, 1]], hint: 'La brique du milieu compte deux fois dans la brique du haut.', explain: 'En haut : 7 + 2 × 6 + 4 = 23. Donc la brique vaut 6.' }),
  seq(walk(10, [x => x + 7, x => x - 3]), 5, { hint: 'Deux mouvements se suivent, encore et encore.', explain: '+7 puis −3, encore et encore : 18 + 7 = 25.' }),
  circles([[8, 3, 5], [7, 7, 2], [9, 4, 3]], { ask: [2, 2], explain: 'Le centre = la somme des 3 autour : 16 − 9 − 4 = 3.' }),
  seq(i => { let a = 2, b = 3; for (let k = 0; k < i; k++) [a, b] = [b, a + b]; return a; }, 6, { hint: 'Regarde les deux nombres juste avant.', explain: 'Chaque nombre = la somme des deux d\'avant : 13 + 21 = 34.' }),
  boss('Boss : trois énigmes d\'affilée !', [
    seq(i => i % 2 === 0 ? 5 + 3 * (i / 2) : 30 - 4 * ((i - 1) / 2), 6, { hint: 'Deux suites sont mélangées. Lis un nombre sur deux.', explain: '5, 8, 11, 14 (+3) et 30, 26, 22 (−4). Le suivant est 14.' }),
    pyr([3, 1, 4, 2], { hint: 'Remonte étage par étage.', explain: '4, 5, 6 puis 9, 11, puis 9 + 11 = 20.' }),
    seq(i => 2 + 2 ** i, 5, { hint: 'Regarde les écarts : ils doublent.', explain: 'Les écarts sont 1, 2, 4, 8, puis 16 : 18 + 16 = 34.' })
  ])
]},
{ name: 'Symboles', rule: 'Des formes cachent des nombres', color: '#F27C2B', levels: [
  eqs({ '▲': 9 }, ['▲+▲+▲'], '▲+5', { hint: 'Trois ▲ font 27. Combien fait un seul ▲ ?', explain: '▲ = 27 ÷ 3 = 9. Donc ▲ + 5 = 14.' }),
  eqs({ '▲': 8, '●': 5 }, ['▲+●', '▲−●'], '●', { hint: 'Additionne les deux lignes : les ● disparaissent.', explain: '▲ + ▲ = 13 + 3 = 16, donc ▲ = 8 et ● = 13 − 8 = 5.' }),
  eqs({ '■': 7, '●': 6 }, ['■+■+●', '■+●'], '■', { hint: 'Compare les deux lignes : il y a un ■ de différence.', explain: 'La 1re ligne a un ■ de plus : ■ = 20 − 13 = 7.' }),
  eqs({ '▲': 7, '●': 8, '■': 9 }, ['▲+●+■', '▲+●', '●+■'], '▲', { hint: 'Compare la 1re et la 2e ligne.', explain: '■ = 24 − 15 = 9, ● = 17 − 9 = 8, ▲ = 15 − 8 = 7.' }),
  eqs({ '★': 7, '◆': 4 }, ['★+★−◆', '◆+◆'], '★+◆', { explain: '◆ = 4, puis ★ + ★ = 10 + 4 = 14, donc ★ = 7. Et 7 + 4 = 11.' }),
  eqs({ '▲': 7, '●': 5 }, ['▲+▲+●', '●+●+▲'], '▲−●', { hint: 'Additionne les deux lignes : 3 ▲ et 3 ●.', explain: '3 ▲ + 3 ● = 36, donc ▲ + ● = 12. ▲ = 19 − 12 = 7, ● = 5. Donc 7 − 5 = 2.' }),
  eqs({ '■': 7, '●': 4, '▲': 5 }, ['■+●', '●+▲', '▲+■'], '■', { hint: 'Additionne les 3 lignes : chaque forme y est deux fois.', explain: '11 + 9 + 12 = 32, donc ■ + ● + ▲ = 16. ■ = 16 − 9 = 7.' }),
  eqs({ '★': 4, '▲': 6, '●': 7, '■': 8 }, ['★+▲', '▲+●', '●+■', '■+★'], '★+▲+●+■', { hint: 'Pas besoin de trouver chaque forme…', explain: 'Ligne 1 + ligne 3 = ★ + ▲ + ● + ■ = 10 + 15 = 25.' }),
  eqs({ '▲': 7, '●': 5 }, ['▲+▲+▲+●', '▲+●+●+●'], '▲+▲−●', { hint: 'Multiplie la 1re ligne par 3, puis compare.', explain: '▲ = 7 et ● = 5 (21 + 5 = 26 et 7 + 15 = 22). Donc 7 + 7 − 5 = 9.' }),
  boss('Boss : trois énigmes d\'affilée !', [
    eqs({ '◆': 7, '■': 5, '★': 2 }, ['◆+◆+◆', '◆+■', '■+■−★'], '◆+■+★', { explain: '◆ = 7, ■ = 12 − 7 = 5, ★ = 10 − 8 = 2. Total : 7 + 5 + 2 = 14.' }),
    eqs({ '▲': 7, '●': 9, '■': 11 }, ['▲+●', '●+■', '■+▲'], '●', { hint: 'Additionne les 3 lignes.', explain: '16 + 20 + 18 = 54, donc ▲ + ● + ■ = 27. ● = 27 − 18 = 9.' }),
    eqs({ '★': 9, '▲': 5 }, ['★+★+▲', '▲+▲+★'], '★+★−▲', { explain: '3 ★ + 3 ▲ = 42, donc ★ + ▲ = 14, ★ = 23 − 14 = 9 et ▲ = 5. Donc 18 − 5 = 13.' })
  ])
]},
{ name: 'Multiplier', rule: 'Fois, divisé et ordre des calculs', color: '#7B5CE0', levels: [
  seq(i => 2 * 3 ** i, 4, { hint: 'Ici, on ne fait pas +.', explain: 'On multiplie par 3 : 54 × 3 = 162.' }),
  rows('◯', MUL, [[7, 6], [8, 9], [12, 4]], { hint: '7 et 6 donnent 42.', explain: '◯ veut dire ×. Donc 12 × 4 = 48.' }),
  eqs({}, [], '18−3×4+6÷2', { explain: 'D\'abord 3 × 4 = 12 et 6 ÷ 2 = 3. Puis 18 − 12 + 3 = 9.' }),
  pyr([2, 3, 4], { op: '×', hint: 'Ici, les briques ne s\'additionnent pas.', explain: '2 × 3 = 6 et 3 × 4 = 12, puis 6 × 12 = 72.' }),
  eqs({ '▲': 7, '●': 8 }, ['▲×▲', '▲×●'], '●+▲×2', { hint: 'Trouve ▲ et ●, puis fais × avant +.', explain: '▲ = 7, ● = 56 ÷ 7 = 8. Puis 8 + 7 × 2 = 22.' }),
  rows('◯', (a, b) => a * (b + 1), [[3, 4], [5, 2], [6, 3]], { hint: '3 × 4 = 12, mais on trouve 15. Il manque un 3…', explain: 'a ◯ b = a × b + a. Donc 6 × 3 + 6 = 24.' }),
  seq(i => { let f = 1; for (let k = 2; k <= i + 1; k++) f *= k; return f; }, 5, { hint: 'On multiplie par 2, puis par 3, puis par 4…', explain: '×2, ×3, ×4, ×5… donc 120 × 6 = 720.' }),
  circles([[2, 5, 3], [4, 1, 6], [3, 3, 4]], { fn: 'prod', ask: [2, 1], explain: 'Le centre = les 3 nombres multipliés : 36 ÷ (3 × 4) = 3.' }),
  seq(walk(3, [x => x * 4, x => x / 2]), 6, { hint: 'Deux opérations se suivent.', explain: '×4 puis ÷2, encore et encore : 48 ÷ 2 = 24.' }),
  boss('Boss : trois énigmes d\'affilée !', [
    eqs({}, [], '7+8×9−6÷3', { explain: '8 × 9 = 72 et 6 ÷ 3 = 2. Puis 7 + 72 − 2 = 77.' }),
    pyr([2, 3, 5], { op: '×', ask: [2, 1], blank: [[1, 0], [1, 1]], hint: 'Si la brique vaut x : en haut, (2 × x) × (x × 5) = 90.', explain: 'Avec 3 : 2 × 3 = 6, 3 × 5 = 15, puis 6 × 15 = 90.' }),
    seq(walk(1, [x => x * 3, x => x * 4, x => x * 5, x => x * 6]), 4, { explain: '×3, ×4, ×5, puis ×6 : 60 × 6 = 360.' })
  ])
]},
{ name: 'Grilles', rule: 'Lignes et colonnes', color: '#2D7FE0', levels: [
  grid([[8, 3, 6], [4, 9, 2], [7, 5, 1]], { ask: [1, 1], blank: [[0, 2]], sums: true, explain: 'Ligne du milieu : 15 − 4 − 2 = 9.' }),
  grid([[5, 7, 3], [6, 2, 8], [1, 9, 4]], { ask: [1, 1], blank: [[1, 0], [1, 2]], sums: true, hint: 'La ligne a trop de cases vides. Regarde la colonne.', explain: 'Colonne du milieu : 18 − 7 − 9 = 2.' }),
  grid([[2, 9, 4], [7, 5, 3], [6, 1, 8]], { ask: [2, 1], blank: [[0, 1], [1, 0]], magic: true, hint: 'Cherche une ligne ou une colonne complète pour trouver le total.', explain: 'Colonne de droite : 4 + 3 + 8 = 15. Donc 15 − 6 − 8 = 1.' }),
  grid([[3, 8, 1, 6], [7, 2, 9, 4], [5, 6, 2, 8], [1, 4, 7, 3]], { ask: [1, 1], blank: [[1, 0], [0, 1]], sums: true, explain: 'Ligne du haut : 18 − 3 − 1 − 6 = 8. Puis 2e colonne : 20 − 8 − 6 − 4 = 2.' }),
  grid([[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]], { ask: [2, 3], box: true, only: [[0, 2], [1, 1], [3, 1], [3, 2], [0, 1], [2, 1]], q: 'Mini-sudoku : 1, 2, 3 et 4 une seule fois par ligne, par colonne et par carré.', hint: 'Commence par la ligne du haut : il manque deux chiffres.', explain: 'La case vaut 3 : c\'est le seul chiffre possible avec sa ligne, sa colonne et son carré.' }),
  grid([[2, 3, 1], [4, 1, 2], [1, 5, 3]], { ask: [2, 1], blank: [[0, 1]], sums: true, fn: 'prod', hint: '2, 3 et 1 donnent 6. Ce n\'est pas une addition.', explain: 'Les nombres au bout sont des produits (×). Ligne du bas : 15 ÷ (1 × 3) = 5.' }),
  grid([[16, 3, 2, 13], [5, 10, 11, 8], [9, 6, 7, 12], [4, 15, 14, 1]], { ask: [1, 2], blank: [[1, 0], [2, 1], [0, 2]], magic: true, hint: 'La ligne du bas est complète : elle donne le total.', explain: 'Le total est 4 + 15 + 14 + 1 = 34. 1re colonne : 34 − 16 − 9 − 4 = 5. Puis 34 − 5 − 10 − 8 = 11.' }),
  grid([[9, 2, 7], [4, 8, 6], [3, 5, 1]], { ask: [0, 0], blank: [[0, 1], [1, 1]], sums: true, hint: 'Commence par la ligne du milieu.', explain: 'Milieu : 18 − 4 − 6 = 8. Colonne du milieu : 15 − 8 − 5 = 2. Ligne du haut : 18 − 2 − 7 = 9.' }),
  grid([[2, 1, 4, 3], [4, 3, 2, 1], [1, 4, 3, 2], [3, 2, 1, 4]], { ask: [3, 3], box: true, only: [[2, 2], [0, 0], [0, 1], [1, 3], [3, 1]], q: 'Mini-sudoku : 1, 2, 3 et 4 une seule fois par ligne, par colonne et par carré.', hint: 'Remplis d\'abord le carré en haut à gauche.', explain: 'La case vaut 4 : c\'est le seul chiffre possible avec sa ligne, sa colonne et son carré.' }),
  boss('Boss : trois grilles d\'affilée !', [
    grid([[3, 2, 4], [1, 5, 2], [6, 1, 3]], { ask: [1, 1], blank: [[0, 1], [1, 0]], sums: true, fn: 'prod', explain: 'Produits ! 1re colonne : 18 ÷ (3 × 6) = 1. Puis ligne du milieu : 10 ÷ (1 × 2) = 5.' }),
    grid([[4, 9, 2], [3, 5, 7], [8, 1, 6]], { ask: [1, 1], blank: [[0, 1], [1, 0], [2, 2]], magic: true, hint: 'Pas besoin de connaître le total : compare la ligne du haut et la colonne du milieu.', explain: 'Haut : 4 + ? + 2. Milieu : ? + x + 1. Les deux font le même total, donc x + 1 = 6 et x = 5.' }),
    grid([[3, 4, 1, 2], [1, 2, 3, 4], [4, 3, 2, 1], [2, 1, 4, 3]], { ask: [1, 2], box: true, only: [[2, 1], [3, 2], [0, 0], [0, 3], [1, 0]], q: 'Mini-sudoku : 1, 2, 3 et 4 une seule fois par ligne, par colonne et par carré.', explain: 'La case vaut 3 : c\'est le seul chiffre possible.' })
  ])
]},
{ name: 'Chrono', rule: 'Réponds avant la fin du temps', color: '#E0457B', levels: [
  seq(i => 4 + 7 * i, 4, { time: 12, explain: 'On ajoute 7 : 25 + 7 = 32.' }),
  rows('◯', MUL, [[6, 7], [9, 3], [8, 7]], { time: 15, explain: '◯ = ×. Donc 8 × 7 = 56.' }),
  eqs({ '▲': 8, '●': 5 }, ['▲+▲+▲', '▲×●'], '●', { time: 15, explain: '▲ = 24 ÷ 3 = 8, donc ● = 40 ÷ 8 = 5.' }),
  seq(i => (i + 2) ** 2, 4, { time: 12, hint: '2 × 2, 3 × 3, 4 × 4…', explain: 'Ce sont les carrés : 6 × 6 = 36.' }),
  eqs({}, [], '6+4×3−2', { time: 15, explain: '4 × 3 = 12, puis 6 + 12 − 2 = 16.' }),
  pyr([7, 5, 8], { time: 15, explain: '12 et 13, puis 12 + 13 = 25.' }),
  grid([[6, 2, 9], [4, 7, 1], [3, 8, 5]], { ask: [2, 1], sums: true, time: 15, explain: 'Ligne du bas : 16 − 3 − 5 = 8.' }),
  circles([[2, 9, 4], [5, 5, 6], [6, 9, 4]], { ask: [2, 'c'], time: 12, explain: '6 + 9 + 4 = 19.' }),
  seq(walk(3, [x => 2 * x - 1]), 5, { time: 20, explain: 'On fait × 2 puis − 1 : 33 × 2 − 1 = 65.' }),
  boss('Boss : trois énigmes contre la montre !', [
    seq(i => (i + 1) * (i + 2), 5, { time: 20, hint: 'Regarde les écarts : 4, 6, 8…', explain: 'Les écarts sont 4, 6, 8, 10 puis 12 : 30 + 12 = 42.' }),
    eqs({ '■': 8, '●': 5 }, ['■×■', '■−●'], '●×2', { time: 20, explain: '■ = 8 (8 × 8 = 64), ● = 8 − 3 = 5. Donc 5 × 2 = 10.' }),
    eqs({}, [], '12÷4+5×3−9', { time: 20, explain: '12 ÷ 4 = 3 et 5 × 3 = 15. Puis 3 + 15 − 9 = 9.' })
  ])
]},
{ name: 'Signes cachés', rule: 'Trouve plus, moins, fois ou divisé', color: '#2FA572', levels: [
  signs([7, 8], ['×'], { explain: '7 × 8 = 56.' }),
  signs([45, 9], ['÷'], { explain: '45 ÷ 9 = 5.' }),
  signs([6, 4, 3], ['×', '+'], { explain: '6 × 4 + 3 = 24 + 3 = 27.' }),
  signs([9, 3, 2], ['÷', '−'], { explain: '9 ÷ 3 − 2 = 3 − 2 = 1.' }),
  signs([7, 3, 4], ['+', '×'], { explain: 'On fait × d\'abord : 7 + 3 × 4 = 7 + 12 = 19.' }),
  signs([8, 6, 2], ['−', '÷'], { explain: 'On fait ÷ d\'abord : 8 − 6 ÷ 2 = 8 − 3 = 5.' }),
  signs([24, 4, 2], ['÷', '÷'], { explain: '24 ÷ 4 ÷ 2 = 6 ÷ 2 = 3.' }),
  signs([3, 7, 5], ['×', '−'], { explain: '3 × 7 − 5 = 21 − 5 = 16.' }),
  signs([6, 3, 2, 5], ['×', '÷', '+'], { explain: '6 × 3 ÷ 2 + 5 = 9 + 5 = 14.' }),
  boss('Boss : trois énigmes d\'affilée !', [
    signs([9, 6, 3], ['−', '÷'], { explain: '9 − 6 ÷ 3 = 9 − 2 = 7.' }),
    signs([8, 4, 3, 2], ['÷', '−', '+'], { explain: '8 ÷ 4 − 3 + 2 = 2 − 3 + 2 = 1.' }),
    signs([9, 3, 4, 2, 7], ['−', '×', '÷', '+'], { explain: '9 − 3 × 4 ÷ 2 + 7 = 9 − 6 + 7 = 10.' })
  ])
]},
{ name: 'Formes', rule: 'Aires, angles et figures à compter', color: '#E0674A', levels: [
  shape('rectArea', { w: 9, h: 7 }, { explain: '9 × 7 = 63.' }),
  shape('rectPerim', { w: 13, h: 8 }, { explain: '13 + 8 + 13 + 8 = 42.' }),
  shape('angle', { a: 35, b: 85 }, { explain: '180 − 35 − 85 = 60.' }),
  shape('squares', { n: 3 }, { explain: '9 petits + 4 moyens + 1 grand = 14.' }),
  shape('triCount', { parts: 4, h: 0 }, { explain: '4 + 3 + 2 + 1 = 10.' }),
  shape('lArea', { W: 9, H: 7, cw: 4, ch: 3 }, { explain: 'Grand rectangle 9 × 7 = 63, moins le coin 4 × 3 = 12. Donc 63 − 12 = 51.' }),
  shape('polySum', { n: 6 }, { explain: 'On peut la couper en 4 triangles : 4 × 180 = 720.' }),
  shape('rectGrid', { m: 2, n: 3 }, { explain: 'En largeur : 6 façons de choisir 2 traits. En hauteur : 3 façons. 6 × 3 = 18.' }),
  shape('triCount', { parts: 3, h: 2 }, { hint: 'Chaque trait horizontal fait un nouvel étage de triangles.', explain: '6 triangles par étage, et 3 étages : 6 × 3 = 18.' }),
  boss('Boss : trois figures d\'affilée !', [
    shape('squares', { n: 5 }, { explain: '25 + 16 + 9 + 4 + 1 = 55.' }),
    shape('lArea', { W: 12, H: 10, cw: 5, ch: 6 }, { explain: '12 × 10 = 120, moins 5 × 6 = 30. Donc 120 − 30 = 90.' }),
    shape('triCount', { parts: 4, h: 2 }, { explain: '10 triangles par étage, et 3 étages : 10 × 3 = 30.' })
  ])
]},
{ name: 'Pièges', rule: 'Des règles bizarres', color: '#B23FD9', levels: [
  rows('★', (a, b) => a * b - a, [[4, 5], [6, 3], [7, 8]], { hint: '4 × 5 = 20… et on trouve 16.', explain: 'a ★ b = a × b − a. Donc 7 × 8 − 7 = 49.' }),
  rows('★', (a, b) => +`${a + b}${a - b}`, [[9, 4], [8, 2], [7, 5]], { hint: 'Coupe le résultat en deux morceaux : 13 et 5.', explain: 'On colle a + b et a − b : 12 et 2, donc 122.' }),
  rows('★', (a, b) => a * a + b * b, [[2, 3], [4, 1], [5, 2]], { hint: 'Chaque nombre est multiplié par lui-même.', explain: 'a ★ b = a × a + b × b. Donc 25 + 4 = 29.' }),
  rows('★', (a, b) => +String(a * b).split('').reverse().join(''), [[4, 8], [6, 7], [7, 8]], { hint: '4 × 8 = 32… lu à l\'envers ?', explain: 'On multiplie puis on lit à l\'envers : 7 × 8 = 56, donc 65.' }),
  rows('+', (a, b) => (a + b) % 12 || 12, [[10, 5], [8, 9], [11, 11]], { hint: 'Pense à une horloge.', explain: 'C\'est une horloge : 11 h + 11 h = 22 h, soit 10 h.' }),
  seq(lookSay, 5, { col: true, hint: 'Lis le nombre d\'avant à voix haute : « un 1 » donne 11.', explain: '111221 se lit « trois 1, deux 2, un 1 », donc 312211.' }),
  rows('★', (a, b) => digits(a) + digits(b), [[19, 28], [35, 46], [77, 18]], { hint: 'Regarde chaque chiffre un par un.', explain: 'On additionne tous les chiffres : 7 + 7 + 1 + 8 = 23.' }),
  seq(i => PRIMES[i + 4], 5, { hint: 'Ces nombres ne se divisent que par 1 et par eux-mêmes.', explain: 'Ce sont les nombres premiers. Après 23 vient 29.' }),
  rows('★', (a, b) => b * b - a, [[3, 4], [5, 6], [2, 7]], { hint: 'Regarde le 2e nombre multiplié par lui-même.', explain: 'a ★ b = b × b − a. Donc 49 − 2 = 47.' }),
  boss('Boss : trois pièges d\'affilée !', [
    rows('+', (a, b) => a * b + a, [[1, 4], [2, 5], [3, 6], [8, 11]], { hint: '2 + 5 = 12 : c\'est 2 × 5 + 2.', explain: 'a + b = a × b + a. Donc 8 × 11 + 8 = 96.' }),
    rows('★', (a, b) => a * b + a + b, [[2, 3], [4, 5], [6, 7]], { explain: 'a ★ b = a × b + a + b. Donc 42 + 6 + 7 = 55.' }),
    seq(walk(1, [x => x + 1, x => x * 2, x => x + 3, x => x * 4, x => x + 5, x => x * 6]), 6, { hint: '+1, ×2, +3…', explain: '+1, ×2, +3, ×4, +5, puis ×6 : 33 × 6 = 198.' })
  ])
]},
{ name: 'Brouillard', rule: 'Une partie est cachée', color: '#5F7591', levels: [
  seq(i => 5 + 6 * i, 5, { fog: [1, 3], hint: 'Le brouillard cache des nombres. Regarde ceux qu\'on voit.', explain: 'On ajoute 6 : 5, 11, 17, 23, 29, donc 35.' }),
  pyr([6, 7, 4], { fog: [[2, 1], [1, 1]], explain: '13 − 6 = 7, puis 7 + 4 = 11, puis 13 + 11 = 24.' }),
  grid([[7, 3, 5], [2, 8, 6], [9, 4, 1]], { ask: [1, 1], fog: [[0, 1], [1, 0]], sums: true, explain: '1re colonne : 18 − 7 − 9 = 2. Puis ligne du milieu : 16 − 2 − 6 = 8.' }),
  circles([[2, 3, 4], [3, 5, 2], [4, 5, 2]], { fn: 'prod', ask: [2, 1], fog: [[1, 0], [1, 'c']], explain: 'Le centre = les 3 nombres multipliés : 40 ÷ (4 × 2) = 5.' }),
  seq(i => 2 + 6 * i, 6, { fog: [0, 1, 3, 5], hint: 'Entre 14 et 26, il y a 2 sauts.', explain: 'De 14 à 26 en 2 sauts : +6 à chaque fois. Donc 32 + 6 = 38.' }),
  pyr([2, 5, 4, 3], { fog: [[3, 1], [3, 2], [2, 1], [1, 0], [1, 1]], hint: 'Commence en bas : 2 + ☁ = 7.', explain: 'En bas : 2, 5, 4, 3. Puis 7, 9, 7. Puis 16, 16. Et 16 + 16 = 32.' }),
  grid([[6, 1, 8], [7, 5, 3], [2, 9, 4]], { ask: [1, 1], fog: [[0, 1], [1, 2], [2, 0]], magic: true, hint: 'Compare la ligne du haut et la colonne du milieu.', explain: 'Haut : 6 + ☁ + 8. Milieu : ☁ + x + 9. Même total, donc x + 9 = 14 et x = 5.' }),
  seq(i => i % 2 === 0 ? 2 * 3 ** (i / 2) : 50 - 5 * ((i - 1) / 2), 8, { fog: [3, 7], hint: 'Deux suites mélangées. Lis un nombre sur deux.', explain: '2, 6, 18, 54 (×3) et 50, 45, 40, 35 (−5). Le suivant est 162.' }),
  rows('★', (a, b) => a * b - b, [[5, 3], [6, 5], [7, 4], [9, 2]], { fog: [[1, 1]], explain: 'a ★ b = a × b − b. Donc 9 × 2 − 2 = 16.' }),
  boss('Boss : trois énigmes dans le brouillard !', [
    grid([[8, 3, 4], [1, 5, 9], [6, 7, 2]], { ask: [1, 1], fog: [[0, 1], [1, 0], [1, 2], [2, 1]], sums: true, fogRows: [1], fogCols: [0, 2], hint: 'Trouve d\'abord le ☁ de la ligne du haut et celui du bas.', explain: 'Haut : 15 − 8 − 4 = 3. Bas : 15 − 6 − 2 = 7. Milieu : 15 − 3 − 7 = 5.' }),
    seq(i => 3 * 2 ** i, 6, { fog: [0, 2, 3, 5], explain: 'De 6 à 48 en 3 sauts : ×2 à chaque fois. Donc 96 × 2 = 192.' }),
    eqs({ '▲': 9, '●': 7 }, ['▲+▲', '▲+●', '●+●'], '▲+●', { fog: [1], explain: '▲ = 9 et ● = 7, donc ▲ + ● = 16.' })
  ])
]},
{ name: 'Maître', rule: 'Tout est mélangé', color: '#C9961A', levels: [
  seq(walk(3, [x => 2 * x + 1]), 5, { hint: 'Deux opérations à chaque fois.', explain: 'On fait × 2 puis + 1 : 63 × 2 + 1 = 127.' }),
  eqs({ '●': 9, '▲': 5, '■': 7 }, ['●×●', '●−▲', '▲×■'], '●+▲×■', { explain: '● = 9, ▲ = 9 − 4 = 5, ■ = 35 ÷ 5 = 7. Puis 9 + 5 × 7 = 44.' }),
  signs([8, 4, 3, 2], ['−', '×', '÷'], { explain: '8 − 4 × 3 ÷ 2 = 8 − 6 = 2.' }),
  pyr([3, 6, 2, 4], { ask: [3, 1], fog: [[2, 0], [2, 1], [2, 2], [1, 0], [1, 1]], hint: 'Les nombres du bas comptent 1, 3, 3 et 1 fois en haut.', explain: '3 + 3 × 6 + 3 × 2 + 4 = 31. Donc la brique vaut 6.' }),
  rows('★', (a, b) => a * a - b * b, [[7, 3], [6, 4], [9, 5]], { hint: 'Chaque nombre est multiplié par lui-même.', explain: 'a ★ b = a × a − b × b. Donc 81 − 25 = 56.' }),
  shape('triCount', { parts: 5, h: 1 }, { explain: '15 triangles par étage, et 2 étages : 30.' }),
  grid([[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]], { ask: [0, 0], box: true, only: [[3, 1], [0, 1], [2, 2], [1, 2]], q: 'Mini-sudoku : 1, 2, 3 et 4 une seule fois par ligne, par colonne et par carré.', hint: 'Seulement 4 chiffres donnés : avance case par case.', explain: 'La case vaut 1 : c\'est le seul chiffre possible.' }),
  seq(i => (i + 1) ** 2 + (i % 2 === 0 ? 1 : -1), 5, { hint: '1 × 1, 2 × 2, 3 × 3… plus ou moins 1.', explain: 'Carrés + 1, − 1, + 1… donc 6 × 6 − 1 = 35.' }),
  eqs({ '▲': 6, '●': 4, '■': 3 }, ['▲×●', '●×■', '■×▲'], '▲×●×■', { hint: 'Multiplie les 3 lignes ensemble.', explain: '▲ = 6, ● = 4, ■ = 3. Donc 6 × 4 × 3 = 72.' }),
  boss('Boss final : trois énigmes de maître !', [
    eqs({ '▲': 7, '●': 4, '■': 5, '★': 9 }, ['▲+▲+▲', '▲×●', '●×●−■', '■×★'], '★×▲−●×■', { explain: '▲ = 7, ● = 4, ■ = 16 − 11 = 5, ★ = 45 ÷ 5 = 9. Donc 63 − 20 = 43.' }),
    signs([9, 3, 4, 2, 7], ['−', '+', '÷', '×'], { explain: '9 − 3 + 4 ÷ 2 × 7 = 6 + 14 = 20.' }),
    seq(i => { let s = 1; for (let k = 1; k <= i; k++) s += k * k; return s; }, 6, { hint: 'Les écarts : 1, 4, 9, 16…', explain: 'Les écarts sont 1, 4, 9, 16, 25, puis 36 : 56 + 36 = 92.' })
  ])
]}
];

/* =====================================================================
   ÉNIGMES CRÉÉES PAR LE CODE (défi du jour + mode infini)
   ===================================================================== */
function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function generate(r, d, opts = {}) { // d = difficulté de 0 à 10 ; opts.quick = énigmes rapides
  const R = (a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = a => a[Math.floor(r() * a.length)];
  const types = ['arith', 'rows', 'pyr', 'circ', 'eqs'];
  if (d >= 2) types.push('geo');
  if (d >= 2 && !opts.quick) types.push('grid');
  if (d >= 3 && !opts.quick) types.push('signs');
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
