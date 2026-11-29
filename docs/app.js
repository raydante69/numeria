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
  coinsPerStars: [0, 4, 8, 12],         // bons points selon les étoiles (× 2 pour un boss)
  xpPerStar: 10,
  fastBonus: 5,                         // bons points pour une médaille de vitesse
  par: [25, 40, 40, 50, 0, 30, 40, 45, 50, 60], // secondes pour la médaille, par monde (boss : × 3)
  hintPrice: 50, hintStep: 25,          // prix d'un indice : +25 à chaque aide achetée le même jour
  revealFactor: 2,                      // « premier chiffre » = 2 × le prix de l'indice
  calendar: [10, 15, 20, 25, 30, 40, 80],
  questBonus: 30,
  eqRewards: [60, 50, 40, 30, 25, 20],
  rush: { time: 60, penalty: 5, coinsPer: 2, dayCap: 40 },
  levelUpCoins: 40,                     // bons points à chaque nouveau niveau du joueur
  maxDigits: 6,
  symColors: { '▲': '#1E9E8F', '●': '#F27C2B', '■': '#7B5CE0', '★': '#E5A800', '◆': '#E0457B' },
  themes: [
    { id: 'cahier', n: 'Cahier', v: { paper: '#FAFBF7', line: '#DCE6F5', line2: '#BDD0EE', margin: '#EE8A8A', ink: '#1D2B64', ink2: '#6470A0', tile: '#FFFFFF', grid: '32px' } },
    { id: 'ardoise', n: 'Ardoise', v: { paper: '#253731', line: 'rgba(255,255,255,.05)', line2: 'rgba(255,255,255,.1)', margin: 'transparent', ink: '#F3F1E7', ink2: '#A9BCB2', tile: '#2F443D', grid: '32px' } },
    { id: 'plan', n: 'Plan', v: { paper: '#1D4E89', line: 'rgba(255,255,255,.08)', line2: 'rgba(255,255,255,.17)', margin: 'transparent', ink: '#FFFFFF', ink2: '#B7CBE6', tile: '#245A9B', grid: '24px' } },
    { id: 'kraft', n: 'Kraft', v: { paper: '#DCC6A2', line: 'rgba(90,60,25,.1)', line2: 'rgba(90,60,25,.2)', margin: '#B5523B', ink: '#3A2717', ink2: '#7A5F44', tile: '#EEE0C6', grid: '32px' } },
    { id: 'nuit', n: 'Nuit', v: { paper: '#16152E', line: 'rgba(255,255,255,.04)', line2: 'rgba(255,255,255,.08)', margin: 'transparent', ink: '#F1F0FF', ink2: '#A3A2C7', tile: '#232147', grid: '32px' } },
    { id: 'menthe', n: 'Menthe', v: { paper: '#F1F9F4', line: '#D2EBDD', line2: '#B2DCC4', margin: '#F09A8A', ink: '#12443A', ink2: '#5C8478', tile: '#FFFFFF', grid: '32px' } },
    { id: 'rose', n: 'Rose', v: { paper: '#FFF3F5', line: '#F6D7DE', line2: '#EDB9C5', margin: '#C9507A', ink: '#4A1630', ink2: '#94607A', tile: '#FFFFFF', grid: '32px' } },
    { id: 'or', n: 'Or', v: { paper: '#FFF8E6', line: '#F2E3B8', line2: '#E6CF8A', margin: '#C9961A', ink: '#3B2C05', ink2: '#8A7440', tile: '#FFFFFF', grid: '32px' } }
  ],
  tiles: [
    { id: 'etiquette', n: 'Étiquette' }, { id: 'gommette', n: 'Gommette' }, { id: 'craie', n: 'Craie' },
    { id: 'bonbon', n: 'Bonbon' }, { id: 'neon', n: 'Néon' }
  ],
  shop: { nuit: 500, rose: 700, bonbon: 600, freeze: 300 },
  // contenu des coffres, un par monde (tous différents)
  chests: [
    { coins: 80, theme: 'plan' }, { coins: 80, tile: 'gommette' }, { coins: 100, freeze: 1 }, { coins: 100, theme: 'kraft' },
    { coins: 120, tile: 'craie' }, { coins: 250 }, { coins: 150, theme: 'menthe' }, { coins: 150, tile: 'neon' },
    { coins: 200, freeze: 1 }, { coins: 250, theme: 'or' }
  ],
  images: [
    { n: 'La suite de Fibonacci', d: '1, 1, 2, 3, 5, 8… Chaque nombre est la somme des deux d\'avant.' },
    { n: 'L\'inconnue', d: 'En algèbre, une lettre comme x remplace un nombre caché, comme tes formes.' },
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
    { id: 'b1', i: 'play', c: '#1E9E8F', n: 'Premier pas', d: 'Finir le niveau 1' },
    { id: 'p3', i: 'star', c: '#F2B705', n: 'Sans faute', d: '3 étoiles à un niveau' },
    { id: 'c5', i: 'flame', c: '#F0642E', n: 'En feu', d: 'Combo de 5' },
    { id: 'c10', i: 'flame', c: '#E0393E', n: 'Inarrêtable', d: 'Combo de 10' },
    { id: 'f1', i: 'bolt', c: '#2D7FE0', n: 'Éclair', d: '1 médaille de vitesse' },
    { id: 'f10', i: 'bolt', c: '#7B5CE0', n: 'Foudre', d: '10 médailles de vitesse' },
    { id: 'eq1', i: 'mystery', c: '#2FA572', n: 'Détective', d: 'Trouver une équation mystère' },
    { id: 'eq3', i: 'mystery', c: '#B23FD9', n: 'Devin', d: 'Équation trouvée en 3 essais' },
    { id: 'x1', i: 'grid', c: '#2D7FE0', n: 'Croisé', d: 'Finir un mot croisé' },
    { id: 'x10', i: 'grid', c: '#C9961A', n: 'Mordu', d: 'Finir 10 mots croisés' },
    { id: 'r15', i: 'timer', c: '#E0457B', n: 'Rapide', d: '15 points au contre-la-montre' },
    { id: 's7', i: 'calendar', c: '#F27C2B', n: 'Une semaine', d: 'Venir 7 jours de suite' },
    { id: 's30', i: 'calendar', c: '#E0393E', n: 'Un mois', d: 'Venir 30 jours de suite' },
    { id: 'w5', i: 'map', c: '#5F7591', n: 'À mi-chemin', d: 'Finir le monde 5' },
    { id: 'w10', i: 'crown', c: '#C9961A', n: 'Grand maître', d: 'Finir le monde 10' }
  ],
  titles: [{ l: 1, n: 'Débutant' }, { l: 3, n: 'Apprenti' }, { l: 5, n: 'Calculateur' }, { l: 8, n: 'Logicien' }, { l: 11, n: 'Stratège' }, { l: 15, n: 'Expert' }, { l: 20, n: 'Virtuose' }, { l: 26, n: 'Génie' }, { l: 33, n: 'Grand maître' }],
  quests: [
    { id: 'lv3', t: 'Finis 3 niveaux', n: 3, ev: 'level', r: 20 },
    { id: 'perf2', t: 'Fais 2 niveaux sans faute', n: 2, ev: 'perfect', r: 25 },
    { id: 'combo3', t: 'Fais un combo de 3', n: 3, ev: 'combo', r: 30, max: true },
    { id: 'eq', t: 'Trouve l\'équation mystère', n: 1, ev: 'eq', r: 20 },
    { id: 'cross', t: 'Finis un mot croisé', n: 1, ev: 'cross', r: 25, need: 'cross' },
    { id: 'rush', t: 'Marque 8 points au contre-la-montre', n: 8, ev: 'rush', r: 30, max: true, need: 'rush' },
    { id: 'fast', t: 'Gagne une médaille de vitesse', n: 1, ev: 'fast', r: 25 },
    { id: 'nohint', t: 'Finis 3 niveaux sans aide', n: 3, ev: 'nohint', r: 20 },
    { id: 'boss', t: 'Bats un boss', n: 1, ev: 'boss', r: 35 }
  ]
};

/* ======================= DONNÉES ======================= */
const W = N.WORLDS;
const LV = [];
W.forEach((w, wi) => w.levels.forEach((L, k) => LV.push(Object.assign({}, L, { w: wi, k, i: LV.length }))));
const $ = s => document.querySelector(s);
const app = $('#app');
const dayStr = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const dateFR = () => new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
const daySeed = () => +dayStr().replace(/-/g, '');

function fresh() {
  return { v: 3, best: [], fast: [], failed: {}, coins: 100, xp: 0, vol: 60, vibe: true, themes: ['cahier', 'ardoise'], tiles: ['etiquette'], theme: 'cahier', tile: 'etiquette', freeze: 0,
    streak: { n: 0, last: '' }, cal: { day: 0, last: '' }, quests: { date: '', list: [], bonus: false },
    eq: { date: '', guesses: [], done: false, win: false, played: 0, wins: 0 }, cross: { solved: [0, 0, 0, 0] },
    rush: { best: 0, day: '', dayBest: 0, dayCoins: 0 }, chests: [], images: [], badges: [], combo: 0, bestCombo: 0, intro: false, eqIntro: false };
}
function grantChest(s, w, withCoins) {
  const c = CONFIG.chests[w]; const got = [];
  if (withCoins) { s.coins += c.coins; got.push(`${ico('point', 'c-world')} +${c.coins} bons points`); }
  if (c.theme && !s.themes.includes(c.theme)) { s.themes.push(c.theme); got.push(`${ico('palette')} Thème ${CONFIG.themes.find(t => t.id === c.theme).n}`); }
  if (c.tile && !s.tiles.includes(c.tile)) { s.tiles.push(c.tile); got.push(`${ico('tile')} Tuiles ${CONFIG.tiles.find(t => t.id === c.tile).n}`); }
  if (c.freeze && withCoins) { s.freeze = Math.min(2, s.freeze + c.freeze); got.push(`${ico('snow')} 1 gel de série`); }
  if (!s.images.includes(w)) s.images.push(w);
  return got;
}
function load() {
  let s = null; try { s = JSON.parse(localStorage.getItem(CONFIG.storageKey)); } catch (e) {}
  const f = fresh(); if (!s || typeof s !== 'object') return f;
  if (s.v === 3) return Object.assign(f, s);
  // ancienne version : on garde les étoiles, la série et les coffres
  f.best = Array.isArray(s.best) ? s.best : [];
  f.intro = true;
  f.coins = 100 + Math.min(s.hints || 0, 5) * 40;
  f.xp = f.best.reduce((a, b) => a + (b || 0), 0) * CONFIG.xpPerStar;
  f.chests = Array.isArray(s.chests) ? s.chests.slice() : [];
  f.chests.forEach(w => grantChest(f, w, false));
  f.badges = (s.badges || []).filter(id => CONFIG.badges.some(b => b.id === id));
  if (s.streak) f.streak = { n: s.streak.n || 0, last: s.streak.last || '' };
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
    if (Haptics) { quiet(kind === 'bad' ? Haptics.vibrate({ duration: 90 }) : Haptics.impact({ style: kind === 'big' ? 'HEAVY' : kind === 'mid' ? 'MEDIUM' : 'LIGHT' })); return; }
    if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? 90 : kind === 'big' ? 50 : kind === 'mid' ? 25 : 10);
  } catch (e) {}
}

/* ======================= SONS : rares, doux, jamais deux fois pareils ======================= */
let actx, master;
const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093];
function tone(f, t, d, vol, glide) {
  const s = actx.currentTime + t, g = actx.createGain(), o = actx.createOscillator(), o2 = actx.createOscillator(), g2 = actx.createGain();
  o.type = o2.type = 'sine';
  o.frequency.setValueAtTime(f, s); if (glide) o.frequency.exponentialRampToValueAtTime(glide, s + d);
  o2.frequency.setValueAtTime(f * 2.01, s); g2.gain.value = .18;
  g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + .008); g.gain.exponentialRampToValueAtTime(.0001, s + d);
  o.connect(g); o2.connect(g2).connect(g); g.connect(master);
  o.start(s); o2.start(s); o.stop(s + d + .05); o2.stop(s + d + .05);
}
function sfx(kind, step = 0) {
  if (!save.vol) return;
  try {
    if (!actx) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000;
      master = actx.createGain(); master.connect(lp).connect(actx.destination);
    }
    if (actx.state === 'suspended') actx.resume();
    master.gain.value = save.vol / 100;
    const det = 1 + (Math.random() - .5) * .012, v = .85 + Math.random() * .3;
    if (kind === 'ok') { const f = SCALE[Math.min(step, SCALE.length - 1)] * det; tone(f, 0, .38, .07 * v); tone(f * 1.5, .05, .3, .025 * v); }
    else if (kind === 'win') {
      const shapes = [[0, 2, 4], [0, 3, 5], [1, 3, 5], [0, 2, 5], [2, 4, 7]];
      const sh = shapes[Math.floor(Math.random() * shapes.length)], up = Math.min(step, 3);
      sh.forEach((n, i) => tone(SCALE[n + up] * det, i * .09, .55, .055 * v));
    }
    else if (kind === 'err') tone(190 * det, 0, .2, .08, 120);
    else if (kind === 'big') { [0, 2, 4, 5, 7].forEach((n, i) => tone(SCALE[n], i * .08, .7, .05)); tone(SCALE[2] / 2, .42, 1.1, .035); }
    else if (kind === 'tick') tone(1500, 0, .05, .018);
    else if (kind === 'coin') { tone(SCALE[7] * det, 0, .14, .035); tone(SCALE[9] * det, .05, .22, .03); }
  } catch (e) {}
}

/* ======================= EFFETS ======================= */
function confetti(n = 40) {
  const fx = $('#fx'); const cs = getComputedStyle(document.documentElement);
  const cols = [cs.getPropertyValue('--world'), '#F2B705', '#E0393E', '#2D7FE0', '#2FA572', '#FFE45C'];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i'); d.className = 'cf';
    d.style.left = (50 + (Math.random() - .5) * 16) + '%'; d.style.background = cols[i % cols.length];
    if (i % 3 === 0) d.style.borderRadius = '50%';
    d.style.setProperty('--dx', ((Math.random() - .5) * 520) + 'px'); d.style.setProperty('--dy', (-180 - Math.random() * 320) + 'px');
    d.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg'); d.style.animationDelay = (Math.random() * .12) + 's';
    fx.appendChild(d); setTimeout(() => d.remove(), 1800);
  }
}
function shake() { const s = $('.screen'); if (!s) return; s.classList.remove('shake', 'enter'); void s.offsetWidth; s.classList.add('shake'); }
const tq = []; let tBusy = false;
function toast(html) { tq.push(html); if (!tBusy) nextToast(); }
function nextToast() {
  const m = tq.shift(); if (!m) { tBusy = false; return; }
  tBusy = true; const el = $('#toast'); el.innerHTML = m; el.classList.add('on');
  setTimeout(() => { el.classList.remove('on'); setTimeout(nextToast, 300); }, tq.length ? 1300 : 1800);
}

/* ======================= THÈME ======================= */
function applyTheme() {
  const t = CONFIG.themes.find(x => x.id === save.theme) || CONFIG.themes[0];
  const r = document.documentElement.style;
  Object.entries(t.v).forEach(([k, v]) => r.setProperty('--' + k, v));
  document.body.dataset.tile = save.tile;
  const m = $('meta[name=theme-color]'); if (m) m.content = t.v.paper;
}
const setColor = c => document.documentElement.style.setProperty('--world', c);

/* ======================= ÉCONOMIE ======================= */
function lvlInfo(xp) { let L = 1, need = 100, x = xp; while (x >= need) { x -= need; L++; need = 100 + 60 * (L - 1); } return { L, cur: x, need }; }
const titleOf = L => CONFIG.titles.filter(t => L >= t.l).pop().n;
function addXP(n) {
  const before = lvlInfo(save.xp).L; save.xp += n; const after = lvlInfo(save.xp).L;
  if (after > before) {
    const c = CONFIG.levelUpCoins; save.coins += c;
    toast(`${ico('user')} Niveau ${after} : ${titleOf(after)}, +${c} bons points`); setTimeout(() => sfx('big'), 400);
  }
}
function award(id) {
  if (save.badges.includes(id)) return;
  const b = CONFIG.badges.find(x => x.id === id); if (!b) return;
  save.badges.push(id); toast(`${ico(b.i)} Nouveau badge : ${b.n}`);
}
const QDEF = Object.fromEntries(CONFIG.quests.map(q => [q.id, q]));
function ensureQuests() {
  const t = dayStr(); if (save.quests.date === t) return;
  const r = N.rng(daySeed() + 17);
  const pool = CONFIG.quests.filter(q => !q.need || (q.need === 'cross' ? crossOpen() : rushOpen()));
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
    if (before < q.n && s.prog >= q.n) toast(`${ico('list')} Quête réussie : ${q.t}`);
  }
}
const questsReady = () => { ensureQuests(); return save.quests.list.filter(s => !s.claimed && s.prog >= QDEF[s.id].n).length; };

/* ======================= ÉCRANS ======================= */
let screen = 'home', cur = null, timer = null, curWorld = 0, rush = null, eqIn = '', xs = null, tab = 0;
function show(name, html, opts = {}) {
  stopTimer(); screen = name; app.innerHTML = html;
  if (tq.length > 2) tq.splice(0, tq.length - 2); // pas de vieilles bulles en retard
  const s = app.querySelector('.screen'); if (s && !opts.still) s.classList.add('enter');
}
const starRow = (n, fast) => [1, 2, 3].map(k => ico('star', k <= n ? '' : 'off')).join('') + (fast ? ico('bolt', 'fast') : '');
const pts = n => `${ico('point', 'c-world')} ${n}`;
function nextLevel() { return LV.findIndex(L => !best(L.i)); }
const mark = `<svg class="mark" viewBox="0 0 80 80" aria-hidden="true"><rect x="6" y="6" width="68" height="68" rx="14" fill="var(--tile)" stroke="var(--ink)" stroke-width="3"/><path d="M6 31h68M6 51h68" stroke="var(--line2)" stroke-width="2"/><path d="M19 7.5v65" stroke="var(--margin)" stroke-width="2"/><rect x="25" y="20" width="40" height="40" rx="7" fill="#FFE45C" stroke="var(--ink)" stroke-width="2.5" transform="rotate(-7 45 40)"/><text x="45" y="53" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="36" fill="#1D2B64">?</text></svg>`;

/* ---------- accueil ---------- */
function renderHome() {
  cur = null; rush = null;
  ensureQuests();
  const ni = nextLevel(), nl = ni < 0 ? null : LV[ni];
  const w = nl ? nl.w : 9; setColor(W[w].color);
  const li = lvlInfo(save.xp);
  const eqDone = save.eq.date === dayStr() && save.eq.done;
  const qr = questsReady(), qd = save.quests.list.filter(s => s.claimed).length;
  const advTitle = nl ? `Monde ${w + 1} : ${W[w].name}` : 'Tous les mondes sont finis';
  const advSub = !nl ? 'Va chercher les 3 étoiles partout' : levelOpen(ni) ? (nl.boss ? 'Le boss t\'attend' : `Niveau ${nl.k + 1} sur 10`) : 'Il te faut plus d\'étoiles';
  show('home', `<div class="screen">
    <div class="top">
      <span class="lvlchip"><i>${li.L}</i><span>${titleOf(li.L)}<span class="xpb"><u style="width:${li.cur / li.need * 100}%"></u></span></span></span>
      <span class="sp"></span>
      <span class="chip" aria-label="Bons points">${pts(save.coins)}</span>
      <span class="chip" aria-label="Série de jours">${ico('flame', 'c-fire')} ${save.streak.n}</span>
      <button class="btn2 round" data-act="settings" aria-label="Réglages">${ico('settings')}</button>
    </div>
    <div id="update"></div>
    <div class="hero">${mark}<h1>Numéria</h1><span class="hand">le cahier d'énigmes</span></div>
    <div class="adv">
      <div class="row"><h2>${advTitle}</h2><span class="wst">${ico('star')} ${worldStars(w)}/30</span></div>
      <div class="row"><span class="muted">${advSub}</span><button class="muted" data-act="worlds" style="text-decoration:underline">Tous les mondes</button></div>
      <div class="prog"><u style="width:${(nl ? nl.k : 10) * 10}%"></u></div>
      <button class="btn" data-act="continue">${ico('play')} ${nl && levelOpen(ni) ? 'Continuer' : 'Choisir un monde'}</button>
    </div>
    <div class="modes">
      <button class="mode" data-act="eq" style="--mc:var(--good)">${!eqDone ? '<span class="ping"></span>' : ''}${ico('mystery')}<b>Équation mystère</b><span>${eqDone ? (save.eq.win ? `Trouvée en ${save.eq.guesses.length} essais` : 'Ratée, à demain') : 'Une nouvelle chaque jour'}</span></button>
      <button class="mode" data-act="quests" style="--mc:#F27C2B">${qr ? '<span class="ping"></span>' : ''}${ico('list')}<b>Quêtes du jour</b><span>${qd} sur 3 faites</span></button>
      <button class="mode ${crossOpen() ? '' : 'lock'}" data-act="${crossOpen() ? 'crossmenu' : 'locked'}" data-msg="Bats le boss du monde 2 pour ouvrir les mots croisés" style="--mc:#2D7FE0">${ico(crossOpen() ? 'grid' : 'lock')}<b>Mots croisés</b><span>${crossOpen() ? `${save.cross.solved.reduce((a, b) => a + b, 0)} grilles finies` : 'Après le monde 2'}</span></button>
      <button class="mode ${rushOpen() ? '' : 'lock'}" data-act="${rushOpen() ? 'rushstart' : 'locked'}" data-msg="Bats le boss du monde 1 pour ouvrir le contre-la-montre" style="--mc:#E0457B">${ico(rushOpen() ? 'timer' : 'lock')}<b>Contre-la-montre</b><span>${rushOpen() ? `Record : ${save.rush.best}` : 'Après le monde 1'}</span></button>
      <button class="mode" data-act="shop" style="--mc:var(--world)">${ico('bag')}<b>Boutique</b><span>Thèmes et tuiles</span></button>
      <button class="mode" data-act="coll" style="--mc:#B23FD9">${ico('album')}<b>Collection</b><span>${save.images.length} images, ${save.badges.length} badges</span></button>
    </div></div>`);
  checkUpdate();
  if (!save.intro) return showIntro();
  checkCalendar();
}

/* ---------- calendrier (récompense de chaque jour) ---------- */
function calendarState() {
  const t = dayStr(), c = save.cal; if (c.last === t) return null;
  const gap = c.last ? dayDiff(c.last, t) : 99;
  if (gap === 1) return { day: c.day % 7 + 1, keep: true };
  if (gap === 2 && save.freeze > 0) return { day: c.day % 7 + 1, keep: true, freeze: true };
  return { day: 1, keep: false };
}
function checkCalendar() {
  const st = calendarState(); if (!st) return;
  const cells = CONFIG.calendar.map((r, j) => `<div class="${j + 1 < st.day ? 'past' : j + 1 === st.day ? 'today' : ''}" aria-label="Jour ${j + 1} : ${r} bons points">${j === 6 ? ico('gift') : ico('point')}<b style="font-size:16px">${j + 1}</b><span>${r}</span></div>`).join('');
  overlay(`<div class="sheet"><h2>Bonjour !</h2>
    <p>Jour ${st.day} sur 7. Reviens chaque jour : la récompense grandit, et le 7e jour cache un cadeau.</p>
    <div class="cal">${cells}</div>
    ${st.freeze ? `<p class="note">Tu as raté hier, mais ton gel de série te protège.</p>` : ''}
    <button class="btn" data-act="cal-claim">${ico('point')} Récupérer ${CONFIG.calendar[st.day - 1]} bons points</button></div>`);
}
function claimCalendar(btn) {
  const st = calendarState(); if (!st) { btn.closest('.overlay').remove(); return; }
  if (st.freeze) save.freeze--;
  save.streak.n = st.keep ? save.streak.n + 1 : 1; save.streak.last = dayStr();
  save.cal = { day: st.day, last: dayStr() };
  save.coins += CONFIG.calendar[st.day - 1];
  if (st.day === 7) { if (save.freeze < 2) { save.freeze++; toast(`${ico('snow')} Cadeau : 1 gel de série`); } else { save.coins += 100; toast(`${ico('gift')} Cadeau : +100 bons points`); } }
  if (save.streak.n >= 7) award('s7'); if (save.streak.n >= 30) award('s30');
  persist(); sfx('coin'); buzz('mid'); btn.closest('.overlay').remove(); renderHome();
}

/* ---------- liste des mondes ---------- */
function renderWorlds() {
  const nw = W.findIndex((_, w) => !worldDone(w)); setColor(W[nw < 0 ? 9 : nw].color);
  show('worlds', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Les mondes</b><span>${totalStars()} étoiles sur 300</span></div><span class="round"></span></header>
    <div class="scroll"><div class="list">${W.map((w, wi) => {
      const open = worldOpen(wi), st = worldStars(wi);
      return `<button class="wcard ${open ? '' : 'locked'}" style="--wc:${w.color}" data-act="${open ? 'map' : 'locked'}" data-w="${wi}" data-msg="${open ? '' : lockText(wi)}">
        <span class="wnum">${open ? (worldDone(wi) ? ico('check') : wi + 1) : ico('lock')}</span>
        <span class="winfo"><b>${w.name}</b><small>${open ? w.rule : lockText(wi)}</small><span class="bar2"><i style="width:${st / 30 * 100}%"></i></span></span>
        <span class="wst">${ico('star')} ${st}</span></button>`;
    }).join('')}</div></div></div>`);
}

/* ---------- carte d'un monde ---------- */
function renderMap(w) {
  cur = null; curWorld = w; setColor(W[w].color);
  const off = [-1, 0, 1, 1.6, 1, 0, -1, -1.6, -1, 0];
  const nodes = W[w].levels.map((lv, k) => {
    const i = w * 10 + k, u = levelOpen(i), b = best(i), isCur = u && !b;
    const inner = !u ? ico('lock') : lv.boss ? ico('crown') : k + 1;
    return `<div class="nw" style="transform:translateX(${off[k] * 46}px)">
      <button class="node ${b ? 'done' : ''} ${u ? '' : 'locked'} ${isCur ? 'cur' : ''} ${lv.boss ? 'boss' : ''}" data-act="${u ? 'open' : 'locked'}" data-i="${i}" data-msg="Finis le niveau d'avant" aria-label="Niveau ${k + 1}">${inner}</button>
      <div class="nst">${u && b ? starRow(b, save.fast[i]) : ''}</div></div>`;
  }).join('');
  const bd = worldDone(w), op = save.chests.includes(w);
  const chest = `<div class="nw"><button class="node chest ${bd && !op ? 'cur' : ''} ${bd ? '' : 'locked'}" data-act="${bd && !op ? 'chest' : 'locked'}" data-w="${w}" data-msg="${op ? 'Coffre déjà ouvert' : 'Bats le boss pour ouvrir le coffre'}" aria-label="Coffre">${ico(op ? 'chestOpen' : 'chest')}</button><div class="nst">${op ? 'Ouvert' : 'Coffre'}</div></div>`;
  const nxt = w < 9 ? `<button class="soon" data-act="${worldOpen(w + 1) ? 'map' : 'locked'}" data-w="${w + 1}" data-msg="${lockText(w + 1)}"><b>Monde ${w + 2} : ${W[w + 1].name}</b><span>${worldOpen(w + 1) ? 'Ouvert' : lockText(w + 1)}</span></button>` : '';
  show('map', `<div class="screen" style="background-image:${I.pattern(w, W[w].color)}">
    <header class="bar"><button class="btn2 round" data-act="worlds" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>${W[w].name}</b><span>Monde ${w + 1}, ${W[w].rule.toLowerCase()}</span></div><span class="chip">${ico('star', 'c-gold')} ${worldStars(w)}</span></header>
    <div class="mapbox"><div class="path"><svg class="trail" aria-hidden="true"></svg>${nodes}${chest}${nxt}</div></div></div>`);
  requestAnimationFrame(() => { drawTrail(); const t = app.querySelector('.node.cur'); if (t) t.scrollIntoView({ block: 'center' }); });
}
function drawTrail() {
  const box = app.querySelector('.path'); if (!box) return;
  const svg = box.querySelector('.trail'), br = box.getBoundingClientRect();
  const p = [...box.querySelectorAll('.node')].map(n => { const r = n.getBoundingClientRect(); return [r.left - br.left + r.width / 2, r.top - br.top + r.height / 2]; });
  if (p.length < 2) return;
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], my = (a[1] + b[1]) / 2; d += ` C${a[0]} ${my} ${b[0]} ${my} ${b[0]} ${b[1]}`; }
  svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`); svg.innerHTML = `<path d="${d}"/>`;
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
    <text x="50" y="52" class="ctr">${c.c === '?' ? '<tspan fill="#E0393E" font-family="Caveat" font-size="34">?</tspan>' : c.c === FOG ? '<tspan fill="var(--ink2)">…</tspan>' : c.c}</text>
    ${c.out.map((n, k) => `<circle cx="${pos[k][0]}" cy="${pos[k][1]}" r="13" class="dot${n === '?' ? ' q' : n === FOG ? ' fog' : ''}"/><text x="${pos[k][0]}" y="${pos[k][1]}" class="dn${n === '?' ? ' q' : ''}">${t(n)}</text>`).join('')}</svg>`;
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
    s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="shp"/>` + L(x + w / 2, y + h + 14, p.w) + L(x + w + 12, y + h / 2, p.h) + L(x + w / 2, y + h / 2, '?', 'lbl q');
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
  if (v.type === 'rows') return `<div class="rows">${v.rows.map(r => `<div class="row">${cellH(r[0])}<span class="op">${v.sym}</span>${cellH(r[1])}<span class="op">=</span>${cellH(r[2])}</div>`).join('')}</div>`;
  if (v.type === 'pyr') return `<div class="pyr">${v.rows.map(r => `<div class="prow">${r.map(x => cellH(x)).join('')}</div>`).join('')}</div>`;
  if (v.type === 'circles') return `<div class="circles">${v.circles.map(circleH).join('')}</div>`;
  if (v.type === 'eqs') return `<div class="eqs">${v.lines.map(l => `<div class="eq ${l.v === '?' ? 'ask' : ''}">${symH(l.e)}<i class="opx">=</i>${l.v === '?' || l.v === FOG ? cellH(l.v) : `<b>${l.v}</b>`}</div>`).join('')}</div>`;
  if (v.type === 'grid') return gridH(v);
  if (v.type === 'signs') return `<div class="signs ${v.nums.length > 3 ? 'long' : ''}">${v.nums.map((n, j) => `<b>${n}</b>` + (j < v.nums.length - 1 ? `<span class="slot" data-j="${j}">?</span>` : '')).join('')}<i class="opx">=</i><b>${v.res}</b></div>`;
  if (v.type === 'shape') return shapeH(v.kind, v.p);
  return '';
}

/* ---------- jouer un niveau ---------- */
const curP = () => cur.def.stages ? cur.def.stages[cur.stage] : cur.def;
const isSigns = () => cur && curP().viz.type === 'signs';
const keypad = sg => sg
  ? ['+', '−', '×', '÷'].map(s => `<button class="key" data-act="key" data-v="${s}">${s}</button>`).join('') + `<button class="key" data-act="del" aria-label="Effacer">${ico('del')}</button><button class="key ok" data-act="ok" aria-label="Valider">${ico('check')}</button>`
  : [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="key" data-act="key" data-v="${n}">${n}</button>`).join('') + `<button class="key" data-act="del" aria-label="Effacer">${ico('del')}</button><button class="key" data-act="key" data-v="0">0</button><button class="key ok" data-act="ok" aria-label="Valider">${ico('check')}</button>`;
function startLevel(i) {
  const L = LV[i];
  cur = { def: L, mode: { kind: 'level', i }, stage: 0, input: '', prefix: '', errors: 0, help: false, done: false, t0: performance.now() };
  renderLevel();
}
function renderLevel() {
  const L = cur.def, P = curP(); setColor(W[L.w].color);
  const sg = P.viz.type === 'signs', tries = Array.from({ length: CONFIG.maxTries }, (_, j) => `<i class="${j < cur.errors ? 'used' : ''}"></i>`).join('');
  const stages = L.stages ? `<span class="stages">${L.stages.map((_, j) => `<i class="${j < cur.stage ? 'done' : j === cur.stage ? 'on' : ''}"></i>`).join('')}</span>` : '';
  show('level', `<div class="screen" style="background-image:${I.pattern(L.w, W[L.w].color)}">
    <header class="bar"><button class="btn2 round" data-act="map" data-w="${L.w}" aria-label="Retour">${ico('back')}</button>
      <div class="ttl"><b>${L.boss ? 'Boss' : 'Niveau ' + (L.k + 1)}</b><span>${W[L.w].name}</span></div>
      <button class="btn2 round" data-act="help" aria-label="Aide">${ico('bulb')}</button></header>
    <div class="lvlhead"><span class="tries" aria-label="Erreurs">${tries}</span>${stages}</div>
    ${P.time ? '<div class="timer"><i id="tbar"></i></div>' : ''}
    <div class="puzzle"><p class="q">${L.stages && cur.stage === 0 && L.q ? `<b>${L.q}</b><br>` : ''}${P.q}</p><div class="viz">${drawViz(P.viz)}</div><div id="helpbox" style="width:100%;display:flex;justify-content:center"></div></div>
    <div class="answer empty" id="answer">?</div>
    <div class="pad ${sg ? 'signs' : ''}">${keypad(sg)}</div></div>`, { still: cur.stage > 0 });
  showAnswer();
  if (P.time) startTimer(P.time, timeUp);
}
function showAnswer() {
  const a = $('#answer'); if (!a) return;
  a.textContent = cur.input || '?'; a.classList.toggle('empty', !cur.input);
  if (isSigns()) app.querySelectorAll('.slot').forEach((s, j) => { s.textContent = cur.input[j] || '?'; s.classList.toggle('on', !!cur.input[j]); });
}
function key(d) {
  if (!cur || cur.done) return;
  const max = isSigns() ? curP().answer.length : CONFIG.maxDigits;
  if (cur.input.length >= max) return;
  cur.input = (cur.input === '0' ? '' : cur.input) + d; showAnswer();
}
function del() { if (!cur || cur.done || cur.input.length <= cur.prefix.length) return; cur.input = cur.input.slice(0, -1); showAnswer(); }

function helpPrice(reveal) {
  if (!save.helpDay || save.helpDay.date !== dayStr()) save.helpDay = { date: dayStr(), n: 0 };
  const p = CONFIG.hintPrice + CONFIG.hintStep * save.helpDay.n;
  return reveal ? p * CONFIG.revealFactor : p;
}
function help() {
  if (!cur || cur.done) return;
  const box = $('#helpbox'); const P = curP();
  if (box.innerHTML) { box.innerHTML = ''; return; }
  const ph = helpPrice(false), pr = helpPrice(true), can = n => save.coins >= n;
  box.innerHTML = `<div class="helpbox">
    ${cur.hintShown ? `<p class="note">${P.hint}</p>` : `<button class="btn2" data-act="buy-hint" ${can(ph) ? '' : 'disabled'}><span>${ico('bulb')} Un indice</span><span>${pts(ph)}</span></button>`}
    ${cur.prefix ? '' : `<button class="btn2" data-act="buy-reveal" ${can(pr) ? '' : 'disabled'}><span>${ico('eye')} Le premier ${isSigns() ? 'signe' : 'chiffre'}</span><span>${pts(pr)}</span></button>`}
    <span class="muted">Avec une aide, tu auras 1 étoile au maximum. Les aides coûtent plus cher à chaque achat du jour. Tu as ${save.coins} bons points.</span></div>`;
}
function buyHint() { const p = helpPrice(false); if (save.coins < p) return; save.coins -= p; save.helpDay.n++; cur.help = true; cur.hintShown = true; persist(); sfx('coin'); $('#helpbox').innerHTML = ''; help(); }
function buyReveal() {
  const p = helpPrice(true); if (save.coins < p) return;
  save.coins -= p; save.helpDay.n++; cur.help = true; persist(); sfx('coin');
  cur.prefix = String(curP().answer)[0]; cur.input = cur.prefix; showAnswer(); $('#helpbox').innerHTML = '';
}

function check() {
  if (!cur || cur.done || !cur.input) return;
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
  const a = $('#answer'); a.insertAdjacentHTML('beforeend', '<svg class="pen" viewBox="0 0 100 50" preserveAspectRatio="none"><ellipse cx="50" cy="25" rx="47" ry="22"/></svg>');
  app.querySelectorAll('.tries i').forEach((t, j) => t.classList.toggle('used', j < cur.errors));
  sfx('err'); buzz('bad'); shake();
  if (save.combo) save.combo = 0;
  if (cur.errors >= CONFIG.maxTries) { cur.done = true; stopTimer(); save.failed[cur.mode.i] = true; persist(); return setTimeout(fail, 500); }
  setTimeout(() => { if (!cur || cur.done) return; a.querySelector('.pen')?.remove(); cur.input = cur.prefix; showAnswer(); }, 650);
}

/* ---------- chrono ---------- */
function startTimer(sec, onEnd, onTick) {
  let used = 0, last = performance.now(), tick = 0;
  timer = setInterval(() => {
    const now = performance.now(); if (!document.hidden) used += (now - last) / 1000; last = now;
    const left = sec - used, bar = $('#tbar'); if (!bar) { stopTimer(); return; }
    bar.style.width = Math.max(0, left / sec * 100) + '%'; bar.classList.toggle('low', left < 5);
    if (onTick) onTick(left);
    const s = Math.ceil(left); if (left < 3.5 && s !== tick && s > 0) { tick = s; sfx('tick'); }
    if (left <= 0) { stopTimer(); onEnd(); }
  }, 100);
}
function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
function timeUp() {
  if (!cur || cur.done) return;
  cur.done = true; sfx('err'); buzz('bad'); if (cur.errors) save.failed[cur.mode.i] = true; persist();
  overlay(`<div class="sheet"><div class="stamp">Trop tard</div><h2>Le temps est écoulé</h2><p>Pas grave, tu peux réessayer autant de fois que tu veux.</p>
    <button class="btn" data-act="retry">${ico('retry')} Réessayer</button><button class="btn2" data-act="map" data-w="${cur.def.w}">Retour à la carte</button></div>`);
}
function fail() {
  overlay(`<div class="sheet"><div class="stamp">À revoir</div><h2>Trois erreurs</h2>
    <p>Relis bien l'énigme et cherche la règle. Tu peux réessayer, mais tu auras 2 étoiles au maximum cette fois.</p>
    <button class="btn" data-act="retry">${ico('retry')} Réessayer</button><button class="btn2" data-act="map" data-w="${cur.def.w}">Retour à la carte</button></div>`);
}

/* ---------- victoire ---------- */
function overlay(inner) { app.querySelector('.overlay')?.remove(); const o = document.createElement('div'); o.className = 'overlay'; o.innerHTML = inner; app.appendChild(o); return o; }
function parFor(L) {
  if (L.w === 4) return (L.stages || [L]).reduce((s, p) => s + p.time, 0) * .6;
  return CONFIG.par[L.w] * (L.stages ? 3 : 1);
}
function win() {
  cur.done = true; stopTimer();
  const a = $('#answer'); if (a) a.classList.add('ok');
  const L = cur.def, i = cur.mode.i, secs = (performance.now() - cur.t0) / 1000;
  let stars = cur.help ? 1 : cur.errors === 0 ? 3 : cur.errors === 1 ? 2 : 1;
  if (save.failed[i] && stars === 3) stars = 2;
  delete save.failed[i];
  const prev = best(i), mult = L.boss ? 2 : 1;
  const coins = Math.max(0, CONFIG.coinsPerStars[stars] - CONFIG.coinsPerStars[prev]) * mult;
  const xp = Math.max(0, stars - prev) * CONFIG.xpPerStar * mult + 5;
  const fast = stars === 3 && secs <= parFor(L), newFast = fast && !save.fast[i];
  if (stars > prev) save.best[i] = stars;
  save.coins += coins + (newFast ? CONFIG.fastBonus : 0);
  if (newFast) save.fast[i] = true;
  if (stars === 3) { save.combo++; save.bestCombo = Math.max(save.bestCombo, save.combo); } else save.combo = 0;
  addXP(xp);
  quest('level'); if (stars === 3) quest('perfect'); if (!cur.help) quest('nohint'); if (fast) quest('fast'); if (L.boss) quest('boss'); quest('combo', save.combo);
  if (i === 0) award('b1'); if (stars === 3) award('p3'); if (save.combo >= 5) award('c5'); if (save.combo >= 10) award('c10');
  const nf = save.fast.filter(Boolean).length; if (nf >= 1) award('f1'); if (nf >= 10) award('f10');
  persist();
  const stamp = stars === 3 ? 'Très bien !' : stars === 2 ? 'Bien' : 'Assez bien';
  const gains = [];
  if (coins) gains.push(`<span class="chip">${pts('+' + coins)}</span>`);
  if (newFast) gains.push(`<span class="chip">${ico('bolt', 'c-world')} Rapide ! +${CONFIG.fastBonus}</span>`);
  gains.push(`<span class="chip">+${xp} XP</span>`);
  let main = '';
  const w = L.w;
  if (L.k === 9 && !save.chests.includes(w)) main = `<button class="btn" data-act="chest" data-w="${w}">${ico('chest')} Ouvrir le coffre</button>`;
  else if (L.k < 9) main = `<button class="btn" data-act="next">${ico('play')} Niveau suivant</button>`;
  else if (w < 9) main = `<button class="btn" data-act="${worldOpen(w + 1) ? 'map' : 'worlds'}" data-w="${w + 1}">Monde suivant</button>`;
  overlay(`<div class="sheet">
    <div class="stamp">${stamp}</div>
    <div class="stickers">${[1, 2, 3].map(k => ico('star', k <= stars ? 'on' : '')).join('')}</div>
    ${save.combo >= 2 ? `<div class="combo">${ico('flame')} Combo de ${save.combo}</div>` : ''}
    <div class="gains">${gains.join('')}</div>
    <div class="corr"><span class="note">Correction : ${P_explain(L)}</span></div>
    ${stars < 3 ? `<p class="muted">${cur.help ? 'Sans aide' : 'Sans erreur'}, c'est 3 étoiles.</p>` : fast ? '' : `<p class="muted">Encore plus vite, et tu gagnes la médaille de vitesse.</p>`}
    ${main}
    <div class="row2"><button class="btn2" data-act="retry">${ico('retry')} Rejouer</button><button class="btn2" data-act="map" data-w="${w}">${ico('map')} Carte</button></div></div>`);
  setTimeout(() => app.querySelectorAll('.stickers .on').forEach((s, k) => { s.style.animationDelay = (k * .18) + 's'; }), 0);
  sfx('win', Math.min(save.combo, 3)); buzz(stars === 3 ? 'big' : 'mid'); if (stars === 3) confetti(50);
}
const P_explain = L => (L.stages ? L.stages[L.stages.length - 1] : L).explain;

/* ---------- coffres ---------- */
function chest(w) {
  if (save.chests.includes(w) || !worldDone(w)) return;
  setColor(W[w].color);
  overlay(`<div class="sheet"><h2>Le coffre du monde ${w + 1}</h2><button class="gift" data-act="chest-open" data-w="${w}" aria-label="Ouvrir">${ico('chest')}</button><p class="note" style="color:var(--ink2)">Touche le coffre pour l'ouvrir</p></div>`);
}
function chestOpen(w, btn) {
  if (save.chests.includes(w)) return;
  save.chests.push(w);
  const got = grantChest(save, w, true);
  if (w === 4) award('w5'); if (w === 9) award('w10');
  addXP(50); persist(); btn.classList.add('opening'); buzz('mid');
  setTimeout(() => {
    const box = btn.closest('.sheet'), im = CONFIG.images[w], end = w === 9;
    box.innerHTML = `<h2>${end ? 'Tu as fini Numéria !' : 'Super coffre !'}</h2>
      <div class="imgcard" style="--wc:${W[w].color}">${I.emblem(w)}<b>${im.n}</b><p>${im.d}</p><span class="muted">Nouvelle image pour ta collection</span></div>
      <div class="rew">${got.map((r, j) => `<span style="animation-delay:${.3 + j * .15}s">${r}</span>`).join('')}</div>
      ${end ? '<p>Les 100 niveaux sont terminés. Continue avec l\'équation mystère, les mots croisés et le contre-la-montre.</p>' : ''}
      ${w < 9 ? `<button class="btn" data-act="${worldOpen(w + 1) ? 'map' : 'worlds'}" data-w="${w + 1}">${worldOpen(w + 1) ? 'Monde suivant' : 'Voir les mondes'}</button>` : `<button class="btn" data-act="home">Accueil</button>`}
      ${w < 9 && !worldOpen(w + 1) ? `<p class="muted">Pour le monde ${w + 2} : ${lockText(w + 1)}</p>` : ''}`;
    sfx('big'); buzz('big'); confetti(80);
  }, 800);
}

/* ---------- équation mystère ---------- */
function eqState() {
  const t = dayStr();
  if (save.eq.date !== t) { save.eq = Object.assign(save.eq, { date: t, guesses: [], done: false, win: false }); persist(); }
  return save.eq;
}
const eqAnswer = () => M.eqGenerate(daySeed());
function renderEq(animLast = false) {
  setColor('#2FA572');
  const st = eqState(), ans = eqAnswer(), rows = [];
  const keys = {};
  st.guesses.forEach(g => { const sc = M.eqScore(g, ans); [...g].forEach((ch, j) => { const r = { g: 3, y: 2, x: 1 }[sc[j]]; if ((keys[ch] || 0) < r) keys[ch] = r; }); });
  for (let r = 0; r < M.EQ_TRIES; r++) {
    let cells = '';
    if (r < st.guesses.length) {
      const g = st.guesses[r], sc = M.eqScore(g, ans), anim = animLast && r === st.guesses.length - 1;
      cells = [...g].map((ch, j) => `<span class="bt ${sc[j]}" style="${anim ? `animation-delay:${j * .09}s` : 'animation:none'}">${ch}</span>`).join('');
    } else if (r === st.guesses.length && !st.done) {
      cells = Array.from({ length: M.EQ_LEN }, (_, j) => `<span class="bt ${eqIn[j] ? 'full' : ''}">${eqIn[j] || ''}</span>`).join('');
    } else cells = Array.from({ length: M.EQ_LEN }, () => '<span class="bt"></span>').join('');
    rows.push(`<div class="brow" data-r="${r}">${cells}</div>`);
  }
  const k = c => `<button class="key ${({ 3: 'g', 2: 'y', 1: 'x' })[keys[c]] || ''}" data-act="eqk" data-v="${c}">${c}</button>`;
  show('eq', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Équation mystère</b><span>${dateFR()}</span></div><button class="btn2 round" data-act="eq-help" aria-label="Règles">${ico('help')}</button></header>
    <div class="puzzle" style="justify-content:flex-start"><div class="board">${rows.join('')}</div>
    ${st.done ? `<div class="corr" style="width:100%;max-width:350px"><span class="note" style="color:var(--ink)">${st.win ? `Trouvée en ${st.guesses.length} essais.` : `C'était : ${ans}`} Reviens demain pour une nouvelle équation.</span></div><button class="btn" data-act="eq-share" style="max-width:350px">${ico('share')} Partager</button>` : ''}</div>
    ${st.done ? '' : `<div class="kb"><div>${'12345'.split('').map(k).join('')}</div><div>${'67890'.split('').map(k).join('')}</div><div>${['+', '−', '×', '÷', '='].map(k).join('')}</div>
      <div><button class="key wide" data-act="eqdel" aria-label="Effacer">${ico('del')}</button><button class="key ok wide3" data-act="eqok">Valider</button></div></div>`}
    </div>`, { still: animLast });
  if (!save.eqIntro) eqHelp();
}
function eqHelp() {
  save.eqIntro = true; persist();
  overlay(`<div class="sheet"><h2>L'équation mystère</h2>
    <p>Devine le calcul caché en 6 essais. Il fait 8 caractères, par exemple <b>12+35=47</b>.</p>
    <p>Chaque essai doit être un vrai calcul juste. Ensuite, les cases changent de couleur :</p>
    <div class="legend"><span><i style="background:var(--good)"></i>bonne place</span><span><i style="background:#E5A800"></i>ailleurs</span><span><i style="background:var(--ink2)"></i>absent</span></div>
    <p class="muted">× et ÷ se calculent avant + et −. Une nouvelle équation chaque jour, la même pour tout le monde.</p>
    <button class="btn" data-act="close">C'est compris</button></div>`);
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
  const ans = eqAnswer(), win = st.guesses[st.guesses.length - 1] === ans;
  if (win || st.guesses.length >= M.EQ_TRIES) { st.done = true; st.win = win; st.played++; if (win) st.wins++; }
  let coins = 0;
  if (win) { coins = CONFIG.eqRewards[st.guesses.length - 1]; save.coins += coins; addXP(50); quest('eq'); award('eq1'); if (st.guesses.length <= 3) award('eq3'); }
  persist(); renderEq(true); sfx(win ? 'win' : 'ok', win ? 2 : st.guesses.length);
  if (st.done) setTimeout(() => {
    overlay(`<div class="sheet"><div class="stamp">${win ? 'Trouvé !' : 'Raté'}</div>
      <h2>${win ? `En ${st.guesses.length} essai${st.guesses.length > 1 ? 's' : ''}` : 'Ce sera pour demain'}</h2>
      ${win ? `<div class="gains"><span class="chip">${pts('+' + coins)}</span><span class="chip">+50 XP</span></div>` : `<div class="corr"><span class="note">C'était : ${ans}</span></div>`}
      <p class="muted">Tu as trouvé ${st.wins} équation${st.wins > 1 ? 's' : ''} sur ${st.played}.</p>
      <button class="btn" data-act="eq-share">${ico('share')} Partager</button><button class="btn2" data-act="close">Voir ma grille</button></div>`);
    if (win) { confetti(60); buzz('big'); }
  }, M.EQ_LEN * 90 + 500);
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
  setColor('#2D7FE0'); xs = null;
  show('crossmenu', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Mots croisés</b><span>Les calculs se croisent</span></div><span class="round"></span></header>
    <div class="scroll"><p class="muted" style="margin-bottom:10px">Remplis les cases vides pour que chaque ligne et chaque colonne soit un calcul juste. Les calculs se lisent de gauche à droite et de haut en bas.</p>
    <div class="lvcards">${M.CROSS_LEVELS.map((c, lv) => { const o = crossLvOpen(lv); return `<button class="mode ${o ? '' : 'lock'}" data-act="${o ? 'cross' : 'locked'}" data-lv="${lv}" data-msg="Finis 3 grilles du niveau d'avant" style="--mc:#2D7FE0">${ico(o ? 'grid' : 'lock')}<b>${c.name}</b><span>${o ? `Grille ${save.cross.solved[lv] + 1}` : 'Fermé'}</span><span>${pts(c.reward)}</span></button>`; }).join('')}</div></div></div>`);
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
    <header class="bar"><button class="btn2 round" data-act="crossmenu" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>${c.name}, grille ${xs.g.index + 1}</b><span>Touche une case vide, puis tape le nombre</span></div><span class="round"></span></header>
    <div class="lvlhead"><span class="tries">${tries}</span></div>
    <div class="puzzle"><div class="xg">${cells}</div></div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="key" data-act="xkey" data-v="${n}">${n}</button>`).join('')}<button class="key" data-act="xdel" aria-label="Effacer">${ico('del')}</button><button class="key" data-act="xkey" data-v="0">0</button><button class="key ok" data-act="xok" aria-label="Vérifier">${ico('check')}</button></div></div>`, { still: true });
}
function xKey(d) {
  if (!xs || xs.done || !xs.sel) return;
  const v = xs.inp[xs.sel] || ''; if (v.length >= 2) return;
  xs.inp[xs.sel] = (v === '0' ? '' : v) + d; xs.err = xs.err.filter(k => k !== xs.sel);
  if (xs.inp[xs.sel].length >= 2) { const h = xs.g.hidden, nx = h.find(k => !xs.inp[k]); if (nx) xs.sel = nx; }
  renderCross();
}
function xDel() { if (!xs || !xs.sel) return; xs.inp[xs.sel] = (xs.inp[xs.sel] || '').slice(0, -1); renderCross(); }
function xCheck() {
  if (!xs || xs.done) return;
  const h = xs.g.hidden;
  if (h.some(k => !xs.inp[k])) { toast('Remplis toutes les cases vides'); buzz('light'); return; }
  xs.err = h.filter(k => +xs.inp[k] !== xs.g.vals[k]);
  if (xs.err.length) {
    xs.errors++; sfx('err'); buzz('bad'); renderCross(); shake();
    if (xs.errors >= CONFIG.maxTries) { xs.done = true; overlay(`<div class="sheet"><div class="stamp">À revoir</div><h2>Trois erreurs</h2><p>Commence par un calcul où il ne manque qu'un seul nombre.</p><button class="btn" data-act="cross" data-lv="${xs.lv}">${ico('retry')} Réessayer</button><button class="btn2" data-act="crossmenu">Retour</button></div>`); }
    return;
  }
  xs.done = true;
  const stars = xs.errors === 0 ? 3 : xs.errors === 1 ? 2 : 1, cfg = M.CROSS_LEVELS[xs.lv];
  const coins = Math.round(cfg.reward * [0, .4, .7, 1][stars]);
  save.coins += coins; save.cross.solved[xs.lv]++; addXP(cfg.reward);
  quest('cross'); const tot = save.cross.solved.reduce((a, b) => a + b, 0); award('x1'); if (tot >= 10) award('x10');
  persist();
  overlay(`<div class="sheet"><div class="stamp">${stars === 3 ? 'Très bien !' : 'Bien'}</div>
    <div class="stickers">${[1, 2, 3].map(k => ico('star', k <= stars ? 'on' : '')).join('')}</div>
    <div class="gains"><span class="chip">${pts('+' + coins)}</span><span class="chip">+${cfg.reward} XP</span></div>
    ${xs.lv < 3 && save.cross.solved[xs.lv] === 3 ? `<p class="note">Niveau ${M.CROSS_LEVELS[xs.lv + 1].name} débloqué !</p>` : ''}
    <button class="btn" data-act="cross" data-lv="${xs.lv}">${ico('play')} Grille suivante</button><button class="btn2" data-act="crossmenu">Changer de niveau</button></div>`);
  sfx('win', 1); buzz('mid'); if (stars === 3) confetti(40);
}

/* ---------- contre-la-montre ---------- */
function renderRushStart() {
  setColor('#E0457B');
  if (save.rush.day !== dayStr()) save.rush = Object.assign(save.rush, { day: dayStr(), dayBest: 0, dayCoins: 0 });
  const left = CONFIG.rush.dayCap - save.rush.dayCoins;
  show('rushstart', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Contre-la-montre</b><span>${CONFIG.rush.time} secondes</span></div><span class="round"></span></header>
    <div class="puzzle"><div class="sheet" style="box-shadow:none">
      <h2>Le plus d'énigmes possible en ${CONFIG.rush.time} secondes</h2>
      <p>Une erreur fait perdre ${CONFIG.rush.penalty} secondes. Les énigmes deviennent plus dures à chaque bonne réponse.</p>
      <div class="gains"><span class="chip">${ico('medal', 'c-gold')} Record : ${save.rush.best}</span><span class="chip">Aujourd'hui : ${save.rush.dayBest}</span></div>
      <p class="muted">${left > 0 ? `Encore ${left} bons points à gagner aujourd'hui (${CONFIG.rush.coinsPer} par point).` : 'Tu as gagné tous les bons points du jour. Tu peux encore battre ton record.'}</p>
      <button class="btn" data-act="rushgo">${ico('play')} Partir</button></div></div></div>`);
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
  const sg = def.viz.type === 'signs';
  screen = 'rush';
  app.innerHTML = `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="rush-quit" aria-label="Arrêter">${ico('close')}</button><div class="ttl"><b>Score ${rush.score}</b><span><span id="rsec">${Math.ceil(rush.left)}</span> secondes</span></div><span class="round"></span></header>
    <div class="timer"><i id="tbar" style="width:${rush.left / CONFIG.rush.time * 100}%"></i></div>
    <div class="puzzle"><p class="q">${def.q}</p><div class="viz">${drawViz(def.viz)}</div></div>
    <div class="answer empty" id="answer">?</div>
    <div class="pad ${sg ? 'signs' : ''}">${keypad(sg)}</div></div>`;
}
function rushOk() { rush.score++; rush.step++; sfx('ok', rush.step); buzz('light'); rushNext(); }
function rushWrong() {
  rush.miss++; rush.step = 0; rush.left -= CONFIG.rush.penalty; sfx('err'); buzz('bad');
  toast(`C'était ${cur.def.answer}, moins ${CONFIG.rush.penalty} secondes`); shake(); rushNext();
}
function rushEnd() {
  if (!rush) return;
  stopTimer(); const sc = rush.score; rush = null; cur = null;
  const r = save.rush; if (r.day !== dayStr()) Object.assign(r, { day: dayStr(), dayBest: 0, dayCoins: 0 });
  const rec = sc > r.best; if (rec) r.best = sc; r.dayBest = Math.max(r.dayBest, sc);
  const coins = Math.max(0, Math.min(sc * CONFIG.rush.coinsPer, CONFIG.rush.dayCap - r.dayCoins)); r.dayCoins += coins; save.coins += coins;
  addXP(sc * 5); quest('rush', sc); if (sc >= 15) award('r15'); persist();
  screen = 'rushstart';
  overlay(`<div class="sheet"><div class="stamp">${rec && sc ? 'Record !' : 'Terminé'}</div><div class="big">${sc}</div>
    <p>${sc > 1 ? 'énigmes résolues' : 'énigme résolue'}</p>
    <div class="gains"><span class="chip">${pts('+' + coins)}</span><span class="chip">+${sc * 5} XP</span><span class="chip">${ico('medal', 'c-gold')} ${r.best}</span></div>
    <button class="btn" data-act="rushgo">${ico('retry')} Rejouer</button><button class="btn2" data-act="home">Accueil</button></div>`);
  sfx(rec && sc ? 'big' : 'win'); if (rec && sc) confetti(60);
}

/* ---------- quêtes ---------- */
function renderQuests() {
  ensureQuests(); setColor('#F27C2B');
  const list = save.quests.list.map(s => {
    const q = QDEF[s.id], done = s.prog >= q.n;
    return `<div class="quest ${s.claimed ? 'done' : ''}"><div class="t"><b>${q.t}</b><div class="prog"><u style="width:${s.prog / q.n * 100}%"></u></div><span class="muted">${s.prog} sur ${q.n}</span></div>
      ${s.claimed ? `<span class="chip">${ico('check', 'c-good')} Fait</span>` : `<button class="btn2" data-act="qclaim" data-id="${s.id}" ${done ? '' : 'disabled'}>${pts(q.r)}</button>`}</div>`;
  }).join('');
  const all = save.quests.list.every(s => s.claimed);
  show('quests', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Quêtes du jour</b><span>Nouvelles quêtes chaque matin</span></div><span class="chip">${pts(save.coins)}</span></header>
    <div class="scroll"><div class="list">${list}
    <div class="quest ${save.quests.bonus ? 'done' : ''}"><div class="t"><b>Bonus : finis les 3 quêtes</b></div>${save.quests.bonus ? `<span class="chip">${ico('check', 'c-good')} Fait</span>` : `<button class="btn2" data-act="qbonus" ${all ? '' : 'disabled'}>${pts(CONFIG.questBonus)}</button>`}</div>
    </div></div></div>`);
}
function claimQuest(id) {
  const s = save.quests.list.find(x => x.id === id), q = QDEF[id]; if (!s || s.claimed || s.prog < q.n) return;
  s.claimed = true; save.coins += q.r; addXP(30); persist(); sfx('coin'); buzz('mid'); renderQuests();
}
function claimBonus() {
  if (save.quests.bonus || !save.quests.list.every(s => s.claimed)) return;
  save.quests.bonus = true; save.coins += CONFIG.questBonus; addXP(30); persist(); sfx('big'); confetti(40); renderQuests();
}

/* ---------- boutique ---------- */
function chestOf(kind, id) { const w = CONFIG.chests.findIndex(c => c[kind] === id); return w; }
function renderShop() {
  setColor(W[Math.max(0, Math.min(9, nextLevel() < 0 ? 9 : LV[nextLevel()].w))].color);
  const tabs = ['Thèmes', 'Tuiles', 'Objets'].map((t, j) => `<button class="${tab === j ? 'on' : ''}" data-act="tab" data-j="${j}">${t}</button>`).join('');
  let items = '';
  const btnFor = (owned, on, price, kind, id) => owned
    ? (on ? `<span class="chip">${ico('check', 'c-good')} Choisi</span>` : `<button class="btn2" data-act="equip" data-k="${kind}" data-id="${id}">Choisir</button>`)
    : price ? `<button class="btn2" data-act="buy" data-k="${kind}" data-id="${id}" ${save.coins >= price ? '' : 'disabled'}>${pts(price)}</button>`
      : `<small>${ico('lock')} Coffre du monde ${chestOf(kind, id) + 1}</small>`;
  if (tab === 0) items = CONFIG.themes.map(t => { const o = save.themes.includes(t.id); return `<div class="item ${save.theme === t.id ? 'on' : ''}"><span class="swatch" style="background:${t.v.paper};color:${t.v.ink};background-image:linear-gradient(${t.v.line2} 1px,transparent 1px);background-size:100% 12px">12+3</span><b>${t.n}</b>${btnFor(o, save.theme === t.id, CONFIG.shop[t.id], 'theme', t.id)}</div>`; }).join('');
  const demo = {
    etiquette: 'border-radius:10px', gommette: 'border-radius:50%', craie: 'border-style:dashed;box-shadow:none;background:transparent',
    bonbon: 'background:linear-gradient(160deg,color-mix(in srgb,var(--world) 32%,var(--tile)),var(--tile))', neon: 'border-color:var(--world);box-shadow:0 0 0 2px var(--world),0 0 14px var(--world)'
  };
  if (tab === 1) items = CONFIG.tiles.map(t => { const o = save.tiles.includes(t.id); return `<div class="item ${save.tile === t.id ? 'on' : ''}"><span class="swatch" style="border:0;background:none"><span class="cell" style="width:44px;${demo[t.id]}">7</span></span><b>${t.n}</b>${btnFor(o, save.tile === t.id, CONFIG.shop[t.id], 'tile', t.id)}</div>`; }).join('');
  if (tab === 2) items = `<div class="item"><span class="swatch">${ico('snow')}</span><b>Gel de série</b><small>Protège ta série si tu rates un jour. Tu en as ${save.freeze} sur 2.</small><button class="btn2" data-act="buy" data-k="freeze" data-id="freeze" ${save.coins >= CONFIG.shop.freeze && save.freeze < 2 ? '' : 'disabled'}>${pts(CONFIG.shop.freeze)}</button></div>`;
  show('shop', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Boutique</b><span>Dépense tes bons points</span></div><span class="chip">${pts(save.coins)}</span></header>
    <div class="tabs">${tabs}</div><div class="scroll"><div class="shop">${items}</div></div></div>`, { still: true });
}
function buy(kind, id) {
  const price = CONFIG.shop[id]; if (!price || save.coins < price) return;
  if (kind === 'freeze') { if (save.freeze >= 2) return; save.freeze++; }
  else if (kind === 'theme') { save.themes.push(id); save.theme = id; }
  else if (kind === 'tile') { save.tiles.push(id); save.tile = id; }
  save.coins -= price; persist(); applyTheme(); sfx('coin'); buzz('mid'); renderShop();
}
function equip(kind, id) { if (kind === 'theme') save.theme = id; else save.tile = id; persist(); applyTheme(); renderShop(); }

/* ---------- collection ---------- */
function renderColl() {
  setColor('#B23FD9');
  const tabs = ['Images', 'Badges'].map((t, j) => `<button class="${tab === j ? 'on' : ''}" data-act="tab" data-j="${j}">${t}</button>`).join('');
  const body = tab === 0
    ? `<div class="coll">${CONFIG.images.map((im, w) => { const o = save.images.includes(w); return `<div class="imgcard ${o ? '' : 'off'}" style="--wc:${W[w].color}">${I.emblem(w)}<b>${o ? im.n : `Monde ${w + 1}`}</b><p>${o ? im.d : 'Ouvre le coffre de ce monde pour gagner cette image.'}</p></div>`; }).join('')}</div>`
    : `<div class="badges">${CONFIG.badges.map(b => `<div class="bdg ${save.badges.includes(b.id) ? '' : 'off'}" style="--bc:${b.c}"><i>${ico(b.i)}</i><b>${b.n}</b><small>${b.d}</small></div>`).join('')}</div>
       <p class="ver">Meilleur combo : ${save.bestCombo}. Médailles de vitesse : ${save.fast.filter(Boolean).length}.</p>`;
  show('coll', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Collection</b><span>${save.images.length} images sur 10, ${save.badges.length} badges sur ${CONFIG.badges.length}</span></div><span class="round"></span></header>
    <div class="tabs">${tabs}</div><div class="scroll">${body}</div></div>`, { still: true });
}

/* ---------- réglages, tuto ---------- */
let appVersion = 'web';
function renderSettings() {
  show('settings', `<div class="screen">
    <header class="bar"><button class="btn2 round" data-act="home" aria-label="Retour">${ico('back')}</button><div class="ttl"><b>Réglages</b></div><span class="round"></span></header>
    <div class="scroll"><div class="set">
      <h3>Son</h3>
      <div class="vol">${ico(save.vol ? 'sound' : 'mute')}<input type="range" min="0" max="100" step="10" value="${save.vol}" id="vol" aria-label="Volume"><b>${save.vol}</b></div>
      <button class="btn2" data-act="toggle-vibe"><span>${ico('vibrate')} Vibrations</span><span>${save.vibe ? 'Oui' : 'Non'}</span></button>
      <h3>Apparence</h3>
      <button class="btn2" data-act="shop"><span>${ico('palette')} Thèmes et tuiles</span>${ico('next')}</button>
      <h3>Aide</h3>
      <button class="btn2" data-act="intro"><span>${ico('help')} Comment jouer</span>${ico('next')}</button>
      <button class="btn2" data-act="reset"><span class="c-bad">${ico('trash')} Tout recommencer</span></button>
      <p class="ver">Numéria, version ${appVersion}. Gels de série : ${save.freeze} sur 2.</p>
    </div></div></div>`);
  const v = $('#vol');
  v.addEventListener('input', () => { save.vol = +v.value; v.nextElementSibling.textContent = v.value; });
  v.addEventListener('change', () => { persist(); sfx('ok', 4); renderSettings(); });
}
function showIntro() {
  overlay(`<div class="sheet"><h2>Bienvenue dans ton cahier</h2>
    <p>Trouve le nombre qui manque, tape-le, puis valide.</p>
    <p>Tu as droit à <b>3 erreurs</b> par niveau. Sans erreur et sans aide : 3 étoiles.</p>
    <p>Les étoiles ouvrent les mondes. Les <b>bons points</b> servent à payer les aides et la boutique.</p>
    <p class="note">Reviens chaque jour : équation mystère, quêtes et récompense du jour t'attendent.</p>
    <button class="btn" data-act="intro-ok">C'est parti</button></div>`);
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
  if (act === 'key' || act === 'del' || act === 'eqk' || act === 'xkey') buzz('light');
  switch (act) {
    case 'home': renderHome(); break;
    case 'continue': { const i = nextLevel(); if (i >= 0 && levelOpen(i)) renderMap(LV[i].w); else { renderWorlds(); if (i >= 0) toast('Rejoue des niveaux pour gagner plus d\'étoiles'); } break; }
    case 'worlds': renderWorlds(); break;
    case 'map': renderMap(w ?? (cur && cur.def && cur.def.w) ?? curWorld); break;
    case 'open': startLevel(+b.dataset.i); break;
    case 'next': startLevel(cur.mode.i + 1); break;
    case 'retry': startLevel(cur.mode.i); break;
    case 'key': key(b.dataset.v); break;
    case 'del': del(); break;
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
    case 'xsel': xs.sel = b.dataset.k; renderCross(); break;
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
    case 'buy': buy(b.dataset.k, b.dataset.id); break;
    case 'equip': equip(b.dataset.k, b.dataset.id); break;
    case 'settings': renderSettings(); break;
    case 'toggle-vibe': save.vibe = !save.vibe; persist(); renderSettings(); break;
    case 'intro': showIntro(); break;
    case 'intro-ok': save.intro = true; persist(); b.closest('.overlay').remove(); if (screen === 'home') checkCalendar(); break;
    case 'close': b.closest('.overlay').remove(); break;
    case 'reset': overlay(`<div class="sheet"><h2>Tout recommencer ?</h2><p>Étoiles, bons points, collection et série seront effacés.</p><button class="btn" data-act="reset-yes" style="background:var(--bad)">Oui, tout effacer</button><button class="btn2" data-act="close">Non</button></div>`); break;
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
window.addEventListener('resize', () => { if (screen === 'map') drawTrail(); });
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
