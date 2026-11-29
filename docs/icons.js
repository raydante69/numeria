/* =====================================================================
   NUMÉRIA — icônes dessinées à la main (SVG, trait de stylo)
   ico('star') renvoie le dessin. La couleur suit le texte (currentColor).
   ===================================================================== */
(function (root) {
'use strict';
const F = 'fill="currentColor" stroke="none"';
const ICONS = {
  back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  settings: '<path d="M4 7.5h9M17.5 7.5H20M4 16.5h3M11.5 16.5H20"/><circle cx="15.2" cy="7.5" r="2.2"/><circle cx="9.2" cy="16.5" r="2.2"/>',
  star: `<path ${F} d="M12 2.9l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.98l-5.5 2.87 1.05-6.12L3.1 9.4l6.15-.9z"/>`,
  starLine: '<path d="M12 2.9l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.98l-5.5 2.87 1.05-6.12L3.1 9.4l6.15-.9z"/>',
  point: `<rect x="3.2" y="6" width="17.6" height="12" rx="2.4" ${F}/><path d="M12 8.7l1.05 2.15 2.35.34-1.7 1.66.4 2.34L12 14.08l-2.1 1.1.4-2.34-1.7-1.66 2.35-.34z" fill="var(--paper,#fff)" stroke="none"/>`,
  flame: `<path ${F} d="M12.3 2.8c.4 3.1 4.9 4.9 4.9 10.2a5.2 5.2 0 0 1-10.4 0c0-2.3 1.1-3.8 2.3-4.8.2 1.5 1 2.6 2.1 2.8-.7-3.2.6-5.9 1.1-8.2z"/>`,
  bulb: '<path d="M9.2 17.6h5.6M10.2 21h3.6M12 3.2a5.9 5.9 0 0 0-3.5 10.6c.7.6 1 1.3 1 2.1v1.7h5v-1.7c0-.8.3-1.5 1-2.1A5.9 5.9 0 0 0 12 3.2z"/>',
  eye: '<path d="M2.6 12S6.1 5.6 12 5.6 21.4 12 21.4 12 17.9 18.4 12 18.4 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.9"/>',
  lock: '<rect x="5.2" y="10.6" width="13.6" height="9.8" rx="2.4"/><path d="M8.6 10.6V8.1a3.4 3.4 0 0 1 6.8 0v2.5"/>',
  chest: '<path d="M4 10.2h16v8.6a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 18.8z"/><path d="M4 10.2V9a5 4.2 0 0 1 5-4.2h6A5 4.2 0 0 1 20 9v1.2M4 13.6h16"/><rect x="10.6" y="12.2" width="2.8" height="3.4" rx=".7"/>',
  chestOpen: '<path d="M4 12.4h16v6.4a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 18.8z"/><path d="M4 12.4 6.2 5.6h11.6L20 12.4M4 15.4h16"/>',
  crown: '<path d="M4.2 17.2 3.3 8.3l4.6 3.6L12 5.6l4.1 6.3 4.6-3.6-.9 8.9z"/><path d="M4.6 20.4h14.8"/>',
  medal: '<circle cx="12" cy="14.8" r="5.4"/><path d="M8.7 10.4 6.4 3.4h3.8L12 8.2M15.3 10.4l2.3-7h-3.8L12 8.2"/>',
  calendar: '<rect x="3.6" y="5" width="16.8" height="15.4" rx="2.4"/><path d="M3.6 9.8h16.8M8.2 3v4M15.8 3v4"/><path d="M8 13.6h.01M12 13.6h.01M16 13.6h.01M8 17h.01M12 17h.01" stroke-width="2.6"/>',
  list: '<path d="M10 6.5h10M10 12h10M10 17.5h10"/><path d="m3.6 6.4 1.4 1.4L7.6 5.2M3.6 11.9l1.4 1.4 2.6-2.6M3.6 17.4l1.4 1.4 2.6-2.6"/>',
  timer: '<circle cx="12" cy="13.6" r="7.4"/><path d="M12 13.6V9.6M9.8 2.8h4.4M18.6 6.6l1.4-1.4"/>',
  grid: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="2.4"/><path d="M9.2 3.6v16.8M14.8 3.6v16.8M3.6 9.2h16.8M3.6 14.8h16.8"/>',
  mystery: '<rect x="2.8" y="5.4" width="18.4" height="13.2" rx="2.6"/><path d="M6.4 10.2h3.4M6.4 13.8h3.4M14.2 10.1a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.4M16 15.9v.01"/>',
  map: '<path d="M3.6 6.6 9 4.2l6 2.4 5.4-2.4v13.2L15 19.8l-6-2.4-5.4 2.4z"/><path d="M9 4.2v13.2M15 6.6v13.2"/>',
  bag: '<path d="M5.2 8.2h13.6l-1.1 12.2H6.3z"/><path d="M9 8.2V6.8a3 3 0 0 1 6 0v1.4"/>',
  album: '<rect x="4.6" y="3.4" width="12.6" height="16" rx="1.8"/><path d="M7.8 20.6h11.4V6.6"/><path d="M8.2 8.2h5.4M8.2 11.4h5.4"/>',
  bolt: `<path ${F} d="M13.4 2.6 4.8 13.6h6.1l-1.3 7.8 8.6-11h-6.1z"/>`,
  check: '<path d="m4.8 12.6 4.6 4.6 9.8-10"/>',
  close: '<path d="M6.2 6.2l11.6 11.6M17.8 6.2 6.2 17.8"/>',
  del: '<path d="M9.2 5.6h10a1.6 1.6 0 0 1 1.6 1.6v9.6a1.6 1.6 0 0 1-1.6 1.6h-10L3.4 12z"/><path d="m11.8 9.6 4.8 4.8M16.6 9.6l-4.8 4.8"/>',
  sound: '<path d="M4 9.4h3.4L12 5.6v12.8l-4.6-3.8H4z"/><path d="M15.4 9.2a4 4 0 0 1 0 5.6M18 6.6a7.6 7.6 0 0 1 0 10.8"/>',
  mute: '<path d="M4 9.4h3.4L12 5.6v12.8l-4.6-3.8H4z"/><path d="m15.4 9.6 4.8 4.8M20.2 9.6l-4.8 4.8"/>',
  vibrate: '<rect x="7.6" y="3.6" width="8.8" height="16.8" rx="2"/><path d="M3.6 8.6v6.8M20.4 8.6v6.8M11 17.2h2"/>',
  share: '<path d="M12 3.6v11M7.8 7.6 12 3.4l4.2 4.2"/><path d="M5.2 12.4v6.4a1.6 1.6 0 0 0 1.6 1.6h10.4a1.6 1.6 0 0 0 1.6-1.6v-6.4"/>',
  palette: '<path d="M12 3.4a8.6 8.6 0 1 0 0 17.2c1.2 0 1.8-.9 1.4-2-.4-1.2.3-2.5 1.6-2.5h1.8a3.7 3.7 0 0 0 3.7-3.7C20.5 7.2 16.7 3.4 12 3.4z"/><circle cx="7.8" cy="11.2" r="1.1" fill="currentColor"/><circle cx="10.6" cy="7.4" r="1.1" fill="currentColor"/><circle cx="15" cy="7.8" r="1.1" fill="currentColor"/>',
  tile: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.6 4.6 12 7l2.4-2.4M9.6 19.4 12 17l2.4 2.4M4.6 11l2.9 1-.8 2.8M19.4 13l-2.9-1 .8-2.8"/>',
  play: `<path ${F} d="M8 5.2v13.6l11-6.8z"/>`,
  retry: '<path d="M19.6 12a7.6 7.6 0 1 1-2.3-5.4M19.6 4.4v4.2h-4.2"/>',
  help: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1.1.9-1.1 1.6v.5M12 16.8v.01"/>',
  trash: '<path d="M4.6 6.8h14.8M9.4 6.8V4.6h5.2v2.2M6.6 6.8l.9 13h9l.9-13"/>',
  user: '<circle cx="12" cy="8.4" r="3.9"/><path d="M4.6 20.4a7.4 7.4 0 0 1 14.8 0"/>',
  cloud: '<path d="M7.2 18.4h10.2a3.9 3.9 0 0 0 .6-7.76A5.4 5.4 0 0 0 7.7 9.7a4.4 4.4 0 0 0-.5 8.7z"/>',
  download: '<path d="M12 3.6v11M7.8 10.6 12 14.8l4.2-4.2"/><path d="M5 18.8h14"/>',
  gift: '<rect x="4" y="9" width="16" height="11.4" rx="1.6"/><path d="M4 13h16M12 9v11.4M12 9c-1.4-3-5-3.6-5-1.4C7 9 9.6 9 12 9zm0 0c1.4-3 5-3.6 5-1.4C17 9 14.4 9 12 9z"/>',
  dot: `<circle cx="12" cy="12" r="4" ${F}/>`
};
function ico(name, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* Dessins des images à collectionner (une par monde) */
const EMBLEMS = [
  // 1. Fibonacci : carrés 5, 3, 2, 1, 1
  '<rect x="14" y="26" width="40" height="40"/><rect x="54" y="26" width="24" height="24"/><rect x="62" y="50" width="16" height="16"/><rect x="54" y="50" width="8" height="8"/><rect x="54" y="58" width="8" height="8"/><path d="M54 66A40 40 0 0 1 14 26" stroke-dasharray="3 4"/>',
  // 2. Inconnues
  '<path d="M18 62 34 34 50 62z" fill="currentColor" fill-opacity=".2"/><circle cx="66" cy="48" r="13" fill="currentColor" fill-opacity=".2"/><text x="44" y="88" text-anchor="middle" font-size="22" font-style="italic" fill="currentColor" stroke="none">x = ?</text>',
  // 3. Le signe ×
  '<path d="M26 26l40 40M66 26 26 66" stroke-width="9"/>',
  // 4. Lo Shu
  '<rect x="16" y="16" width="60" height="60" rx="4"/><path d="M36 16v60M56 16v60M16 36h60M16 56h60"/><g font-size="15" text-anchor="middle" fill="currentColor" stroke="none"><text x="26" y="31">4</text><text x="46" y="31">9</text><text x="66" y="31">2</text><text x="26" y="51">3</text><text x="46" y="51">5</text><text x="66" y="51">7</text><text x="26" y="71">8</text><text x="46" y="71">1</text><text x="66" y="71">6</text></g>',
  // 5. Sablier
  '<path d="M28 14h36M28 78h36M32 14c0 18 26 20 26 32S32 60 32 78M60 14c0 18-26 20-26 32s26 14 26 32"/><path d="M38 70h16l-8-10z" fill="currentColor"/>',
  // 6. Le signe =
  '<path d="M22 38h48M22 56h48" stroke-width="9"/>',
  // 7. Triangle et angles
  '<path d="M14 74 78 74 34 18z"/><path d="M26 74a12 12 0 0 0-4-9M68 74a10 10 0 0 1 3-8M37 30a10 10 0 0 0 5 6"/>',
  // 8. Zéro
  '<ellipse cx="46" cy="46" rx="20" ry="28" stroke-width="7"/>',
  // 9. Sudoku
  '<rect x="16" y="16" width="60" height="60" rx="3"/><path d="M46 16v60M16 46h60" stroke-width="3"/><path d="M31 16v60M61 16v60M16 31h60M16 61h60" stroke-width="1"/><g font-size="12" text-anchor="middle" fill="currentColor" stroke="none"><text x="23.5" y="28">1</text><text x="53.5" y="43">3</text><text x="38.5" y="58">4</text><text x="68.5" y="73">2</text></g>',
  // 10. Nombres premiers
  '<g font-size="18" text-anchor="middle" fill="currentColor" stroke="none"><text x="24" y="36">2</text><text x="46" y="36">3</text><text x="68" y="36">5</text><text x="24" y="64">7</text><text x="46" y="64">11</text><text x="68" y="64">13</text></g><path d="M14 78h64" stroke-dasharray="3 5"/>'
];
function emblem(i) {
  return `<svg class="emb" viewBox="0 0 92 92" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EMBLEMS[i] || ''}</svg>`;
}

/* Motif de fond d'un monde (petits signes très clairs) */
const PATTERNS = [
  '<path d="M12 18h12M18 12v12M52 56h12"/>',
  '<path d="M10 26 18 12 26 26z"/><circle cx="58" cy="58" r="7"/>',
  '<path d="M12 12l12 12M24 12 12 24M52 58h12M58 52v.01M58 64v.01"/>',
  '<rect x="10" y="10" width="16" height="16"/><path d="M18 10v16M10 18h16"/>',
  '<circle cx="18" cy="18" r="9"/><path d="M18 18v-5M18 18l4 2"/>',
  '<path d="M10 18h10M15 13v10M50 58h12M50 62h12"/>',
  '<path d="M10 26 26 26 14 10z"/><circle cx="58" cy="58" r="8"/>',
  '<path d="M14 14a5 5 0 1 1 6 5v4M20 27v.01"/><path d="M52 52a5 5 0 1 1 6 5v4M58 65v.01"/>',
  '<path d="M10 24h14a5 5 0 0 0 0-10 7 7 0 0 0-13 2 4 4 0 0 0-1 8z"/>',
  '<path d="M18 9l2.6 5.4 5.9.9-4.3 4.2 1 5.9L18 22.6l-5.2 2.8 1-5.9-4.3-4.2 5.9-.9z"/>'
];
function pattern(i, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".16">${PATTERNS[i] || ''}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const api = { ico, ICONS, emblem, pattern };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.ICO = api;
})(this);
