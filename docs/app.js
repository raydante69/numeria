/* =====================================================================
   NUMÉRIA — le jeu (écrans, économie, modes, sons)
   Tous les réglages sont dans CONFIG, juste en dessous.
   ===================================================================== */
{
const N = window.NUMERIA, M = window.MODES, I = window.ICO, ico = I.ico, FOG = N.FOG;

/* ======================= RÉGLAGES ======================= */
const CONFIG = {
  storageKey: 'numeria_v1',
  repo: 'raydante69/numeria',
  apk: 'https://github.com/raydante69/numeria/releases/latest/download/numeria.apk',
  maxTries: 3,                          // erreurs permises par niveau (pour un boss : sur les 3 étapes)
  starKey: 20,                          // étoiles × numéro du monde pour ouvrir le suivant
  coinsPerStars: [0, 4, 8, 12],         // jetons selon les étoiles (× 2 pour un boss)
  xpPerStar: 10,
  fastBonus: 5,                         // jetons pour une médaille de vitesse
  par: [25, 40, 40, 50, 0, 30, 40, 45, 50, 60], // secondes pour la médaille, par monde (boss : × 3)
  hintPrice: 50, hintStep: 25,          // prix d'un indice : +25 à chaque aide achetée le même jour
  revealFactor: 2,                      // « premier chiffre » = 2 × le prix de l'indice
  calendar: [10, 15, 20, 25, 30, 40, 80],
  questBonus: 30,
  eqRewards: [60, 50, 40, 30, 25, 20],
  rush: { time: 60, penalty: 5, coinsPer: 2, dayCap: 40 },
  crossDayCap: 60,                      // jetons maximum par jour avec les mots croisés
  levelUpCoins: 40,                     // jetons à chaque nouveau niveau du joueur
  maxDigits: 6,
  worldColors: ['#7FB3AA', '#C99A72', '#9C92CF', '#7FA3CF', '#CF8AA2', '#8DBF7F', '#CF9583', '#B48BC6', '#8E9FB2', '#CDB27A'],
  symColors: { '▲': '#5FA399', '●': '#D08A5A', '■': '#8E80CF', '★': '#C9A845', '◆': '#C8708E' },
  themes: [
    { id: 'graphite', n: 'Graphite', v: { bg: '#212121', panel: '#252525', key: '#262626', keyhi: '#2F2F2F', edge: '#171717', line: '#383838', ink: '#E6E6E6', ink2: '#8E8E8E', ink3: '#555555' } },
    { id: 'papier', n: 'Papier', v: { bg: '#ECECEA', panel: '#F5F5F3', key: '#F7F7F5', keyhi: '#E3E3E0', edge: '#CFCFCB', line: '#D6D6D2', ink: '#2A2A2A', ink2: '#666666', ink3: '#AEAEAA', bad: '#B3473F', good: '#4E7F45' } },
    { id: 'ardoise', n: 'Ardoise', v: { bg: '#1E262B', panel: '#222B31', key: '#243037', keyhi: '#2C3940', edge: '#141A1E', line: '#34424A', ink: '#E3E9EC', ink2: '#8A9AA3', ink3: '#4E5D66' } },
    { id: 'sepia', n: 'Sépia', v: { bg: '#24201C', panel: '#29241F', key: '#2B2621', keyhi: '#352F29', edge: '#191613', line: '#3D362F', ink: '#EAE1D6', ink2: '#9C9082', ink3: '#5E554B' } },
    { id: 'encre', n: 'Encre', v: { bg: '#141B26', panel: '#18202D', key: '#1A2330', keyhi: '#222D3D', edge: '#0E131B', line: '#2A3547', ink: '#E2E8F2', ink2: '#8794A8', ink3: '#4A5568' } },
    { id: 'nuit', n: 'Nuit', v: { bg: '#0F0F10', panel: '#151516', key: '#171718', keyhi: '#202022', edge: '#080808', line: '#2A2A2C', ink: '#EDEDED', ink2: '#8A8A8C', ink3: '#4A4A4C' } },
    { id: 'brume', n: 'Brume', v: { bg: '#E6EAEE', panel: '#EEF1F4', key: '#F2F4F7', keyhi: '#DDE2E7', edge: '#C6CDD4', line: '#CDD4DB', ink: '#26303A', ink2: '#5E6A76', ink3: '#A9B3BC', bad: '#B3473F', good: '#4E7F45' } },
    { id: 'or', n: 'Or', v: { bg: '#1C1A16', panel: '#211E19', key: '#23201A', keyhi: '#2D2921', edge: '#13110E', line: '#3A352B', ink: '#E9DDBF', ink2: '#A39673', ink3: '#5C5442' } }
  ],
  tiles: [{ id: 'fin', n: 'Fin' }, { id: 'arrondi', n: 'Arrondi' }, { id: 'nu', n: 'Souligné' }, { id: 'plein', n: 'Plein' }, { id: 'contraste', n: 'Clavier clair' }],
  shop: { nuit: 500, brume: 700, contraste: 600, freeze: 300 },
  // contenu des coffres, un par monde (tous différents)
  chests: [
    { coins: 80, theme: 'ardoise' }, { coins: 80, tile: 'arrondi' }, { coins: 100, freeze: 1 }, { coins: 100, theme: 'sepia' },
    { coins: 120, tile: 'nu' }, { coins: 250 }, { coins: 150, theme: 'encre' }, { coins: 150, tile: 'plein' },
    { coins: 200, freeze: 1 }, { coins: 250, theme: 'or' }
  ],
  facts: [
    { n: 'La suite de Fibonacci', d: '1, 1, 2, 3, 5, 8… Chaque nombre est la somme des deux d\'avant.' },
    { n: 'L\'inconnue', d: 'En algèbre, une lettre comme x remplace un nombre caché, comme les formes.' },
    { n: 'Le signe ×', d: 'William Oughtred l\'a utilisé pour la première fois en 1631.' },
    { n: 'Le Lo Shu', d: 'Ce carré magique 3 × 3 vient d\'une très ancienne légende chinoise.' },
    { n: 'La base 60', d: 'Une minute fait 60 secondes car les Babyloniens comptaient par 60.' },
    { n: 'Le signe =', d: 'Robert Recorde l\'a inventé en 1557 : deux traits de même longueur.' },
    { n: 'Les 180 degrés', d: 'Dans tous les triangles, les 3 angles font 180° ensemble.' },
    { n: 'Le zéro', d: 'Zéro n\'est ni positif ni négatif. C\'est le seul nombre comme ça.' },
    { n: 'Le sudoku', d: 'Ce jeu de grille est devenu célèbre au Japon dans les années 1980.' },
    { n: 'Les nombres premiers', d: 'Il y en a une infinité. Euclide l\'a prouvé il y a plus de 2 000 ans.' }
  ],
  badges: [
    { id: 'b1', i: 'play', n: 'Premier pas', d: 'Finir le niveau 1' },
    { id: 'p3', i: 'star', n: 'Sans faute', d: '3 étoiles à un niveau' },
    { id: 'c5', i: 'flame', n: 'En série', d: 'Combo de 5' },
    { id: 'c10', i: 'flame', n: 'Inarrêtable', d: 'Combo de 10' },
    { id: 'f1', i: 'bolt', n: 'Éclair', d: '1 médaille de vitesse' },
    { id: 'f10', i: 'bolt', n: 'Foudre', d: '10 médailles de vitesse' },
    { id: 'eq1', i: 'mystery', n: 'Détective', d: 'Trouver une équation mystère' },
    { id: 'eq3', i: 'mystery', n: 'Devin', d: 'Équation trouvée en 3 essais' },
    { id: 'x1', i: 'grid', n: 'Croisé', d: 'Finir un mot croisé' },
    { id: 'x10', i: 'grid', n: 'Mordu', d: 'Finir 10 mots croisés' },
    { id: 'r15', i: 'timer', n: 'Rapide', d: '15 points au contre-la-montre' },
    { id: 's7', i: 'calendar', n: 'Une semaine', d: 'Venir 7 jours de suite' },
    { id: 's30', i: 'calendar', n: 'Un mois', d: 'Venir 30 jours de suite' },
    { id: 'w5', i: 'map', n: 'À mi-chemin', d: 'Finir le monde 5' },
    { id: 'w10', i: 'crown', n: 'Grand maître', d: 'Finir le monde 10' }
  ],
  titles: [{ l: 1, n: 'Débutant' }, { l: 3, n: 'Apprenti' }, { l: 5, n: 'Calculateur' }, { l: 8, n: 'Logicien' }, { l: 11, n: 'Stratège' }, { l: 15, n: 'Expert' }, { l: 20, n: 'Virtuose' }, { l: 26, n: 'Génie' }, { l: 33, n: 'Grand maître' }],
  quests: [
    { id: 'lv3', t: 'Gagne des étoiles sur 3 niveaux', n: 3, ev: 'level', r: 20, need: 'levels' },
    { id: 'perf2', t: 'Fais 2 niveaux sans faute', n: 2, ev: 'perfect', r: 25, need: 'levels' },
    { id: 'combo3', t: 'Fais un combo de 3', n: 3, ev: 'combo', r: 30, max: true, need: 'levels' },
    { id: 'eq', t: 'Trouve l\'équation mystère', n: 1, ev: 'eq', r: 20 },
    { id: 'cross', t: 'Finis un mot croisé', n: 1, ev: 'cross', r: 25, need: 'cross' },
    { id: 'rush', t: 'Marque 8 points au contre-la-montre', n: 8, ev: 'rush', r: 30, max: true, need: 'rush' },
    { id: 'fast', t: 'Gagne une médaille de vitesse', n: 1, ev: 'fast', r: 25, need: 'fast' },
    { id: 'nohint', t: 'Gagne des étoiles sur 3 niveaux sans aide', n: 3, ev: 'nohint', r: 20, need: 'levels' },
    { id: 'boss', t: 'Gagne des étoiles sur un boss', n: 1, ev: 'boss', r: 35, need: 'boss' }
  ]
};

/* ======================= DONNÉES ======================= */
const W = N.WORLDS;
const LV = [];
W.forEach((w, wi) => w.levels.forEach((L, k) => LV.push(Object.assign({}, L, { w: wi, k, i: LV.length }))));
const WC = w => CONFIG.worldColors[w] || CONFIG.worldColors[0];
const $ = s => document.querySelector(s);
const app = $('#app');
const dayStr = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const dateFR = () => new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
const daySeed = () => +dayStr().replace(/-/g, '');

function fresh() {
  return { v: 3, best: [], fast: [], failed: {}, coins: 100, xp: 0, vol: 60, vibe: true, themes: ['graphite', 'papier'], tiles: ['fin'], theme: 'graphite', tile: 'fin', freeze: 0,
    streak: { n: 0, last: '' }, cal: { day: 0, last: '' }, quests: { date: '', list: [], bonus: false }, helpDay: { date: '', n: 0 },
    eq: { date: '', guesses: [], done: false, win: false, played: 0, wins: 0 }, cross: { solved: [0, 0, 0, 0], day: '', dayCoins: 0 }, attempt: {},
    rush: { best: 0, day: '', dayBest: 0, dayCoins: 0 }, chests: [], images: [], badges: [], combo: 0, bestCombo: 0, intro: false, eqIntro: false };
}
function grantChest(s, w, withCoins) {
  const c = CONFIG.chests[w]; const got = [];
  if (withCoins) { s.coins += c.coins; got.push(`${ico('coin')} ${c.coins} jetons`); }
  if (c.theme && !s.themes.includes(c.theme)) { s.themes.push(c.theme); got.push(`${ico('palette')} Thème ${CONFIG.themes.find(t => t.id === c.theme).n}`); }
  if (c.tile && !s.tiles.includes(c.tile)) { s.tiles.push(c.tile); got.push(`${ico('tile')} Cases ${CONFIG.tiles.find(t => t.id === c.tile).n}`); }
  if (c.freeze && withCoins) { s.freeze = Math.min(2, s.freeze + c.freeze); got.push(`${ico('snow')} 1 gel de série`); }
  if (!s.images.includes(w)) s.images.push(w);
  return got;
}
function load() {
  let s = null; try { s = JSON.parse(localStorage.getItem(CONFIG.storageKey)); } catch (e) {}
  const f = fresh(); if (!s || typeof s !== 'object') return f;
  if (s.v === 3) {
    const o = Object.assign(f, s);
    o.themes = o.themes.filter(t => CONFIG.themes.some(x => x.id === t)); ['graphite', 'papier'].forEach(t => { if (!o.themes.includes(t)) o.themes.push(t); });
    o.tiles = o.tiles.filter(t => CONFIG.tiles.some(x => x.id === t)); if (!o.tiles.includes('fin')) o.tiles.push('fin');
    if (!o.themes.includes(o.theme)) o.theme = 'graphite'; if (!o.tiles.includes(o.tile)) o.tile = 'fin';
    o.chests.forEach(w => grantChest(o, w, false)); // récompenses des coffres déjà ouverts
    if (!o.attempt) o.attempt = {};
    return o;
  }
  // ancienne version : on garde les étoiles, la série et les coffres
  f.best = Array.isArray(s.best) ? s.best : [];
  f.intro = true;
  f.coins = 100 + Math.min(s.hints || 0, 5) * 40;
  f.xp = f.best.reduce((a, b) => a + (b || 0), 0) * CONFIG.xpPerStar;
  f.chests = Array.isArray(s.chests) ? s.chests.slice() : [];
  f.chests.forEach(w => grantChest(f, w, false));
  f.badges = (s.badges || []).filter(id => CONFIG.badges.some(b => b.id === id));
  if (s.streak) {
    f.streak = { n: s.streak.n || 0, last: s.streak.last || '' };
    f.freeze = Math.min(2, s.streak.freeze || 0);
    if (f.streak.last) f.cal = { day: ((Math.max(1, f.streak.n) - 1) % 7) + 1, last: f.streak.last };
  }
  f.vol = s.sound === false ? 0 : 60; f.vibe = s.vibe !== false; f.bestCombo = s.bestCombo || 0;
  return f;
}
function persist() { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(save)); } catch (e) {} }
let save = load();
const best = i => save.best[i] || 0;
const totalStars = () => LV.reduce((s, L) => s + best(L.i), 0);
const worldStars = w => LV.filter(L => L.w === w).reduce((s, L) => s + best(L.i), 0);
const worldDone = w => best(w * 10 + 9) > 0;
const worldOpen = w => w === 0 || (worldDone(w - 1) && totalStars() >= CONFIG.starKey * w);
const levelOpen = i => worldOpen(LV[i].w) && (LV[i].k === 0 || best(i - 1) > 0);
const lockText = w => !worldDone(w - 1) ? `Bats le boss du monde ${w}` : `Il faut ${CONFIG.starKey * w} étoiles (tu en as ${totalStars()})`;
const rushOpen = () => worldDone(0);
const crossOpen = () => worldDone(1);

/* ======================= TÉLÉPHONE ======================= */
const Cap = window.Capacitor;
const native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
const plug = name => { try { return native ? (Cap.registerPlugin ? Cap.registerPlugin(name) : Cap.Plugins[name]) : null; } catch (e) { return null; } };
const Haptics = plug('Haptics'), Share = plug('Share'), AppP = plug('App');
const quiet = p => { if (p && p.catch) p.catch(() => {}); };
function buzz(kind) {
  if (!save.vibe) return;
  try {
    if (Haptics) { quiet(kind === 'bad' ? Haptics.vibrate({ duration: 80 }) : Haptics.impact({ style: kind === 'big' ? 'HEAVY' : kind === 'mid' ? 'MEDIUM' : 'LIGHT' })); return; }
    if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? 80 : kind === 'big' ? 40 : kind === 'mid' ? 20 : 8);
  } catch (e) {}
}

/* ======================= SONS : rares, doux, jamais deux fois pareils ======================= */
let actx, master;
const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093];
function tone(f, t, d, vol, glide) {
  const s = actx.currentTime + t, g = actx.createGain(), o = actx.createOscillator(), o2 = actx.createOscillator(), g2 = actx.createGain();
  o.type = o2.type = 'sine';
  o.frequency.setValueAtTime(f, s); if (glide) o.frequency.exponentialRampToValueAtTime(glide, s + d);
  o2.frequency.setValueAtTime(f * 2.01, s); g2.gain.value = .15;
  g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + .008); g.gain.exponentialRampToValueAtTime(.0001, s + d);
  o.connect(g); o2.connect(g2).connect(g); g.connect(master);
  o.start(s); o2.start(s); o.stop(s + d + .05); o2.stop(s + d + .05);
}
function sfx(kind, step = 0) {
  if (!save.vol) return;
  try {
    if (!actx) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2800;
      master = actx.createGain(); master.connect(lp).connect(actx.destination);
    }
    if (actx.state === 'suspended') actx.resume();
    master.gain.value = save.vol / 100;
    const det = 1 + (Math.random() - .5) * .012, v = .85 + Math.random() * .3;
    if (kind === 'ok') { const f = SCALE[Math.min(step, SCALE.length - 1)] * det; tone(f, 0, .36, .06 * v); tone(f * 1.5, .05, .28, .02 * v); }
    else if (kind === 'win') {
      const shapes = [[0, 2, 4], [0, 3, 5], [1, 3, 5], [0, 2, 5], [2, 4, 7]];
      const sh = shapes[Math.floor(Math.random() * shapes.length)], up = Math.min(step, 3);
      sh.forEach((n, i) => tone(SCALE[n + up] * det, i * .09, .5, .05 * v));
    }
    else if (kind === 'err') tone(190 * det, 0, .18, .07, 120);
    else if (kind === 'big') { [0, 2, 4, 5, 7].forEach((n, i) => tone(SCALE[n], i * .08, .65, .045)); tone(SCALE[2] / 2, .42, 1, .03); }
    else if (kind === 'tick') tone(1500, 0, .05, .016);
    else if (kind === 'coin') { tone(SCALE[7] * det, 0, .12, .03); tone(SCALE[9] * det, .05, .2, .025); }
  } catch (e) {}
}

/* ======================= PETITS EFFETS ======================= */
function shake() { const s = $('.screen'); if (!s) return; s.classList.remove('shake', 'enter'); void s.offsetWidth; s.classList.add('shake'); }
const tq = []; let tBusy = false;
function toast(html) { tq.push(html); if (!tBusy) nextToast(); }
function nextToast() {
  const m = tq.shift(); if (!m) { tBusy = false; return; }
  tBusy = true; const el = $('#toast'); el.innerHTML = m; el.classList.add('on');
  setTimeout(() => { el.classList.remove('on'); setTimeout(nextToast, 250); }, tq.length ? 1300 : 1800);
}

/* ======================= THÈME ======================= */
function applyTheme() {
  const t = CONFIG.themes.find(x => x.id === save.theme) || CONFIG.themes[0];
  const r = document.documentElement.style;
  r.setProperty('--bad', '#E07A72'); r.setProperty('--good', '#8DBF7F');
  Object.entries(t.v).forEach(([k, v]) => r.setProperty('--' + k, v));
  document.body.dataset.tile = save.tile;
  const m = $('meta[name=theme-color]'); if (m) m.content = t.v.bg;
}
const setColor = c => document.documentElement.style.setProperty('--world', c);

/* ======================= ÉCONOMIE ======================= */
function lvlInfo(xp) { let L = 1, need = 100, x = xp; while (x >= need) { x -= need; L++; need = 100 + 60 * (L - 1); } return { L, cur: x, need }; }
const titleOf = L => CONFIG.titles.filter(t => L >= t.l).pop().n;
function addXP(n) {
  const before = lvlInfo(save.xp).L; save.xp += n; const after = lvlInfo(save.xp).L;
  if (after > before) {
    save.coins += CONFIG.levelUpCoins;
    toast(`${ico('user')} Niveau ${after}, ${titleOf(after)}. +${CONFIG.levelUpCoins} jetons`); setTimeout(() => sfx('big'), 400);
  }
}
function award(id) {
  if (save.badges.includes(id)) return;
  const b = CONFIG.badges.find(x => x.id === id); if (!b) return;
  save.badges.push(id); toast(`${ico(b.i)} Badge : ${b.n}`);
}
const QDEF = Object.fromEntries(CONFIG.quests.map(q => [q.id, q]));
function ensureQuests() {
  const t = dayStr(); if (save.quests.date === t) return;
  const r = N.rng(daySeed() + 17);
  const can = {
    cross: crossOpen, rush: rushOpen,
    levels: () => LV.some(L => levelOpen(L.i) && best(L.i) < 3),
    fast: () => LV.some(L => levelOpen(L.i) && !save.fast[L.i]),
    boss: () => LV.some(L => L.boss && levelOpen(L.i) && best(L.i) < 3)
  };
  const pool = CONFIG.quests.filter(q => !q.need || can[q.need]());
  const pick = [];
  while (pick.length < 3 && pool.length) pick.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  save.quests = { date: t, list: pick.map(q => ({ id: q.id, prog: 0, claimed: false })), bonus: false };
  persist();
}
function quest(ev, amount = 1) {
  ensureQuests();
  for (const s of save.quests.list) {
    const q = QDEF[s.id]; if (!q || q.ev !== ev || s.claimed) continue;
    const before = s.prog; s.prog = Math.min(q.n, q.max ? Math.max(s.prog, amount) : s.prog + amount);
    if (before < q.n && s.prog >= q.n) toast(`${ico('check')} Quête réussie : ${q.t}`);
  }
}
const questsReady = () => { ensureQuests(); return save.quests.list.filter(s => !s.claimed && s.prog >= QDEF[s.id].n).length; };
function helpPrice(reveal) {
  if (!save.helpDay || save.helpDay.date !== dayStr()) save.helpDay = { date: dayStr(), n: 0 };
  const p = CONFIG.hintPrice + CONFIG.hintStep * save.helpDay.n;
  return reveal ? p * CONFIG.revealFactor : p;
}

/* ======================= ÉCRANS ======================= */
let screen = 'home', cur = null, timer = null, curWorld = 0, rush = null, eqIn = '', xs = null, tab = 0;
function show(name, html, opts = {}) {
  stopTimer(); screen = name; app.innerHTML = html;
  if (tq.length > 2) tq.splice(0, tq.length - 2);
  const s = app.querySelector('.screen'); if (s && !opts.still) s.classList.add('enter');
}
const stars = (n, cls = '') => [1, 2, 3].map(k => ico(k <= n ? 'star' : 'starLine', k <= n ? 'on ' + cls : 'off ' + cls)).join('');
const coin = n => `${ico('coin')} ${n}`;
const back = (act = 'home', extra = '') => `<button class="icon" data-act="${act}" ${extra} aria-label="Retour">${ico('back')}</button>`;
function nextLevel() { return LV.findIndex(L => !best(L.i)); }
const rowb = (act, icon, title, sub, o = {}) => `<button class="rowb ${o.lock ? 'lock' : ''}" data-act="${o.lock ? 'locked' : act}" ${o.msg ? `data-msg="${o.msg}"` : ''}>${ico(o.lock ? 'lock' : icon)}<span class="tx"><b>${title}</b><span>${sub}</span></span>${o.dot ? '<span class="dot" aria-label="Nouveau"></span>' : ''}${ico('next', 'chev')}</button>`;

/* ---------- accueil ---------- */
function renderHome() {
  cur = null; rush = null;
  ensureQuests();
  const ni = nextLevel(), nl = ni < 0 ? null : LV[ni];
  const w = nl ? nl.w : 9; setColor(WC(w));
  const li = lvlInfo(save.xp);
  const eqDone = save.eq.date === dayStr() && save.eq.done;
  const qr = questsReady(), qd = save.quests.list.filter(s => s.claimed).length;
  const open = nl && levelOpen(ni);
  const title = nl ? W[w].name : 'Tous les mondes sont finis';
  const sub = !nl ? 'Va chercher les 3 étoiles partout.' : open ? `Monde ${w + 1}, ${nl.boss ? 'le boss' : 'niveau ' + (nl.k + 1)}` : 'Il te faut plus d\'étoiles pour continuer.';
  show('home', `<div class="screen">
    <div class="top"><span class="stat" aria-label="Jetons">${coin(save.coins)}</span><span class="stat" aria-label="Série de jours">${ico('flame')} ${save.streak.n}</span><span class="sp"></span><button class="icon" data-act="settings" aria-label="Réglages">${ico('settings')}</button></div>
    <div id="update"></div>
    <div class="scroll">
      <div class="hero"><h1>Numéria</h1><p>Énigmes de logique et de calcul</p>
        <div class="lvlline"><span>Niveau ${li.L}, ${titleOf(li.L)}</span><span class="bar2"><i style="width:${li.cur / li.need * 100}%"></i></span></div></div>
      <div class="card cont"><div class="t">${title}</div><div class="muted">${sub}</div><div class="bar2"><i style="width:${(nl ? nl.k : 10) * 10}%"></i></div>
        <button class="btn" data-act="continue">${open ? 'Continuer' : 'Choisir un monde'}</button></div>
      <div class="rows">
        ${rowb('eq', 'mystery', 'Équation mystère', eqDone ? (save.eq.win ? `Trouvée en ${save.eq.guesses.length} essais. Nouvelle demain.` : 'Ratée. Nouvelle demain.') : 'Une nouvelle chaque jour', { dot: !eqDone })}
        ${rowb('quests', 'list', 'Quêtes du jour', `${qd} sur 3 récupérées`, { dot: qr > 0 })}
        ${rowb('crossmenu', 'grid', 'Mots croisés', crossOpen() ? `${save.cross.solved.reduce((a, b) => a + b, 0)} grilles finies` : 'Après le monde 2', { lock: !crossOpen(), msg: 'Bats le boss du monde 2 pour ouvrir les mots croisés' })}
        ${rowb('rushstart', 'timer', 'Contre-la-montre', rushOpen() ? `Record : ${save.rush.best}` : 'Après le monde 1', { lock: !rushOpen(), msg: 'Bats le boss du monde 1 pour ouvrir le contre-la-montre' })}
        ${rowb('worlds', 'map', 'Mondes', `${totalStars()} étoiles sur 300`)}
        ${rowb('shop', 'bag', 'Boutique', 'Thèmes et styles')}
        ${rowb('coll', 'album', 'Collection', `${save.images.length} fiches, ${save.badges.length} badges`)}
      </div></div></div>`);
  checkUpdate();
  if (!save.intro) return showIntro();
  checkCalendar();
}

/* ---------- récompense de chaque jour ---------- */
function calendarState() {
  const t = dayStr(), c = save.cal; if (c.last === t) return null;
  const gap = c.last ? dayDiff(c.last, t) : 99;
  if (gap === 1) return { day: c.day % 7 + 1, keep: true };
  if (gap === 2 && save.freeze > 0) return { day: c.day % 7 + 1, keep: true, freeze: true };
  return { day: 1, keep: false };
}
function checkCalendar() {
  const st = calendarState(); if (!st) return;
  const cells = CONFIG.calendar.map((r, j) => `<div class="${j + 1 < st.day ? 'past' : j + 1 === st.day ? 'today' : ''}" aria-label="Jour ${j + 1} : ${r} jetons"><b>${j + 1}</b>${j === 6 ? ico('gift') : `<span>${r}</span>`}</div>`).join('');
  overlay(`<div class="sheet"><h2>Récompense du jour</h2>
    <p>Jour ${st.day} sur 7. Reviens chaque jour : la récompense grandit, et le 7e jour cache un cadeau.</p>
    <div class="cal">${cells}</div>
    ${st.freeze ? '<p>Tu as manqué hier, mais ton gel de série protège ta série.</p>' : ''}
    <button class="btn" data-act="cal-claim">Récupérer ${CONFIG.calendar[st.day - 1]} jetons</button></div>`);
}
function claimCalendar(btn) {
  const st = calendarState(); if (!st) { btn.closest('.overlay').remove(); return; }
  if (st.freeze) save.freeze--;
  save.streak.n = st.keep ? save.streak.n + 1 : 1; save.streak.last = dayStr();
  save.cal = { day: st.day, last: dayStr() };
  save.coins += CONFIG.calendar[st.day - 1];
  if (st.day === 7) { if (save.freeze < 2) { save.freeze++; toast(`${ico('snow')} Cadeau : 1 gel de série`); } else { save.coins += 100; toast(`${ico('gift')} Cadeau : 100 jetons`); } }
  if (save.streak.n >= 7) award('s7'); if (save.streak.n >= 30) award('s30');
  persist(); sfx('coin'); buzz('mid'); btn.closest('.overlay').remove(); renderHome();
}

/* ---------- liste des mondes ---------- */
function renderWorlds() {
  const nw = W.findIndex((_, w) => !worldDone(w)); setColor(WC(nw < 0 ? 9 : nw));
  show('worlds', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Mondes<small>${totalStars()} étoiles sur 300</small></div></header>
    <div class="scroll">${W.map((w, wi) => {
      const open = worldOpen(wi), st = worldStars(wi);
      return `<button class="wrow ${open ? '' : 'locked'}" style="--wc:${WC(wi)}" data-act="${open ? 'map' : 'locked'}" data-w="${wi}" data-msg="${open ? '' : lockText(wi)}">
        <span class="wnum">${open ? (worldDone(wi) ? ico('check') : wi + 1) : ico('lock')}</span>
        <span class="winfo"><b>${w.name}</b><small>${open ? w.rule : lockText(wi)}</small><span class="bar2" style="--world:${WC(wi)}"><i style="width:${st / 30 * 100}%"></i></span></span>
        <span class="stat">${ico('starLine')} ${st}</span></button>`;
    }).join('')}</div></div>`);
}

/* ---------- niveaux d'un monde ---------- */
function renderMap(w) {
  cur = null; curWorld = w; setColor(WC(w));
  const cells = W[w].levels.map((lv, k) => {
    const i = w * 10 + k, u = levelOpen(i), b = best(i), isCur = u && !b;
    const inner = !u ? ico('lock') : lv.boss ? ico('crown', 'crown') : k + 1;
    return `<button class="lv ${u ? '' : 'locked'} ${isCur ? 'cur' : ''}" data-act="${u ? 'open' : 'locked'}" data-i="${i}" data-msg="Finis le niveau d'avant" aria-label="Niveau ${k + 1}">${inner}${u && b ? `<span class="st">${stars(b)}</span>` : ''}${save.fast[i] ? ico('bolt', 'fast') : ''}</button>`;
  }).join('');
  const bd = worldDone(w), op = save.chests.includes(w);
  const chestRow = `<button class="chestrow ${bd && !op ? 'ready' : ''}" data-act="${bd && !op ? 'chest' : 'locked'}" data-w="${w}" data-msg="${op ? 'Coffre déjà ouvert' : 'Bats le boss pour ouvrir le coffre'}">${ico(op ? 'chestOpen' : 'chest')}<div><span>Coffre du monde</span><small>${op ? 'Ouvert' : bd ? 'Prêt à ouvrir' : 'Bats le boss pour l\'ouvrir'}</small></div>${bd && !op ? '<span class="dot"></span>' : ''}</button>`;
  const nxt = w < 9 ? `<button class="nextw" data-act="${worldOpen(w + 1) ? 'map' : 'locked'}" data-w="${w + 1}" data-msg="${lockText(w + 1)}"><span>Monde ${w + 2} : ${W[w + 1].name}</span><span>${worldOpen(w + 1) ? ico('next') : ico('lock')}</span></button>` : '';
  show('map', `<div class="screen">
    <header class="bar">${back('worlds')}<div class="ttl">${W[w].name}<small>Monde ${w + 1}. ${W[w].rule}.</small></div><span class="stat">${ico('starLine')} ${worldStars(w)}/30</span></header>
    <div class="scroll"><div class="lvgrid">${cells}</div>${chestRow}${nxt}</div></div>`);
}

/* ---------- dessin des énigmes ---------- */
function cellH(v, extra = '') {
  if (v === FOG) return `<span class="cell fog ${extra}" aria-label="caché">?</span>`;
  const s = String(v);
  return `<span class="cell${v === '?' ? ' q' : ''}${v === '' ? ' blank' : ''}${s.length >= 4 ? ' long' : ''} ${extra}">${s}</span>`;
}
function symH(expr) {
  return [...expr].map(ch => N.SYMBOLS.includes(ch) ? `<b class="sym" style="color:${CONFIG.symColors[ch]}">${ch}</b>` : (ch in N.OPS ? `<i class="opx">${ch}</i>` : ch)).join('');
}
function circleH(c) {
  const pos = [[50, 16], [81, 70], [19, 70]];
  const t = v => v === FOG ? '' : v;
  return `<svg viewBox="0 0 100 100" class="circ"><circle cx="50" cy="52" r="36" class="ring"/>
    <text x="50" y="52" class="ctr">${c.c === FOG ? '' : c.c}</text>
    ${c.out.map((n, k) => `<circle cx="${pos[k][0]}" cy="${pos[k][1]}" r="13" class="cdot${n === '?' ? ' q' : n === FOG ? ' fog' : ''}"/><text x="${pos[k][0]}" y="${pos[k][1]}" class="dn">${t(n)}</text>`).join('')}</svg>`;
}
function gridH(v) {
  const m = v.cells[0].length, sums = !!v.rs, cols = m + (sums ? 1 : 0);
  let h = `<div class="grid ${v.box ? 'box' : ''}" style="--cols:${cols};grid-template-columns:repeat(${cols},minmax(0,1fr))">`;
  v.cells.forEach((r, i) => {
    r.forEach((c, j) => { h += cellH(c, v.box && (Math.floor(i / 2) + Math.floor(j / 2)) % 2 === 0 ? 'tint' : ''); });
    if (sums) h += cellH(v.rs[i], 'sum');
  });
  if (sums) { v.cs.forEach(c => { h += cellH(c, 'sum'); }); h += '<span></span>'; }
  return h + '</div>';
}
function shapeH(k, p) {
  const L = (x, y, t, c = 'lbl') => `<text x="${x}" y="${y}" class="${c}">${t}</text>`;
  let s = '';
  if (k === 'rectArea' || k === 'rectPerim') {
    const sc = Math.min(150 / p.w, 90 / p.h), w = p.w * sc, h = p.h * sc, x = (200 - w) / 2, y = (120 - h) / 2;
    s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="shp"/>` + L(x + w / 2, y + h + 14, p.w) + L(x + w + 12, y + h / 2, p.h) + L(x + w / 2, y + h / 2, '?', 'lbl q');
  } else if (k === 'angle') {
    const r = Math.PI / 180, ta = Math.tan(p.a * r), tb = Math.tan(p.b * r), cx = tb / (ta + tb), cy = cx * ta;
    const sc = Math.min(170, 112 / cy), x0 = (200 - sc) / 2, yb = 128, C = [x0 + cx * sc, yb - cy * sc];
    const ga = [x0 + 30 * Math.cos(p.a * r / 2), yb - 30 * Math.sin(p.a * r / 2)], gb = [x0 + sc - 30 * Math.cos(p.b * r / 2), yb - 30 * Math.sin(p.b * r / 2)];
    const gc = [C[0] + (x0 + sc / 2 - C[0]) * .3, C[1] + (yb - C[1]) * .32];
    s = `<polygon points="${x0},${yb} ${x0 + sc},${yb} ${C[0]},${C[1]}" class="shp"/>` + L(ga[0], ga[1], p.a + '°') + L(gb[0], gb[1], p.b + '°') + L(gc[0], gc[1], '?', 'lbl q');
  } else if (k === 'triCount') {
    const ax = 100, ay = 8, by = 132, x0 = 15, x1 = 185;
    s = `<polygon points="${ax},${ay} ${x0},${by} ${x1},${by}" class="shp"/>`;
    for (let i = 1; i < p.parts; i++) { const x = x0 + (x1 - x0) * i / p.parts; s += `<line x1="${ax}" y1="${ay}" x2="${x}" y2="${by}" class="ln"/>`; }
    for (let j = 1; j <= p.h; j++) { const t = j / (p.h + 1), y = ay + (by - ay) * t, hw = (x1 - x0) / 2 * t; s += `<line x1="${ax - hw}" y1="${y}" x2="${ax + hw}" y2="${y}" class="ln"/>`; }
  } else if (k === 'squares') {
    const z = 124, x0 = 38, y0 = 4, c = z / p.n;
    s = `<rect x="${x0}" y="${y0}" width="${z}" height="${z}" class="shp"/>`;
    for (let i = 1; i < p.n; i++) s += `<line x1="${x0 + c * i}" y1="${y0}" x2="${x0 + c * i}" y2="${y0 + z}" class="ln"/><line x1="${x0}" y1="${y0 + c * i}" x2="${x0 + z}" y2="${y0 + c * i}" class="ln"/>`;
  } else if (k === 'lArea') {
    const sc = Math.min(140 / p.W, 105 / p.H), X = v => 32 + v * sc, Y = v => 8 + v * sc;
    const ptsL = [[0, 0], [p.W - p.cw, 0], [p.W - p.cw, p.ch], [p.W, p.ch], [p.W, p.H], [0, p.H]].map(([a, b]) => X(a) + ',' + Y(b)).join(' ');
    s = `<polygon points="${ptsL}" class="shp"/>` + L(X(p.W / 2), Y(p.H) + 13, p.W) + L(X(0) - 12, Y(p.H / 2), p.H) + L(X(p.W - p.cw / 2), Y(p.ch) - 10, p.cw) + L(X(p.W - p.cw) + 10, Y(p.ch / 2), p.ch) + L(X((p.W - p.cw) / 2), Y((p.H + p.ch) / 2), '?', 'lbl q');
  } else if (k === 'polySum') {
    const pp = []; for (let i = 0; i < p.n; i++) { const a = -Math.PI / 2 + 2 * Math.PI * i / p.n; pp.push((100 + 60 * Math.cos(a)).toFixed(1) + ',' + (70 + 60 * Math.sin(a)).toFixed(1)); }
    s = `<polygon points="${pp.join(' ')}" class="shp"/>` + L(100, 72, '?', 'lbl q');
  } else if (k === 'strip' || k === 'rectGrid') {
    const m = k === 'strip' ? 1 : p.m, n = p.n, x0 = 16, y0 = 20, ww = 168, hh = 34 * m, cw = ww / n;
    s = `<rect x="${x0}" y="${y0}" width="${ww}" height="${hh}" class="shp"/>`;
    for (let i = 1; i < n; i++) s += `<line x1="${x0 + cw * i}" y1="${y0}" x2="${x0 + cw * i}" y2="${y0 + hh}" class="ln"/>`;
    for (let j = 1; j < m; j++) s += `<line x1="${x0}" y1="${y0 + 34 * j}" x2="${x0 + ww}" y2="${y0 + 34 * j}" class="ln"/>`;
  }
  return `<div class="shape"><svg viewBox="0 0 200 140">${s}</svg></div>`;
}
function drawViz(v) {
  if (v.type === 'seq') {
    if (v.col) return `<div class="seqcol">${v.items.map(x => cellH(x)).join('')}</div>`;
    return `<div class="seq ${v.items.length > 7 ? 'many' : ''}" style="grid-template-columns:repeat(${v.items.length},minmax(0,1fr))">${v.items.map(x => cellH(x)).join('')}</div>`;
  }
  if (v.type === 'rows') return `<div class="rws">${v.rows.map(r => `<div class="rw">${cellH(r[0])}<span class="op">${v.sym}</span>${cellH(r[1])}<span class="op">=</span>${cellH(r[2])}</div>`).join('')}</div>`;
  if (v.type === 'pyr') return `<div class="pyr">${v.rows.map(r => `<div class="prow">${r.map(x => cellH(x)).join('')}</div>`).join('')}</div>`;
  if (v.type === 'circles') return `<div class="circles">${v.circles.map(circleH).join('')}</div>`;
  if (v.type === 'eqs') return `<div class="eqs">${v.lines.map(l => `<div class="eq ${l.v === '?' ? 'ask' : ''}">${symH(l.e)}<i class="opx">=</i>${l.v === '?' || l.v === FOG ? cellH(l.v) : `<span>${l.v}</span>`}</div>`).join('')}</div>`;
  if (v.type === 'grid') return gridH(v);
  if (v.type === 'signs') return `<div class="signs ${v.nums.length > 3 ? 'long' : ''}">${v.nums.map((n, j) => `<span>${n}</span>` + (j < v.nums.length - 1 ? `<span class="slot" data-j="${j}">?</span>` : '')).join('')}<i class="opx">=</i><span>${v.res}</span></div>`;
  if (v.type === 'shape') return shapeH(v.kind, v.p);
  return '';
}

/* ---------- clavier ---------- */
const curP = () => cur.def.stages ? cur.def.stages[cur.stage] : cur.def;
const isSigns = () => cur && curP().viz.type === 'signs';
function keys(sg, opts = {}) {
  const top = opts.noHelp
    ? `<div class="krow top2"><div class="answer" id="answer"><span class="val empty">Réponse</span><button class="clr" data-act="clr" aria-label="Effacer">${ico('close')}</button></div><button class="key ent" data-act="ok">Valider</button></div>`
    : `<div class="krow top"><div class="answer" id="answer"><span class="val empty">Réponse</span><button class="clr" data-act="clr" aria-label="Effacer">${ico('close')}</button></div><button class="key" data-act="help" aria-label="Aide">${ico('bulb')}</button><button class="key ent" data-act="ok">Valider</button></div>`;
  const body = sg
    ? `<div class="krow ops">${['+', '−', '×', '÷'].map(s => `<button class="key" data-act="key" data-v="${s}">${s}</button>`).join('')}</div>`
    : `<div class="krow">${[1, 2, 3, 4, 5].map(n => `<button class="key" data-act="key" data-v="${n}">${n}</button>`).join('')}</div><div class="krow">${[6, 7, 8, 9, 0].map(n => `<button class="key" data-act="key" data-v="${n}">${n}</button>`).join('')}</div>`;
  return `<div class="keys">${top}${body}</div>`;
}

/* ---------- jouer un niveau ---------- */
function startLevel(i) {
  const L = LV[i], a = save.attempt[i] || {}, same = !a.stage; // l'indice payé reste visible (étape 1)
  cur = { def: L, mode: { kind: 'level', i }, stage: 0, input: same && a.prefix || '', prefix: same && a.prefix || '', hintShown: same && !!a.hint, errors: a.errors || 0, help: !!a.help, done: false, t0: performance.now() };
  renderLevel();
}
// garde les erreurs et les aides : quitter puis revenir ne les efface pas
function keepAttempt() { if (cur && cur.mode.kind === 'level') { save.attempt[cur.mode.i] = { errors: cur.errors, help: cur.help, hint: !!cur.hintShown, prefix: cur.prefix, stage: cur.stage }; persist(); } }
function renderLevel() {
  const L = cur.def, P = curP(); setColor(WC(L.w));
  const sg = P.viz.type === 'signs', tries = Array.from({ length: CONFIG.maxTries }, (_, j) => `<i class="${j < cur.errors ? 'used' : ''}"></i>`).join('');
  const st = L.stages ? `<span class="stages" aria-label="Étape ${cur.stage + 1} sur 3">${L.stages.map((_, j) => `<i class="${j < cur.stage ? 'done' : j === cur.stage ? 'on' : ''}"></i>`).join('')}</span>` : '';
  show('level', `<div class="screen">
    <header class="bar">${back('map', `data-w="${L.w}"`)}<div class="ttl">${L.boss ? `Boss<small>Étape ${cur.stage + 1} sur 3</small>` : 'Niveau ' + (L.k + 1)}</div><button class="icon" data-act="map" data-w="${L.w}" aria-label="Niveaux">${ico('tile')}</button></header>
    <div class="sub"><span class="tries" aria-label="Erreurs">${tries}</span>${st}</div>
    ${P.time ? '<div class="timer"><i id="tbar"></i></div>' : ''}
    <div class="panel"><p class="q">${L.stages && cur.stage === 0 && L.q ? `<b>${L.q}</b>` : ''}${P.q}</p><div class="viz">${drawViz(P.viz)}</div><div id="helpbox" style="width:100%;display:flex;justify-content:center"></div></div>
    ${keys(sg)}</div>`, { still: cur.stage > 0 });
  showAnswer();
  if (P.time) startTimer(P.time, timeUp);
}
function showAnswer() {
  const a = $('#answer'); if (!a) return;
  const v = a.querySelector('.val');
  v.textContent = cur.input || 'Réponse'; v.classList.toggle('empty', !cur.input); v.classList.toggle('long', cur.input.length >= 5);
  if (isSigns()) app.querySelectorAll('.slot').forEach((s, j) => { s.textContent = cur.input[j] || '?'; s.classList.toggle('on', !!cur.input[j]); });
}
function key(d) {
  if (!cur || cur.done || cur.lock) return;
  const max = isSigns() ? curP().answer.length : CONFIG.maxDigits;
  if (cur.input.length >= max) return;
  cur.input = (cur.input === '0' ? '' : cur.input) + d; showAnswer();
}
function del() { if (!cur || cur.done || cur.lock || cur.input.length <= cur.prefix.length) return; cur.input = cur.input.slice(0, -1); showAnswer(); }
function clr() { if (!cur || cur.done || cur.lock) return; cur.input = cur.prefix; showAnswer(); }

function help() {
  if (!cur || cur.done) return;
  const box = $('#helpbox'); const P = curP();
  if (box.innerHTML) { box.innerHTML = ''; return; }
  const ph = helpPrice(false), pr = helpPrice(true), can = n => save.coins >= n;
  box.innerHTML = `<div class="helpbox">
    ${cur.hintShown ? `<p class="note">${P.hint}</p>` : `<button class="btn2" data-act="buy-hint" ${can(ph) ? '' : 'disabled'}><span>${ico('bulb')} Un indice</span><span>${coin(ph)}</span></button>`}
    ${cur.prefix ? '' : `<button class="btn2" data-act="buy-reveal" ${can(pr) ? '' : 'disabled'}><span>${ico('eye')} Le premier ${isSigns() ? 'signe' : 'chiffre'}</span><span>${coin(pr)}</span></button>`}
    <span class="muted">Avec une aide, le niveau vaut 1 étoile au maximum. Le prix monte à chaque aide du jour. Tu as ${save.coins} jetons.</span></div>`;
}
function buyHint() { const p = helpPrice(false); if (save.coins < p) return; save.coins -= p; save.helpDay.n++; cur.help = true; cur.hintShown = true; keepAttempt(); sfx('coin'); $('#helpbox').innerHTML = ''; help(); }
function buyReveal() {
  const p = helpPrice(true); if (save.coins < p) return;
  save.coins -= p; save.helpDay.n++; cur.help = true; keepAttempt(); sfx('coin');
  cur.prefix = String(curP().answer)[0]; cur.input = cur.prefix; showAnswer(); $('#helpbox').innerHTML = '';
}

function check() {
  if (!cur || cur.done || cur.lock || !cur.input) return;
  const P = curP();
  if (isSigns() && cur.input.length < P.answer.length) { buzz('light'); toast(`Il faut ${P.answer.length} signes`); return; }
  const ok = isSigns() ? cur.input === P.answer : parseInt(cur.input, 10) === P.answer;
  if (cur.mode.kind === 'rush') return ok ? rushOk() : rushWrong();
  if (ok) {
    if (cur.def.stages && cur.stage < cur.def.stages.length - 1) {
      stopTimer(); cur.stage++; cur.input = ''; cur.prefix = ''; cur.hintShown = false;
      sfx('ok', cur.stage + 2); buzz('mid'); toast(`${ico('check')} Étape ${cur.stage} réussie`);
      return renderLevel();
    }
    return win();
  }
  cur.errors++;
  const a = $('#answer'); a.classList.add('bad');
  app.querySelectorAll('.tries i').forEach((t, j) => t.classList.toggle('used', j < cur.errors));
  sfx('err'); buzz('bad'); shake();
  if (save.combo) save.combo = 0;
  const me = cur;
  if (cur.errors >= CONFIG.maxTries) {
    cur.done = true; stopTimer(); save.failed[cur.mode.i] = true; delete save.attempt[cur.mode.i]; persist();
    return setTimeout(() => { if (cur === me && screen === 'level') fail(); }, 450);
  }
  keepAttempt(); cur.lock = true;
  setTimeout(() => { if (cur !== me) return; cur.lock = false; if (cur.done) return; a.classList.remove('bad'); cur.input = cur.prefix; showAnswer(); }, 600);
}

/* ---------- chrono ---------- */
function startTimer(sec, onEnd) {
  let used = 0, last = performance.now(), tick = 0;
  timer = setInterval(() => {
    const now = performance.now(); if (!document.hidden) used += (now - last) / 1000; last = now;
    const left = sec - used, bar = $('#tbar'); if (!bar) { stopTimer(); return; }
    bar.style.width = Math.max(0, left / sec * 100) + '%'; bar.classList.toggle('low', left < 5);
    const s = Math.ceil(left); if (left < 3.5 && s !== tick && s > 0) { tick = s; sfx('tick'); }
    if (left <= 0) { stopTimer(); onEnd(); }
  }, 100);
}
function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
function timeUp() {
  if (!cur || cur.done) return;
  cur.done = true; sfx('err'); buzz('bad'); keepAttempt();
  overlay(`<div class="sheet"><h2>Temps écoulé</h2><p>Tu peux réessayer autant de fois que tu veux. ${cur.errors ? 'Tes erreurs comptent toujours.' : ''}</p>
    <button class="btn" data-act="retry">Réessayer</button><button class="btn2" data-act="map" data-w="${cur.def.w}">Niveaux</button></div>`);
}
function fail() {
  overlay(`<div class="sheet"><h2>Trois erreurs</h2>
    <p>Relis l'énigme et cherche la règle. Tu peux réessayer, mais ce niveau vaudra 2 étoiles au maximum.</p>
    <button class="btn" data-act="retry">Réessayer</button><button class="btn2" data-act="map" data-w="${cur.def.w}">Niveaux</button></div>`);
}

/* ---------- victoire ---------- */
function overlay(inner) { app.querySelector('.overlay')?.remove(); const o = document.createElement('div'); o.className = 'overlay'; o.innerHTML = inner; app.appendChild(o); return o; }
function parFor(L) {
  if (L.w === 4) return (L.stages || [L]).reduce((s, p) => s + p.time, 0) * .6;
  return CONFIG.par[L.w] * (L.stages ? 3 : 1);
}
const lastExplain = L => (L.stages ? L.stages[L.stages.length - 1] : L).explain;
function win() {
  cur.done = true; stopTimer();
  const a = $('#answer'); if (a) a.classList.add('ok');
  const L = cur.def, i = cur.mode.i, secs = (performance.now() - cur.t0) / 1000;
  let st = cur.help ? 1 : cur.errors === 0 ? 3 : cur.errors === 1 ? 2 : 1;
  const capped = save.failed[i] && st === 3; if (capped) st = 2;
  delete save.failed[i]; delete save.attempt[i];
  const prev = best(i), mult = L.boss ? 2 : 1;
  const coins = Math.max(0, CONFIG.coinsPerStars[st] - CONFIG.coinsPerStars[prev]) * mult;
  const xp = Math.max(0, st - prev) * CONFIG.xpPerStar * mult + 5;
  const fast = st === 3 && secs <= parFor(L), newFast = fast && !save.fast[i];
  if (st > prev) save.best[i] = st;
  save.coins += coins + (newFast ? CONFIG.fastBonus : 0);
  if (newFast) save.fast[i] = true;
  const up = st > prev; // les quêtes et le combo ne comptent que si les étoiles montent
  if (up) { if (st === 3) { save.combo++; save.bestCombo = Math.max(save.bestCombo, save.combo); } else save.combo = 0; }
  addXP(xp);
  if (up) { quest('level'); if (st === 3) quest('perfect'); if (!cur.help) quest('nohint'); if (L.boss) quest('boss'); quest('combo', save.combo); }
  if (newFast) quest('fast');
  if (i === 0) award('b1'); if (st === 3) award('p3'); if (save.combo >= 5) award('c5'); if (save.combo >= 10) award('c10');
  const nf = save.fast.filter(Boolean).length; if (nf >= 1) award('f1'); if (nf >= 10) award('f10');
  persist();
  const w = L.w;
  let main = '';
  if (L.k === 9 && !save.chests.includes(w)) main = `<button class="btn" data-act="chest" data-w="${w}">${ico('chest')} Ouvrir le coffre</button>`;
  else if (L.k < 9) main = '<button class="btn" data-act="next">Niveau suivant</button>';
  else if (w < 9) main = `<button class="btn" data-act="${worldOpen(w + 1) ? 'map' : 'worlds'}" data-w="${w + 1}">Monde suivant</button>`;
  const why = capped ? 'Après trois erreurs, ce niveau vaut 2 étoiles au maximum. Rejoue-le plus tard pour viser 3 étoiles.' : cur.help ? 'Sans aide, c\'est 3 étoiles.' : 'Sans erreur, c\'est 3 étoiles.';
  const tip = st < 3 ? `<p class="muted" style="text-align:center">${why}</p>` : fast ? '' : '<p class="muted" style="text-align:center">Plus vite, et tu gagnes la médaille de vitesse.</p>';
  overlay(`<div class="sheet">
    <h2>${st === 3 ? 'Parfait' : 'Résolu'}</h2>
    <div class="stars">${stars(st)}</div>
    <div class="gains"><span>${coin('+' + coins)}</span><span>+${xp} XP</span>${newFast ? `<span>${ico('bolt')} Rapide, +${CONFIG.fastBonus}</span>` : ''}</div>
    ${save.combo >= 2 ? `<div class="combo">Combo de ${save.combo} sans faute</div>` : ''}
    <div class="expl"><b>Explication</b>${lastExplain(L)}</div>
    ${tip}${main}
    <div class="row2"><button class="btn2" data-act="retry">Rejouer</button><button class="btn2" data-act="map" data-w="${w}">Niveaux</button></div></div>`);
  app.querySelectorAll('.stars .on').forEach((s, k) => { s.style.animationDelay = (k * .12) + 's'; });
  sfx('win', Math.min(save.combo, 3)); buzz(st === 3 ? 'mid' : 'light');
}

/* ---------- coffres ---------- */
function chest(w) {
  if (save.chests.includes(w) || !worldDone(w)) return;
  overlay(`<div class="sheet"><h2>Coffre du monde ${w + 1}</h2><button class="gift" data-act="chest-open" data-w="${w}" aria-label="Ouvrir">${ico('chest')}</button><p style="text-align:center">Touche le coffre pour l'ouvrir.</p></div>`);
}
function chestOpen(w, btn) {
  if (save.chests.includes(w)) return;
  save.chests.push(w);
  const got = grantChest(save, w, true);
  if (w === 4) award('w5'); if (w === 9) award('w10');
  addXP(50); persist(); btn.classList.add('opening'); buzz('mid');
  setTimeout(() => {
    const box = btn.closest('.sheet'), f = CONFIG.facts[w], end = w === 9;
    box.innerHTML = `<h2>${end ? 'Numéria terminé' : 'Coffre ouvert'}</h2>
      <div class="fact">${I.emblem(w)}<b>${f.n}</b><p>${f.d}</p><span class="muted">Nouvelle fiche dans ta collection</span></div>
      <div class="rew">${got.map((r, j) => `<span style="animation-delay:${.2 + j * .12}s">${r}</span>`).join('')}</div>
      ${end ? '<p>Les 100 niveaux sont terminés. Continue avec l\'équation mystère, les mots croisés et le contre-la-montre.</p>' : ''}
      ${w < 9 ? `<button class="btn" data-act="${worldOpen(w + 1) ? 'map' : 'worlds'}" data-w="${w + 1}">${worldOpen(w + 1) ? 'Monde suivant' : 'Voir les mondes'}</button>` : '<button class="btn" data-act="home">Accueil</button>'}
      ${w < 9 && !worldOpen(w + 1) ? `<p style="text-align:center">Pour le monde ${w + 2} : ${lockText(w + 1)}</p>` : ''}`;
    sfx('big'); buzz('big');
  }, 700);
}

/* ---------- équation mystère ---------- */
function eqState() {
  const t = dayStr();
  if (save.eq.date !== t) { save.eq = Object.assign(save.eq, { date: t, guesses: [], done: false, win: false }); persist(); }
  return save.eq;
}
const eqAnswer = () => M.eqGenerate(daySeed());
function renderEq(animLast = false) {
  const st = eqState(), ans = eqAnswer(), rows = [], keysSt = {};
  st.guesses.forEach(g => { const sc = M.eqScore(g, ans); [...g].forEach((ch, j) => { const r = { g: 3, y: 2, x: 1 }[sc[j]]; if ((keysSt[ch] || 0) < r) keysSt[ch] = r; }); });
  for (let r = 0; r < M.EQ_TRIES; r++) {
    let cells = '';
    if (r < st.guesses.length) {
      const g = st.guesses[r], sc = M.eqScore(g, ans), anim = animLast && r === st.guesses.length - 1;
      cells = [...g].map((ch, j) => `<span class="bt ${sc[j]}" style="${anim ? `animation-delay:${j * .08}s` : 'animation:none'}">${ch}</span>`).join('');
    } else if (r === st.guesses.length && !st.done) {
      cells = Array.from({ length: M.EQ_LEN }, (_, j) => `<span class="bt ${eqIn[j] ? 'full' : ''}">${eqIn[j] || ''}</span>`).join('');
    } else cells = Array.from({ length: M.EQ_LEN }, () => '<span class="bt"></span>').join('');
    rows.push(`<div class="brow" data-r="${r}">${cells}</div>`);
  }
  const k = c => `<button class="key ${({ 3: 'g', 2: 'y', 1: 'x' })[keysSt[c]] || ''}" data-act="eqk" data-v="${c}">${c}</button>`;
  show('eq', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Équation mystère<small>${dateFR()}</small></div><button class="icon" data-act="eq-help" aria-label="Règles">${ico('help')}</button></header>
    <div class="scroll" style="display:flex;flex-direction:column;gap:14px;justify-content:center"><div class="board">${rows.join('')}</div>
    ${st.done ? `<p class="note" style="text-align:center">${st.win ? `Trouvée en ${st.guesses.length} essais.` : `C'était : ${ans}`} Nouvelle équation demain.</p><button class="btn" data-act="eq-share">${ico('share')} Partager</button>` : ''}</div>
    ${st.done ? '' : `<div class="keys kb"><div class="krow">${'12345'.split('').map(k).join('')}</div><div class="krow">${'67890'.split('').map(k).join('')}</div><div class="krow">${['+', '−', '×', '÷', '='].map(k).join('')}</div>
      <div class="krow last"><button class="key" data-act="eqdel" aria-label="Effacer">${ico('del')}</button><button class="key ent" data-act="eqok">Valider</button></div></div>`}
    </div>`, { still: animLast });
  if (!save.eqIntro) eqHelp();
}
function eqHelp() {
  save.eqIntro = true; persist();
  overlay(`<div class="sheet"><h2>Équation mystère</h2>
    <p>Devine le calcul caché en 6 essais. Il fait 8 caractères, par exemple <b>12+35=47</b>.</p>
    <p>Chaque essai doit être un calcul juste. Ensuite, les cases changent de couleur :</p>
    <div class="legend"><span><i style="background:#5E8F56"></i>bonne place</span><span><i style="background:#A68A3C"></i>ailleurs</span><span><i style="background:var(--line)"></i>absent</span></div>
    <p>× et ÷ se calculent avant + et −. Une nouvelle équation chaque jour, la même pour tout le monde.</p>
    <button class="btn" data-act="close">Compris</button></div>`);
}
function eqKey(c) { const st = eqState(); if (st.done || eqIn.length >= M.EQ_LEN) return; eqIn += c; updEqRow(); }
function eqDel() { eqIn = eqIn.slice(0, -1); updEqRow(); }
function updEqRow() {
  const row = app.querySelector(`.brow[data-r="${eqState().guesses.length}"]`); if (!row) return;
  row.querySelectorAll('.bt').forEach((b, j) => { b.textContent = eqIn[j] || ''; b.classList.toggle('full', !!eqIn[j]); });
}
function eqSubmit() {
  const st = eqState(); if (st.done) return;
  const msg = M.eqCheck(eqIn);
  if (msg !== 'ok') { toast(msg); buzz('bad'); const row = app.querySelector(`.brow[data-r="${st.guesses.length}"]`); if (row) { row.classList.remove('shake'); void row.offsetWidth; row.classList.add('shake'); } return; }
  st.guesses.push(eqIn); eqIn = '';
  const ans = eqAnswer(), won = st.guesses[st.guesses.length - 1] === ans;
  if (won || st.guesses.length >= M.EQ_TRIES) { st.done = true; st.win = won; st.played++; if (won) st.wins++; }
  let coins = 0;
  if (won) { coins = CONFIG.eqRewards[st.guesses.length - 1]; save.coins += coins; addXP(50); quest('eq'); award('eq1'); if (st.guesses.length <= 3) award('eq3'); }
  persist(); renderEq(true); sfx(won ? 'win' : 'ok', won ? 2 : st.guesses.length);
  if (st.done) setTimeout(() => {
    if (screen !== 'eq') return;
    overlay(`<div class="sheet"><h2>${won ? `Trouvée en ${st.guesses.length} essai${st.guesses.length > 1 ? 's' : ''}` : 'Pas cette fois'}</h2>
      ${won ? `<div class="gains"><span>${coin('+' + coins)}</span><span>+50 XP</span></div>` : `<div class="expl"><b>La réponse</b>${ans}</div>`}
      <p style="text-align:center">Tu as trouvé ${st.wins} équation${st.wins > 1 ? 's' : ''} sur ${st.played}.</p>
      <button class="btn" data-act="eq-share">${ico('share')} Partager</button><button class="btn2" data-act="close">Voir ma grille</button></div>`);
    if (won) buzz('mid');
  }, M.EQ_LEN * 80 + 450);
}
async function shareText(txt) {
  try {
    if (Share) { await Share.share({ title: 'Numéria', text: txt, dialogTitle: 'Partager' }); return; }
    if (navigator.share) { await navigator.share({ text: txt }); return; }
    await navigator.clipboard.writeText(txt); toast('Copié, tu peux le coller');
  } catch (e) { try { await navigator.clipboard.writeText(txt); toast('Copié, tu peux le coller'); } catch (_) {} }
}
function eqShare() {
  const st = eqState(), ans = eqAnswer();
  const grid = st.guesses.map(g => M.eqScore(g, ans).map(c => ({ g: '🟩', y: '🟨', x: '⬛' })[c]).join('')).join('\n');
  shareText(`Numéria, équation mystère du ${dateFR()} : ${st.win ? st.guesses.length : 'X'}/6\n${grid}`);
}

/* ---------- mots croisés ---------- */
const crossLvOpen = lv => lv === 0 || save.cross.solved[lv - 1] >= 3;
function renderCrossMenu() {
  xs = null;
  show('crossmenu', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Mots croisés<small>Les calculs se croisent</small></div></header>
    <div class="scroll"><p class="muted" style="padding:0 4px 8px">Remplis les cases vides pour que chaque ligne et chaque colonne soit un calcul juste. On lit de gauche à droite et de haut en bas.</p>
    ${M.CROSS_LEVELS.map((c, lv) => { const o = crossLvOpen(lv); return `<button class="rowb ${o ? '' : 'lock'}" data-act="${o ? 'cross' : 'locked'}" data-lv="${lv}" data-msg="Finis 3 grilles du niveau d'avant">${ico(o ? 'grid' : 'lock')}<span class="tx"><b>${c.name}</b><span>${o ? `Grille ${save.cross.solved[lv] + 1}, jusqu'à ${c.reward} jetons` : 'Finis 3 grilles du niveau d\'avant'}</span></span>${ico('next', 'chev')}</button>`; }).join('')}
    <p class="muted" style="padding:12px 4px">Jetons gagnés aujourd'hui : ${save.cross.day === dayStr() ? save.cross.dayCoins : 0} sur ${CONFIG.crossDayCap}.</p></div></div>`);
}
function startCross(lv) {
  const g = M.crossGenerate(lv, save.cross.solved[lv]);
  xs = { lv, g, cells: M.crossCells(g), inp: {}, sel: g.hidden[0], errors: 0, err: [], done: false };
  renderCross();
}
function renderCross() {
  const c = M.CROSS_LEVELS[xs.lv];
  const cells = xs.cells.flat().map(x => {
    if (x.t === 'x') return '<span class="xc"></span>';
    if (x.t === 'op' || x.t === 'eq') return `<span class="xc ${x.t}">${x.v}</span>`;
    if (!x.hidden) return `<span class="xc n">${x.v}</span>`;
    return `<button class="xc h ${xs.sel === x.k ? 'sel' : ''} ${xs.err.includes(x.k) ? 'err' : ''}" data-act="xsel" data-k="${x.k}" aria-label="Case vide">${xs.inp[x.k] || ''}</button>`;
  }).join('');
  const tries = Array.from({ length: CONFIG.maxTries }, (_, j) => `<i class="${j < xs.errors ? 'used' : ''}"></i>`).join('');
  show('cross', `<div class="screen">
    <header class="bar">${back('crossmenu')}<div class="ttl">${c.name}<small>Grille ${xs.g.index + 1}. Touche une case vide, puis tape le nombre.</small></div></header>
    <div class="sub"><span class="tries">${tries}</span></div>
    <div class="panel"><div class="xg">${cells}</div></div>
    <div class="keys"><div class="krow">${[1, 2, 3, 4, 5].map(n => `<button class="key" data-act="xkey" data-v="${n}">${n}</button>`).join('')}</div><div class="krow">${[6, 7, 8, 9, 0].map(n => `<button class="key" data-act="xkey" data-v="${n}">${n}</button>`).join('')}</div>
      <div class="krow last"><button class="key" data-act="xdel" aria-label="Effacer">${ico('del')}</button><button class="key ent" data-act="xok">Vérifier</button></div></div></div>`, { still: true });
}
function xKey(d) {
  if (!xs || xs.done || !xs.sel) return;
  const v = xs.inp[xs.sel] || ''; if (v.length >= 2) return;
  xs.inp[xs.sel] = (v === '0' ? '' : v) + d; xs.err = xs.err.filter(k => k !== xs.sel);
  if (xs.inp[xs.sel].length >= 2) { const nx = xs.g.hidden.find(k => !xs.inp[k]); if (nx) xs.sel = nx; }
  renderCross();
}
function xDel() { if (!xs || xs.done || !xs.sel) return; xs.inp[xs.sel] = (xs.inp[xs.sel] || '').slice(0, -1); renderCross(); }
function xCheck() {
  if (!xs || xs.done) return;
  const h = xs.g.hidden;
  if (h.some(k => !xs.inp[k])) { toast('Remplis toutes les cases vides'); buzz('light'); return; }
  xs.err = h.filter(k => +xs.inp[k] !== xs.g.vals[k]);
  if (xs.err.length) {
    xs.errors++; sfx('err'); buzz('bad'); renderCross(); shake();
    if (xs.errors >= CONFIG.maxTries) { xs.done = true; overlay(`<div class="sheet"><h2>Trois erreurs</h2><p>Commence par un calcul où il ne manque qu'un seul nombre.</p><button class="btn" data-act="cross" data-lv="${xs.lv}">Réessayer</button><button class="btn2" data-act="crossmenu">Retour</button></div>`); }
    return;
  }
  xs.done = true;
  const st = xs.errors === 0 ? 3 : xs.errors === 1 ? 2 : 1, cfg = M.CROSS_LEVELS[xs.lv];
  if (save.cross.day !== dayStr()) { save.cross.day = dayStr(); save.cross.dayCoins = 0; }
  const coins = Math.max(0, Math.min(Math.round(cfg.reward * [0, .4, .7, 1][st]), CONFIG.crossDayCap - save.cross.dayCoins));
  save.cross.dayCoins += coins; save.coins += coins; save.cross.solved[xs.lv]++; addXP(cfg.reward);
  quest('cross'); const tot = save.cross.solved.reduce((a, b) => a + b, 0); award('x1'); if (tot >= 10) award('x10');
  persist();
  overlay(`<div class="sheet"><h2>${st === 3 ? 'Parfait' : 'Résolu'}</h2>
    <div class="stars">${stars(st)}</div>
    <div class="gains"><span>${coin('+' + coins)}</span><span>+${cfg.reward} XP</span></div>
    ${xs.lv < 3 && save.cross.solved[xs.lv] === 3 ? `<p style="text-align:center">Niveau ${M.CROSS_LEVELS[xs.lv + 1].name} ouvert.</p>` : ''}
    ${save.cross.dayCoins >= CONFIG.crossDayCap ? '<p style="text-align:center">Tu as gagné tous les jetons de mots croisés du jour. Les grilles rapportent encore de l\'XP.</p>' : ''}
    <button class="btn" data-act="cross" data-lv="${xs.lv}">Grille suivante</button><button class="btn2" data-act="crossmenu">Changer de niveau</button></div>`);
  sfx('win', 1); buzz('mid');
}

/* ---------- contre-la-montre ---------- */
function renderRushStart() {
  if (save.rush.day !== dayStr()) save.rush = Object.assign(save.rush, { day: dayStr(), dayBest: 0, dayCoins: 0 });
  const left = CONFIG.rush.dayCap - save.rush.dayCoins;
  show('rushstart', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Contre-la-montre<small>${CONFIG.rush.time} secondes</small></div></header>
    <div class="scroll" style="display:flex;flex-direction:column;justify-content:center;gap:18px;padding:0 4px">
      <p class="note">Résous le plus d'énigmes possible en ${CONFIG.rush.time} secondes. Une erreur coûte ${CONFIG.rush.penalty} secondes. Les énigmes deviennent plus dures à chaque bonne réponse.</p>
      <div class="gains" style="justify-content:flex-start"><span>${ico('medal')} Record : ${save.rush.best}</span><span>Aujourd'hui : ${save.rush.dayBest}</span></div>
      <p class="muted">${left > 0 ? `Encore ${left} jetons à gagner aujourd'hui (${CONFIG.rush.coinsPer} par point).` : 'Tu as gagné tous les jetons du jour. Tu peux encore battre ton record.'}</p>
      <button class="btn" data-act="rushgo">Commencer</button></div></div>`);
}
function rushGo() {
  rush = { score: 0, miss: 0, seed: Math.floor(Math.random() * 1e9), left: CONFIG.rush.time, step: 0 };
  rushNext();
  let last = performance.now();
  timer = setInterval(() => {
    const now = performance.now(); if (!document.hidden) rush.left -= (now - last) / 1000; last = now;
    const bar = $('#tbar'), sec = $('#rsec'); if (!bar) return;
    bar.style.width = Math.max(0, rush.left / CONFIG.rush.time * 100) + '%'; bar.classList.toggle('low', rush.left < 10);
    if (sec) sec.textContent = Math.max(0, Math.ceil(rush.left));
    if (rush.left <= 0) { stopTimer(); rushEnd(); }
  }, 100);
}
function rushNext() {
  const d = Math.min(8, Math.floor(rush.score / 2));
  const def = N.generate(N.rng(rush.seed + rush.score * 977 + rush.miss * 131), d, { quick: true });
  cur = { def, mode: { kind: 'rush' }, stage: 0, input: '', prefix: '', errors: 0, done: false };
  screen = 'rush';
  app.innerHTML = `<div class="screen">
    <header class="bar"><button class="icon" data-act="rush-quit" aria-label="Arrêter">${ico('close')}</button><div class="ttl">Score ${rush.score}<small><span id="rsec">${Math.ceil(rush.left)}</span> secondes</small></div></header>
    <div class="timer"><i id="tbar" style="width:${rush.left / CONFIG.rush.time * 100}%"></i></div>
    <div class="panel"><p class="q">${def.q}</p><div class="viz">${drawViz(def.viz)}</div></div>
    ${keys(def.viz.type === 'signs', { noHelp: true })}</div>`;
  showAnswer();
}
function rushOk() { rush.score++; rush.step++; sfx('ok', rush.step); buzz('light'); rushNext(); }
function rushWrong() {
  rush.miss++; rush.step = 0; rush.left -= CONFIG.rush.penalty; sfx('err'); buzz('bad');
  toast(`C'était ${cur.def.answer}. ${CONFIG.rush.penalty} secondes en moins`); shake(); rushNext();
}
function rushEnd() {
  if (!rush) return;
  stopTimer(); const sc = rush.score; rush = null; cur = null;
  const r = save.rush; if (r.day !== dayStr()) Object.assign(r, { day: dayStr(), dayBest: 0, dayCoins: 0 });
  const rec = sc > r.best; if (rec) r.best = sc; r.dayBest = Math.max(r.dayBest, sc);
  const coins = Math.max(0, Math.min(sc * CONFIG.rush.coinsPer, CONFIG.rush.dayCap - r.dayCoins)); r.dayCoins += coins; save.coins += coins;
  addXP(sc * 5); quest('rush', sc); if (sc >= 15) award('r15'); persist();
  renderRushStart();
  overlay(`<div class="sheet"><h2>${rec && sc ? 'Nouveau record' : 'Temps écoulé'}</h2><div class="big">${sc}</div>
    <p style="text-align:center">${sc > 1 ? 'énigmes résolues' : 'énigme résolue'}</p>
    <div class="gains"><span>${coin('+' + coins)}</span><span>+${sc * 5} XP</span><span>${ico('medal')} ${r.best}</span></div>
    <button class="btn" data-act="rushgo">Rejouer</button><button class="btn2" data-act="home">Accueil</button></div>`);
  sfx(rec && sc ? 'big' : 'win');
}

/* ---------- quêtes ---------- */
function renderQuests() {
  ensureQuests();
  const list = save.quests.list.map(s => {
    const q = QDEF[s.id], done = s.prog >= q.n;
    return `<div class="quest ${s.claimed ? 'done' : ''}"><div class="tx"><b>${q.t}</b><span class="bar2"><i style="width:${s.prog / q.n * 100}%"></i></span><span class="muted">${s.prog} sur ${q.n}</span></div>
      ${s.claimed ? `<span class="stat">${ico('check')} Fait</span>` : `<button class="btn2" data-act="qclaim" data-id="${s.id}" ${done ? '' : 'disabled'}>${coin(q.r)}</button>`}</div>`;
  }).join('');
  const all = save.quests.list.every(s => s.claimed);
  show('quests', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Quêtes du jour<small>De nouvelles quêtes chaque jour</small></div><span class="stat">${coin(save.coins)}</span></header>
    <div class="scroll">${list}
    <div class="quest ${save.quests.bonus ? 'done' : ''}"><div class="tx"><b>Bonus : finis les 3 quêtes</b></div>${save.quests.bonus ? `<span class="stat">${ico('check')} Fait</span>` : `<button class="btn2" data-act="qbonus" ${all ? '' : 'disabled'}>${coin(CONFIG.questBonus)}</button>`}</div>
    </div></div>`);
}
function claimQuest(id) {
  const s = save.quests.list.find(x => x.id === id), q = QDEF[id]; if (!s || s.claimed || s.prog < q.n) return;
  s.claimed = true; save.coins += q.r; addXP(30); persist(); sfx('coin'); buzz('mid'); renderQuests();
}
function claimBonus() {
  if (save.quests.bonus || !save.quests.list.every(s => s.claimed)) return;
  save.quests.bonus = true; save.coins += CONFIG.questBonus; addXP(30); persist(); sfx('big'); renderQuests();
}

/* ---------- boutique ---------- */
const chestOf = (kind, id) => CONFIG.chests.findIndex(c => c[kind] === id);
function renderShop() {
  const tabs = ['Thèmes', 'Cases', 'Objets'].map((t, j) => `<button class="${tab === j ? 'on' : ''}" data-act="tab" data-j="${j}">${t}</button>`).join('');
  const btnFor = (owned, on, price, kind, id) => owned
    ? (on ? `<span class="stat">${ico('check')} Choisi</span>` : `<button class="btn2" data-act="equip" data-k="${kind}" data-id="${id}">Choisir</button>`)
    : price ? `<button class="btn2" data-act="buy" data-k="${kind}" data-id="${id}" ${save.coins >= price ? '' : 'disabled'}>${coin(price)}</button>`
      : `<small>${ico('lock')} Coffre du monde ${chestOf(kind, id) + 1}</small>`;
  const demo = { fin: '', arrondi: 'border-radius:50%', nu: 'border-color:transparent;border-bottom-color:var(--line);border-radius:0', plein: 'background:var(--keyhi)', contraste: 'background:var(--ink);color:var(--bg);border-color:var(--ink)' };
  let items = '';
  if (tab === 0) items = CONFIG.themes.map(t => { const o = save.themes.includes(t.id); return `<div class="item ${save.theme === t.id ? 'on' : ''}"><span class="swatch" style="background:${t.v.bg};color:${t.v.ink}">5 + 5</span><b>${t.n}</b>${btnFor(o, save.theme === t.id, CONFIG.shop[t.id], 'theme', t.id)}</div>`; }).join('');
  if (tab === 1) items = CONFIG.tiles.map(t => { const o = save.tiles.includes(t.id); return `<div class="item ${save.tile === t.id ? 'on' : ''}"><span class="swatch" style="border:0"><span class="cell" style="width:44px;font-size:22px;${demo[t.id]}">7</span></span><b>${t.n}</b>${btnFor(o, save.tile === t.id, CONFIG.shop[t.id], 'tile', t.id)}</div>`; }).join('');
  if (tab === 2) items = `<div class="item"><span class="swatch">${ico('snow')}</span><b>Gel de série</b><small>Protège ta série si tu manques un jour. Tu en as ${save.freeze} sur 2.</small><button class="btn2" data-act="buy" data-k="freeze" data-id="freeze" ${save.coins >= CONFIG.shop.freeze && save.freeze < 2 ? '' : 'disabled'}>${coin(CONFIG.shop.freeze)}</button></div>`;
  show('shop', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Boutique</div><span class="stat">${coin(save.coins)}</span></header>
    <div class="tabs">${tabs}</div><div class="scroll"><div class="shop">${items}</div></div></div>`, { still: true });
}
function buy(kind, id) {
  const price = CONFIG.shop[id]; if (!price || save.coins < price) return;
  if (kind === 'freeze') { if (save.freeze >= 2) return; save.freeze++; }
  else if (kind === 'theme') { if (save.themes.includes(id)) return; save.themes.push(id); save.theme = id; }
  else if (kind === 'tile') { if (save.tiles.includes(id)) return; save.tiles.push(id); save.tile = id; }
  save.coins -= price; persist(); applyTheme(); sfx('coin'); buzz('mid'); renderShop();
}
function equip(kind, id) { if (kind === 'theme') save.theme = id; else save.tile = id; persist(); applyTheme(); renderShop(); }

/* ---------- collection ---------- */
function renderColl() {
  const tabs = ['Fiches', 'Badges'].map((t, j) => `<button class="${tab === j ? 'on' : ''}" data-act="tab" data-j="${j}">${t}</button>`).join('');
  const body = tab === 0
    ? `<div class="facts">${CONFIG.facts.map((f, w) => { const o = save.images.includes(w); return `<div class="fact ${o ? '' : 'off'}">${I.emblem(w)}<b>${o ? f.n : `Monde ${w + 1}`}</b><p>${o ? f.d : 'Ouvre le coffre de ce monde pour découvrir cette fiche.'}</p></div>`; }).join('')}</div>`
    : `<div class="badges">${CONFIG.badges.map(b => `<div class="bdg ${save.badges.includes(b.id) ? '' : 'off'}"><i>${ico(b.i)}</i><b>${b.n}</b><small>${b.d}</small></div>`).join('')}</div>
       <p class="ver">Meilleur combo : ${save.bestCombo}. Médailles de vitesse : ${save.fast.filter(Boolean).length}.</p>`;
  show('coll', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Collection<small>${save.images.length} fiches sur 10, ${save.badges.length} badges sur ${CONFIG.badges.length}</small></div></header>
    <div class="tabs">${tabs}</div><div class="scroll">${body}</div></div>`, { still: true });
}

/* ---------- réglages, accueil du joueur ---------- */
let appVersion = 'web';
function renderSettings() {
  show('settings', `<div class="screen">
    <header class="bar">${back()}<div class="ttl">Réglages</div></header>
    <div class="scroll"><div class="set">
      <h3>Son</h3>
      <div class="vol">${ico(save.vol ? 'sound' : 'mute')}<input type="range" min="0" max="100" step="10" value="${save.vol}" id="vol" aria-label="Volume"><span>${save.vol}</span></div>
      <button class="rowb" data-act="toggle-vibe">${ico('vibrate')}<span class="tx"><b>Vibrations</b><span>${save.vibe ? 'Activées' : 'Désactivées'}</span></span></button>
      <h3>Apparence</h3>
      ${rowb('shop', 'palette', 'Thèmes et cases', 'Dans la boutique')}
      <h3>Aide</h3>
      ${rowb('intro', 'help', 'Comment jouer', 'Les règles en bref')}
      <button class="rowb" data-act="reset">${ico('trash')}<span class="tx"><b class="c-bad">Tout recommencer</b><span>Efface toute la progression</span></span></button>
      <p class="ver">Numéria, version ${appVersion}. Gels de série : ${save.freeze} sur 2.</p>
    </div></div></div>`);
  const v = $('#vol');
  v.addEventListener('input', () => { save.vol = +v.value; v.nextElementSibling.textContent = v.value; });
  v.addEventListener('change', () => { persist(); sfx('ok', 4); renderSettings(); });
}
function showIntro() {
  overlay(`<div class="sheet"><h2>Bienvenue</h2>
    <p>Trouve le nombre qui manque, tape-le, puis valide.</p>
    <p>Tu as droit à <b>3 erreurs</b> par niveau. Sans erreur et sans aide, c'est 3 étoiles.</p>
    <p>Les étoiles ouvrent les mondes. Les <b>jetons</b> paient les aides et la boutique.</p>
    <p>Chaque jour : une équation mystère, trois quêtes et une récompense.</p>
    <button class="btn" data-act="intro-ok">Commencer</button></div>`);
}

/* ---------- mise à jour ---------- */
let updChecked = false, updInfo = null;
async function checkUpdate() {
  if (updInfo) return showUpd();
  if (updChecked || !AppP) return; updChecked = true;
  try {
    const info = await AppP.getInfo(); appVersion = info.version || appVersion;
    const local = parseInt(info.build, 10) || 0;
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 6000);
    const r = await fetch(`https://api.github.com/repos/${CONFIG.repo}/releases/latest`, { signal: ctl.signal });
    const j = await r.json(); const m = /1\.(\d+)/.exec(j.name || ''); const remote = m ? +m[1] : 0;
    if (remote > local) { updInfo = '1.' + remote; showUpd(); }
  } catch (e) {}
}
function showUpd() { const b = $('#update'); if (b && updInfo) b.innerHTML = `<a class="upd" href="${CONFIG.apk}">${ico('download')}<span>Nouvelle version ${updInfo}<small>Touche ici pour la télécharger, puis installe-la</small></span></a>`; }

/* ======================= TOUCHES ======================= */
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const act = b.dataset.act, w = b.dataset.w === '' || b.dataset.w === undefined ? null : +b.dataset.w;
  if (act === 'key' || act === 'eqk' || act === 'xkey') buzz('light');
  switch (act) {
    case 'home': renderHome(); break;
    case 'continue': { const i = nextLevel(); if (i >= 0 && levelOpen(i)) renderMap(LV[i].w); else { renderWorlds(); if (i >= 0) toast('Rejoue des niveaux pour gagner plus d\'étoiles'); } break; }
    case 'worlds': renderWorlds(); break;
    case 'map': renderMap(w ?? (cur && cur.def && cur.def.w) ?? curWorld); break;
    case 'open': startLevel(+b.dataset.i); break;
    case 'next': startLevel(cur.mode.i + 1); break;
    case 'retry': startLevel(cur.mode.i); break;
    case 'key': key(b.dataset.v); break;
    case 'clr': clr(); break;
    case 'ok': check(); break;
    case 'help': help(); break;
    case 'buy-hint': buyHint(); break;
    case 'buy-reveal': buyReveal(); break;
    case 'chest': chest(w); break;
    case 'chest-open': chestOpen(w, b); break;
    case 'locked': toast(`${ico('lock')} ${b.dataset.msg || 'Pas encore ouvert'}`); buzz('light'); break;
    case 'cal-claim': claimCalendar(b); break;
    case 'eq': eqIn = ''; renderEq(); break;
    case 'eq-help': eqHelp(); break;
    case 'eqk': eqKey(b.dataset.v); break;
    case 'eqdel': eqDel(); break;
    case 'eqok': eqSubmit(); break;
    case 'eq-share': eqShare(); break;
    case 'crossmenu': renderCrossMenu(); break;
    case 'cross': startCross(+b.dataset.lv); break;
    case 'xsel': if (xs && !xs.done) { xs.sel = b.dataset.k; renderCross(); } break;
    case 'xkey': xKey(b.dataset.v); break;
    case 'xdel': xDel(); break;
    case 'xok': xCheck(); break;
    case 'rushstart': renderRushStart(); break;
    case 'rushgo': rushGo(); break;
    case 'rush-quit': if (rush) { rush.left = 0; stopTimer(); rushEnd(); } break;
    case 'quests': renderQuests(); break;
    case 'qclaim': claimQuest(b.dataset.id); break;
    case 'qbonus': claimBonus(); break;
    case 'shop': tab = 0; renderShop(); break;
    case 'coll': tab = 0; renderColl(); break;
    case 'tab': tab = +b.dataset.j; screen === 'shop' ? renderShop() : renderColl(); break;
    case 'buy': {
      const k = b.dataset.k, id = b.dataset.id, name = k === 'freeze' ? 'un gel de série' : k === 'theme' ? `le thème ${CONFIG.themes.find(t => t.id === id).n}` : `les cases ${CONFIG.tiles.find(t => t.id === id).n}`;
      overlay(`<div class="sheet"><h2>Acheter ?</h2><p style="text-align:center">Acheter ${name} pour ${CONFIG.shop[id]} jetons ?</p><button class="btn" data-act="buy-yes" data-k="${k}" data-id="${id}">Acheter</button><button class="btn2" data-act="close">Annuler</button></div>`);
      break;
    }
    case 'buy-yes': b.closest('.overlay').remove(); buy(b.dataset.k, b.dataset.id); break;
    case 'equip': equip(b.dataset.k, b.dataset.id); break;
    case 'settings': renderSettings(); break;
    case 'toggle-vibe': save.vibe = !save.vibe; persist(); renderSettings(); break;
    case 'intro': showIntro(); break;
    case 'intro-ok': save.intro = true; persist(); b.closest('.overlay').remove(); if (screen === 'home') checkCalendar(); break;
    case 'close': b.closest('.overlay').remove(); break;
    case 'reset': overlay(`<div class="sheet"><h2>Tout recommencer ?</h2><p>Étoiles, jetons, collection et série seront effacés.</p><button class="btn" data-act="reset-yes" style="background:var(--bad);color:#fff">Oui, tout effacer</button><button class="btn2" data-act="close">Non</button></div>`); break;
    case 'reset-yes': save = fresh(); save.intro = true; persist(); applyTheme(); renderHome(); break;
  }
});
document.addEventListener('keydown', e => {
  if (screen === 'eq') { if (/^[0-9]$/.test(e.key)) eqKey(e.key); else if ({ '+': 1, '-': 1, '*': 1, '/': 1, '=': 1 }[e.key]) eqKey({ '+': '+', '-': '−', '*': '×', '/': '÷', '=': '=' }[e.key]); else if (e.key === 'Backspace') eqDel(); else if (e.key === 'Enter') eqSubmit(); return; }
  if (screen === 'cross') { if (/^[0-9]$/.test(e.key)) xKey(e.key); else if (e.key === 'Backspace') xDel(); else if (e.key === 'Enter') xCheck(); return; }
  if (!cur || cur.done) return;
  if (isSigns()) { const m = { '+': '+', '-': '−', '*': '×', 'x': '×', '/': '÷' }[e.key]; if (m) key(m); }
  else if (/^[0-9]$/.test(e.key)) key(e.key);
  if (e.key === 'Backspace') del(); else if (e.key === 'Enter') check();
});
// bouton « retour » d'Android
if (AppP) quiet(AppP.addListener('backButton', () => {
  const ov = app.querySelector('.overlay');
  if (ov && !ov.querySelector('[data-act=chest-open],[data-act=cal-claim]') && screen !== 'level') { ov.remove(); return; }
  if (screen === 'level') renderMap(cur.def.w);
  else if (screen === 'rush') { rush.left = 0; stopTimer(); rushEnd(); }
  else if (screen === 'cross') renderCrossMenu();
  else if (screen === 'map') renderWorlds();
  else if (screen !== 'home') renderHome();
  else quiet(AppP.exitApp());
}));

/* ======================= DÉMARRAGE ======================= */
if ('serviceWorker' in navigator && location.protocol === 'https:' && !native) navigator.serviceWorker.register('sw.js').catch(() => {});
applyTheme();
renderHome();
window.__numeria = { LV, CONFIG, get save() { return save; }, get cur() { return cur; }, get xs() { return xs; }, get rush() { return rush; }, renderHome, startLevel, eqAnswer, persist };
}
