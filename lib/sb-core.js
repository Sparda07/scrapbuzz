// Scrap-Buzz brand core: logo, emblem and icon builders.
// The same file writes the brand files (Node) and draws every graphic in the brand kit page (browser),
// so the page and the files always match.
(function (SB) {
  SB.MODS = ["M0 17.5A17.5 17.5 0 0 1 17.5 0L21.5 0A2.5 2.5 0 0 1 24 2.5L24 17.5A2.5 2.5 0 0 1 21.5 20L2.5 20A2.5 2.5 0 0 1 0 17.5Z",
    "M48.06 0.03L48.4 0.1L48.74 0.23L49.05 0.4L49.34 0.61L49.59 0.86L49.8 1.15L49.97 1.46L50.1 1.8L50.17 2.14L50.2 2.5L50.2 17.5L50.17 17.89L50.08 18.27L49.93 18.64L49.72 18.97L49.47 19.27L49.17 19.52L48.84 19.73L48.47 19.88L48.09 19.97L47.7 20L30.21 20A0.36 0.36 0 0 1 29.88 19.78L29.88 19.78L29.84 19.71L29.66 19.41L29.62 19.35L29.4 19.09L29.34 19.03L29.08 18.81L29.02 18.76L28.73 18.58L28.66 18.54L28.35 18.41L28.27 18.38L27.94 18.3L27.86 18.29L27.52 18.26L27.44 18.26L27.1 18.28L27.03 18.29L26.69 18.36L26.61 18.39L26.6 18.39A0.22 0.22 0 0 1 26.32 18.27L26.32 18.27L26.23 17.89L26.2 17.5L26.2 2.5L26.23 2.11L26.32 1.73L26.47 1.36L26.68 1.03L26.93 0.73L27.23 0.48L27.57 0.27L27.93 0.12L28.31 0.03L28.7 0L47.7 0Z",
    "M21.89 22.23L22.27 22.32L22.64 22.47L22.97 22.68A0.16 0.16 0 0 1 23 22.88L17.02 32.2L16.94 32.35L16.9 32.42L16.76 32.72L16.74 32.79L16.65 33.12L16.64 33.19L16.6 33.53L16.6 33.6L16.61 33.94L16.62 34.02L16.68 34.34L16.7 34.42L16.82 34.73L16.85 34.8L17.01 35.1L17.05 35.16L17.26 35.43L17.31 35.49L17.55 35.72L17.61 35.77L17.88 35.96L17.95 36L18.25 36.15L18.32 36.18L18.64 36.28L18.72 36.3L19.05 36.35L19.13 36.35L19.29 36.36L21.04 36.36A0.5 0.5 0 0 1 21.52 36.98L20.37 41.82A0.5 0.5 0 0 1 19.88 42.2L17.5 42.2L16.74 42.18L15.97 42.13L15.22 42.05L14.46 41.93L13.71 41.79L12.97 41.6L12.24 41.39L11.51 41.14L10.8 40.87L10.1 40.56L9.42 40.22L8.75 39.86L8.1 39.46L7.46 39.04L6.85 38.58L6.25 38.11L5.68 37.6L5.13 37.07L4.6 36.52L4.09 35.95L3.62 35.35L3.16 34.74L2.74 34.1L2.34 33.45L1.98 32.78L1.64 32.1L1.33 31.4L1.06 30.69L0.81 29.96L0.6 29.23L0.41 28.49L0.27 27.74L0.15 26.98L0.07 26.23L0.02 25.46L0 24.7L0.03 24.31L0.12 23.93L0.27 23.57L0.48 23.23L0.73 22.93L1.03 22.68L1.36 22.47L1.73 22.32L2.11 22.23L2.5 22.2L21.5 22.2Z",
    "M33.46 22.22L34.23 22.27L34.98 22.35L35.74 22.47L36.49 22.61L37.23 22.8L37.96 23.01L38.69 23.26L39.4 23.53L40.1 23.84L40.78 24.18L41.45 24.54L42.1 24.94L42.74 25.36L43.35 25.82L43.95 26.29L44.52 26.8L45.07 27.33L45.6 27.88L46.11 28.45L46.58 29.05L47.04 29.66L47.46 30.3L47.86 30.95L48.22 31.62L48.56 32.3L48.87 33L49.14 33.71L49.39 34.44L49.6 35.17L49.79 35.91L49.93 36.66L50.05 37.42L50.13 38.17L50.18 38.94L50.2 39.7L50.17 40.09L50.08 40.47L49.93 40.84L49.72 41.17L49.47 41.47L49.17 41.72L48.84 41.93L48.47 42.08L48.09 42.17L47.7 42.2L28.7 42.2L28.31 42.17L27.93 42.08L27.57 41.93L27.23 41.72A0.16 0.16 0 0 1 27.2 41.52L33.18 32.2L33.26 32.05L33.3 31.98L33.44 31.68L33.46 31.61L33.55 31.28L33.56 31.21L33.6 30.87L33.6 30.8L33.59 30.46L33.58 30.38L33.52 30.06L33.5 29.98L33.38 29.67L33.35 29.6L33.19 29.3L33.15 29.24L32.94 28.97L32.89 28.91L32.65 28.68L32.59 28.63L32.32 28.44L32.25 28.4L31.95 28.25L31.88 28.22L31.56 28.12L31.48 28.1L31.15 28.05L31.07 28.05L30.91 28.04L29.16 28.04A0.5 0.5 0 0 1 28.68 27.42L29.83 22.58A0.5 0.5 0 0 1 30.32 22.2L32.7 22.2Z",
    "M20.32 44.62L20.36 44.69L20.54 44.99L20.58 45.05L20.8 45.31L20.86 45.37L21.12 45.59L21.18 45.64L21.47 45.82L21.54 45.86L21.85 45.99L21.93 46.02L22.26 46.1L22.34 46.11L22.68 46.14L22.76 46.14L23.1 46.12L23.17 46.11L23.51 46.04L23.59 46.01L23.6 46.01A0.22 0.22 0 0 1 23.88 46.13L23.88 46.13L23.97 46.51L24 46.9L24 61.9L23.97 62.29L23.88 62.67L23.73 63.03L23.52 63.37L23.27 63.67L22.97 63.92L22.64 64.13L22.27 64.28L21.89 64.37L21.5 64.4L2.5 64.4L2.14 64.37L1.8 64.3L1.46 64.17L1.15 64L0.86 63.79L0.61 63.54L0.4 63.25L0.23 62.94L0.1 62.6L0.03 62.26L0 61.9L0 46.9L0.03 46.51L0.12 46.13L0.27 45.77L0.48 45.43L0.73 45.13L1.03 44.88L1.36 44.67L1.73 44.52L2.11 44.43L2.5 44.4L19.99 44.4A0.36 0.36 0 0 1 20.32 44.62Z",
    "M26.2 46.9A2.5 2.5 0 0 1 28.7 44.4L47.7 44.4A2.5 2.5 0 0 1 50.2 46.9L50.2 46.9A17.5 17.5 0 0 1 32.7 64.4L28.7 64.4A2.5 2.5 0 0 1 26.2 61.9Z"];
  SB.BOLT = "M27.93 21.07A0.5 0.5 0 0 0 27.03 20.68L18.87 33.39A0.5 0.5 0 0 0 19.29 34.16L23.83 34.16A0.5 0.5 0 0 1 24.31 34.78L22.27 43.33A0.5 0.5 0 0 0 23.17 43.72L31.33 31.01A0.5 0.5 0 0 0 30.91 30.24L26.37 30.24A0.5 0.5 0 0 1 25.89 29.62Z";
  SB.WORD = "<path transform=\"translate(63.2 48.3)\" d=\"M12.47 0.46L12.47 0.46Q8.65 0.46 5.98-0.92Q3.31-2.30 1.20-4.97L1.20-4.97L4.78-8.56Q6.12-6.62 7.96-5.54Q9.80-4.46 12.65-4.46L12.65-4.46Q15.32-4.46 16.91-5.57Q18.49-6.67 18.49-8.60L18.49-8.60Q18.49-10.21 17.66-11.22Q16.84-12.24 15.48-12.90Q14.12-13.57 12.49-14.10Q10.86-14.63 9.22-15.29Q7.59-15.96 6.23-16.97Q4.88-17.99 4.05-19.60Q3.22-21.21 3.22-23.69L3.22-23.69Q3.22-26.54 4.62-28.54Q6.03-30.54 8.42-31.60Q10.81-32.66 13.75-32.66L13.75-32.66Q16.93-32.66 19.43-31.42Q21.94-30.18 23.51-28.24L23.51-28.24L19.92-24.66Q18.54-26.22 17.04-26.98Q15.55-27.74 13.62-27.74L13.62-27.74Q11.22-27.74 9.87-26.77Q8.51-25.81 8.51-24.06L8.51-24.06Q8.51-22.59 9.34-21.69Q10.17-20.79 11.52-20.17Q12.88-19.55 14.51-19.00Q16.15-18.45 17.78-17.76Q19.41-17.07 20.77-15.98Q22.13-14.90 22.95-13.20Q23.78-11.50 23.78-8.92L23.78-8.92Q23.78-4.60 20.72-2.07Q17.66 0.46 12.47 0.46ZM37.35 0.46L37.35 0.46Q34.09 0.46 31.44-1.06Q28.80-2.58 27.28-5.20Q25.76-7.82 25.76-11.04L25.76-11.04Q25.76-14.31 27.28-16.91Q28.80-19.50 31.44-21.02Q34.09-22.54 37.35-22.54L37.35-22.54Q39.93-22.54 42.16-21.55Q44.39-20.56 45.95-18.72L45.95-18.72L42.64-15.36Q41.68-16.51 40.32-17.09Q38.96-17.66 37.35-17.66L37.35-17.66Q35.47-17.66 34.02-16.81Q32.57-15.96 31.76-14.49Q30.96-13.02 30.96-11.04L30.96-11.04Q30.96-9.11 31.76-7.61Q32.57-6.12 34.02-5.27Q35.47-4.42 37.35-4.42L37.35-4.42Q38.96-4.42 40.32-4.99Q41.68-5.57 42.64-6.72L42.64-6.72L45.95-3.36Q44.39-1.52 42.16-0.53Q39.93 0.46 37.35 0.46ZM53.73 0L48.67 0L48.67-22.08L53.73-22.08L53.73-19.78Q53.77-19.87 53.87-19.96L53.87-19.96Q55.71-22.54 59.48-22.54L59.48-22.54Q61.13-22.54 62.47-21.94Q63.80-21.34 64.95-20.01L64.95-20.01L61.64-16.61Q61.04-17.25 60.31-17.53Q59.57-17.80 58.60-17.80L58.60-17.80Q56.49-17.80 55.11-16.47Q53.73-15.13 53.73-12.28L53.73-12.28L53.73 0ZM75.07 0.46L75.07 0.46Q72.08 0.46 69.67-1.06Q67.25-2.58 65.85-5.17Q64.45-7.77 64.45-10.99L64.45-10.99Q64.45-14.26 65.85-16.86Q67.25-19.46 69.67-21.00Q72.08-22.54 75.07-22.54L75.07-22.54Q77.60-22.54 79.58-21.48L79.58-21.48Q80.87-20.75 81.83-19.64L81.83-19.64L81.83-22.08L86.89-22.08L86.89 0L81.83 0L81.83-2.39Q80.91-1.33 79.58-0.64L79.58-0.64Q77.60 0.46 75.07 0.46ZM75.90-4.32L75.90-4.32Q78.71-4.32 80.43-6.21Q82.16-8.10 82.16-11.04L82.16-11.04Q82.16-13.02 81.37-14.54Q80.59-16.05 79.19-16.91Q77.79-17.76 75.90-17.76L75.90-17.76Q74.06-17.76 72.66-16.91Q71.25-16.05 70.45-14.54Q69.64-13.02 69.64-11.04Q69.64-9.06 70.45-7.54Q71.25-6.03 72.66-5.17Q74.06-4.32 75.90-4.32ZM103.41 0.46L103.41 0.46Q100.88 0.46 98.90-0.64L98.90-0.64Q97.57-1.33 96.65-2.39L96.65-2.39L96.65 9.20L91.59 9.20L91.59-22.08L96.65-22.08L96.65-19.64Q97.61-20.75 98.95-21.48L98.95-21.48Q100.92-22.54 103.41-22.54L103.41-22.54Q106.40-22.54 108.81-21.00Q111.23-19.46 112.63-16.86Q114.03-14.26 114.03-10.99L114.03-10.99Q114.03-7.77 112.63-5.17Q111.23-2.58 108.81-1.06Q106.40 0.46 103.41 0.46ZM102.58-4.32Q104.42-4.32 105.82-5.17Q107.23-6.03 108.03-7.54Q108.84-9.06 108.84-11.04Q108.84-13.02 108.03-14.54Q107.23-16.05 105.82-16.91Q104.42-17.76 102.58-17.76Q100.74-17.76 99.31-16.91Q97.89-16.05 97.11-14.54Q96.32-13.02 96.32-11.04Q96.32-9.06 97.11-7.54Q97.89-6.03 99.31-5.17Q100.74-4.32 102.58-4.32ZM133.77-9.34L118.17-9.34L118.17-14.12L133.77-14.12L133.77-9.34ZM151.80 0L139.15 0L139.15-32.20L151.39-32.20Q154.65-32.20 156.81-31.00Q158.98-29.81 160.03-27.92Q161.09-26.04 161.09-23.87L161.09-23.87Q161.09-21.34 159.71-19.41L159.71-19.41Q158.79-18.22 157.41-17.25L157.41-17.25Q159.44-16.15 160.72-14.44L160.72-14.44Q162.43-12.19 162.43-9.15L162.43-9.15Q162.43-6.67 161.21-4.60Q159.99-2.53 157.62-1.26Q155.25 0 151.80 0L151.80 0ZM152.03-14.63L144.44-14.63L144.44-4.60L152.03-4.60Q154.47-4.60 155.80-6.12Q157.14-7.64 157.14-9.61L157.14-9.61Q157.14-10.95 156.54-12.10Q155.94-13.25 154.79-13.94Q153.64-14.63 152.03-14.63L152.03-14.63ZM151.25-27.60L144.44-27.60L144.44-19.23L151.25-19.23Q153.32-19.23 154.56-20.29Q155.80-21.34 155.80-23.41Q155.80-25.48 154.56-26.54Q153.32-27.60 151.25-27.60L151.25-27.60ZM175.21 0.46L175.21 0.46Q172.41 0.46 170.22-0.78Q168.04-2.02 166.82-4.21Q165.60-6.39 165.60-9.25L165.60-9.25L165.60-22.08L170.66-22.08L170.66-9.48Q170.66-7.87 171.19-6.74Q171.72-5.61 172.75-5.01Q173.79-4.42 175.21-4.42L175.21-4.42Q177.42-4.42 178.59-5.73Q179.77-7.04 179.77-9.48L179.77-9.48L179.77-22.08L184.83-22.08L184.83-9.25Q184.83-6.35 183.61-4.16Q182.39-1.98 180.23-0.76Q178.07 0.46 175.21 0.46ZM205.34 0L187.36 0L187.36-2.76L198.31-17.48L188.19-17.48L188.19-22.08L205.62-22.08L205.62-19.32L194.67-4.60L205.34-4.60L205.34 0ZM225.17 0L207.18 0L207.18-2.76L218.13-17.48L208.01-17.48L208.01-22.08L225.45-22.08L225.45-19.32L214.50-4.60L225.17-4.60L225.17 0Z\"/>";
  const f = n => +(+n).toFixed(3);
  SB.C = {
    glacier: '#EEF4F7', glacier200: '#DFE9EE', white: '#FFFFFF', ink: '#0B1620', steel: '#56677A',
    ember: '#FF3B2F', ember600: '#D92B21', night: '#08121B', night800: '#122130', frost: '#EAF1F5', mist: '#8BA0B3', ember400: '#FF5247',
  };
  const C = SB.C;
  SB.MARK_W = 50.2; SB.MARK_H = 64.4; SB.LOCK_W = 289.98; SB.LOCK_H = 64.4;
  const XMLNS = 'xmlns="http://www.w3.org/2000/svg"';

  // ---------- logo ----------
  // parts: one path per module (class md, data-i) and the bolt (class bt), for motion; otherwise one clean path
  const body = (ink, spark, parts) => parts
    ? SB.MODS.map((d, i) => `<path class="md" data-i="${i}" fill="${ink}" d="${d}"/>`).join('') + `<path class="bt" fill="${spark}" d="${SB.BOLT}"/>`
    : `<path fill="${ink}" d="${SB.MODS.join('')}"/><path fill="${spark}" d="${SB.BOLT}"/>`;
  const svg = (vb, inner, attrs) => `<svg ${XMLNS} viewBox="${vb}"${attrs ? ' ' + attrs : ''}>${inner}</svg>`;
  SB.mark = (ink = C.ink, spark = C.ember, o = {}) => svg(`0 0 ${SB.MARK_W} ${SB.MARK_H}`, body(ink, spark, o.parts), o.attrs);
  SB.lockup = (ink = C.ink, spark = C.ember, o = {}) => svg(`0 0 ${SB.LOCK_W} ${SB.LOCK_H}`,
    (o.parts ? `<g class="mk">${body(ink, spark, true)}</g><g class="wd" fill="${ink}">${SB.WORD}</g>` : body(ink, spark) + `<g fill="${ink}">${SB.WORD}</g>`), o.attrs);
  SB.wordmark = (ink = C.ink, o = {}) => svg(`63.2 0 226.8 64.4`, `<g fill="${ink}">${SB.WORD}</g>`, o.attrs);
  // square icon: mark centred on a tile at `size` of the tile height
  SB.tile = (o = {}) => {
    const T = 100, size = o.size || 0.6, s = (T * size) / SB.MARK_H, ox = (T - SB.MARK_W * s) / 2, oy = (T - SB.MARK_H * s) / 2;
    return svg(`0 0 ${T} ${T}`, `<rect width="${T}" height="${T}"${o.round ? ' rx="22"' : ''} fill="${o.bg || C.ink}"/><g transform="translate(${f(ox)} ${f(oy)}) scale(${f(s)})">${body(o.ink || C.frost, o.spark || C.ember400)}</g>`, o.attrs);
  };
  // favicon that follows the browser theme
  SB.favicon = () => svg(`-7.1 0 64.4 64.4`, `<style>.i{fill:${C.ink}}.s{fill:${C.ember}}@media (prefers-color-scheme:dark){.i{fill:${C.frost}}.s{fill:${C.ember400}}}</style><path class="i" d="${SB.MODS.join('')}"/><path class="s" d="${SB.BOLT}"/>`);

  // ---------- service emblem ----------
  // Icon centres sit on two columns and three rows; the circuit is a polyline through them, in the order you write an S.
  SB.P = { XL: 10.5, XR: 39.7, YT: 10.5, YM: 32.2, YB: 53.9, MASK_R: 5.6, ICON_SW: 1.1, TRACE_SW: 0.9 };
  SB.SERVICES = [
    { id: 'software', name: 'Custom software', line: 'Built around how you work', block: 1, col: 'R', row: 'T' },
    { id: 'systems', name: 'CRM, ERP & inventory', line: 'Customers, stock and accounts in one place', block: 0, col: 'L', row: 'T' },
    { id: 'web', name: 'Websites', line: 'From a landing page to a full store', block: 2, col: 'L', row: 'M' },
    { id: 'ai', name: 'AI chat bots', line: 'Answers customers on your site, day and night', block: 3, col: 'R', row: 'M' },
    { id: 'facebook', name: 'Facebook marketing', line: 'Page, content and ads', block: 5, col: 'R', row: 'B' },
    { id: 'instagram', name: 'Instagram marketing', line: 'Feed, stories and reels', block: 4, col: 'L', row: 'B' },
  ];
  SB.at = s => [SB.P['X' + s.col], SB.P['Y' + s.row]];
  // 8 x 8 icons centred on 0,0: s = stroked path, d = filled dots [x, y, r]
  SB.ICONS = {
    software: { s: 'M-1.7 -2.7L-4 0L-1.7 2.7M1.7 -2.7L4 0L1.7 2.7M0.8 -3.5L-0.8 3.5' },
    systems: { s: 'M-3.5 -2.3A3.5 1.35 0 1 0 3.5 -2.3A3.5 1.35 0 1 0 -3.5 -2.3ZM-3.5 -2.3V2.3A3.5 1.35 0 0 0 3.5 2.3V-2.3M-3.5 0A3.5 1.35 0 0 0 3.5 0' },
    web: { s: 'M-2.8 -3.3H2.8A1.2 1.2 0 0 1 4 -2.1V2.1A1.2 1.2 0 0 1 2.8 3.3H-2.8A1.2 1.2 0 0 1 -4 2.1V-2.1A1.2 1.2 0 0 1 -2.8 -3.3ZM-4 -1.1H4', d: [[-2.55, -2.2, .42], [-1.3, -2.2, .42]] },
    ai: { s: 'M-2.2 -1.6H2.2A1.7 1.7 0 0 1 3.9 0.1V2.1A1.7 1.7 0 0 1 2.2 3.8H-2.2A1.7 1.7 0 0 1 -3.9 2.1V0.1A1.7 1.7 0 0 1 -2.2 -1.6ZM0 -1.6V-2.85', d: [[0, -3.4, .6], [-1.45, 1.1, .66], [1.45, 1.1, .66]] },
    facebook: { s: 'M-1.9 0.3V3.7M1.5 -2.3L1.15 -0.75H3.2A0.85 0.85 0 0 1 4 0.35L3.25 3.05A0.85 0.85 0 0 1 2.45 3.7H-3.25A0.75 0.75 0 0 1 -4 2.95V1.05A0.75 0.75 0 0 1 -3.25 0.3H-2.3A0.85 0.85 0 0 0 -1.55 -0.15L-0.05 -3.25A1.05 1.05 0 0 1 1.5 -2.3Z' },
    instagram: { s: 'M-2.8 -2H-1.75L-1.05 -3.2H1.05L1.75 -2H2.8A1.2 1.2 0 0 1 4 -0.8V2.4A1.2 1.2 0 0 1 2.8 3.6H-2.8A1.2 1.2 0 0 1 -4 2.4V-0.8A1.2 1.2 0 0 1 -2.8 -2ZM0 2.35A1.6 1.6 0 1 0 0 -0.85A1.6 1.6 0 1 0 0 2.35Z' },
  };
  SB.icon = (id, x = 0, y = 0, o = {}) => {
    const ic = SB.ICONS[id], col = o.color || 'currentColor';
    const dots = (ic.d || []).map(([dx, dy, r]) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="${col}" stroke="none"/>`).join('');
    return `<g transform="translate(${f(x)} ${f(y)})" fill="none" stroke="${col}" stroke-width="${o.sw || SB.P.ICON_SW}" stroke-linecap="round" stroke-linejoin="round"><path d="${ic.s}"/>${dots}</g>`;
  };
  // a service icon as its own file: 10 x 10 box, strokes in currentColor
  SB.iconFile = (id, o = {}) => id === 'bolt'
    ? svg(`10.1 17.2 30 30`, `<path fill="${o.color || 'currentColor'}" d="${SB.BOLT}"/>`, o.attrs)
    : svg(`-5 -5 10 10`, SB.icon(id, 0, 0, o), o.attrs);
  SB.track = () => {
    const pts = SB.SERVICES.map(SB.at), AT = [0];
    for (let i = 1; i < pts.length; i++) AT.push(AT[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { d: 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L'), pts, AT, LEN: AT[AT.length - 1] };
  };
  // the static circuit: icon to icon, stopping short of each icon and breaking at the gaps between blocks;
  // the bolt bridges the middle row
  const GAPS = { x: [[24, 26.2]], y: [[20, 22.2], [42.2, 44.4]] };
  SB.traceD = () => {
    const { pts } = SB.track(), R = SB.P.MASK_R, out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      if (i === 2) continue;
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], hor = y0 === y1, a = hor ? x0 : y0, b = hor ? x1 : y1, dir = Math.sign(b - a);
      let runs = [[a + dir * R, b - dir * R].sort((p, q) => p - q)];
      (hor ? GAPS.x : GAPS.y).forEach(([g0, g1]) => { runs = runs.flatMap(([p, q]) => q <= g0 || p >= g1 ? [[p, q]] : [[p, g0], [g1, q]].filter(([u, v]) => v - u > 0.3)); });
      runs.forEach(([p, q]) => out.push(hor ? `M${f(p)} ${f(y0)}H${f(q)}` : `M${f(x0)} ${f(p)}V${f(q)}`));
    }
    return out.join('');
  };

  // ---------- emblem motion ----------
  // One pulse runs the S from custom software to Instagram. Each block lights as it passes,
  // the bolt charges in the middle, then everything rests. Only opacity, transform and dash offset animate.
  SB.MOTION = { C: 5.2, t0: 0.25, v: 50, fade: 0.6, tails: [[12, .22], [7, .5], [3, 1]], halo: 10 };
  SB.css = () => {
    const M = SB.MOTION, T = SB.track(), R = SB.P.MASK_R, pct = t => f(t / M.C * 100), hT = h => M.t0 + h / M.v;
    const Lmax = Math.max(...M.tails.map(t => t[0])), hEnd = T.LEN + Lmax, d = `${M.C}s linear infinite`, kf = [];
    const dash = (name, L) => kf.push(`@keyframes ${name}{0%,${pct(M.t0)}%{stroke-dashoffset:${L}}${pct(hT(hEnd))}%,100%{stroke-dashoffset:${f(L - hEnd)}}}`);
    M.tails.forEach(([L], k) => dash(`sbe-p${k}`, L));
    dash('sbe-pg', M.halo);
    T.AT.forEach((a, i) => {
      const ta = hT(a - R), tb = hT(a), tc = hT(a + R + Lmax), td = tc + M.fade;
      kf.push(`@keyframes sbe-h${i}{0%${ta > 0 ? `,${pct(ta)}%` : ''}{opacity:0}${pct(tb)}%,${pct(tc)}%{opacity:1}${pct(td)}%,100%{opacity:0}}`);
    });
    const a2 = T.AT[2], XL = SB.P.XL, b0 = hT(a2 + 19.6 - XL - 3), b1 = hT(a2 + 25.1 - XL), b2 = hT(a2 + 30.6 - XL + 6), b3 = b2 + 0.7;
    kf.push(`@keyframes sbe-bg{0%,${pct(b0)}%{opacity:0}${pct(b1)}%,${pct(b2)}%{opacity:1}${pct(b3)}%,100%{opacity:0}}`);
    kf.push(`@keyframes sbe-bw{0%,${pct(b0)}%{opacity:0}${pct(b1)}%{opacity:.42}${pct(b2)}%{opacity:.12}${pct(b2 + 0.35)}%,100%{opacity:0}}`);
    kf.push(`@keyframes sbe-bp{0%,${pct(b0)}%{transform:scale(1)}${pct(b1)}%{transform:scale(1.07)}${pct(b2)}%{transform:scale(.985)}${pct(b2 + 0.25)}%,100%{transform:scale(1)}}`);
    return `.sbe .sbe-h,.sbe .sbe-bg,.sbe .sbe-bw{opacity:0}.sbe .sbe-b{transform-box:fill-box;transform-origin:50% 50%}` +
      M.tails.map((_, k) => `.sbe-on .sbe-p${k}{animation:sbe-p${k} ${d}}`).join('') + `.sbe-on .sbe-pg{animation:sbe-pg ${d}}` +
      T.AT.map((_, i) => `.sbe-on .sbe-h${i}{animation:sbe-h${i} ${d}}`).join('') +
      `.sbe-on .sbe-bg{animation:sbe-bg ${d}}.sbe-on .sbe-bw{animation:sbe-bw ${d}}.sbe-on .sbe-b{animation:sbe-bp ${M.C}s cubic-bezier(.3,.7,.4,1) infinite}` +
      `.sbe-paused *{animation-play-state:paused!important}@media (prefers-reduced-motion:reduce){.sbe-on *{animation:none!important}}` + kf.join('');
  };

  // ---------- emblem ----------
  SB.THEMES = {
    light: { blk: C.ink, bolt: C.ember, ic: C.frost, hot: C.ember400, tr: C.frost, trO: .26, pulse: C.ember400, glow: C.ember },
    dark: { blk: C.frost, bolt: C.ember400, ic: C.ink, hot: C.ember, tr: C.ink, trO: .22, pulse: C.ember, glow: C.ember400 },
  };
  // o: theme ('light' | 'dark' | 'white'), id (unique on a page), animated (default true),
  //    standalone (file: adds its own <style>), pad (viewBox padding), attrs
  SB.emblem = (o = {}) => {
    const id = o.id || 'sbe', pad = o.pad || 0, T = SB.track(), R = SB.P.MASK_R, M = SB.MOTION;
    const vb = o.vb || `${f(-pad)} ${f(-pad)} ${f(SB.MARK_W + 2 * pad)} ${f(SB.MARK_H + 2 * pad)}`;
    const mods = SB.MODS.join(''), trace = SB.traceD();
    const colr = v => String(v).includes('var(') ? `style="color:${v}"` : `color="${v}"`; // CSS variables go in style
    if (o.theme === 'white') { // one colour: icons and circuit knocked out of white blocks
      const col = o.color || '#FFFFFF';
      return svg(vb, `<defs><mask id="${id}-k" maskUnits="userSpaceOnUse" x="0" y="0" width="${SB.MARK_W}" height="${SB.MARK_H}"><rect width="${SB.MARK_W}" height="${SB.MARK_H}" fill="#fff"/><path d="${trace}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="${SB.P.TRACE_SW}"/>${SB.SERVICES.map(s => SB.icon(s.id, ...SB.at(s), { color: '#000' })).join('')}</mask></defs><path fill="${col}" d="${mods}" mask="url(#${id}-k)"/><path fill="${col}" d="${SB.BOLT}"/>`, o.attrs);
    }
    const c = typeof o.theme === 'object' ? o.theme : SB.THEMES[o.theme || 'light'], anim = o.animated !== false, gap = f(T.LEN + 40);
    const icons = SB.SERVICES.map((s, i) => {
      const [x, y] = SB.at(s);
      return `<g ${colr(c.ic)}>${SB.icon(s.id, x, y)}</g>` + (anim ? `<g class="sbe-h sbe-h${i}" opacity="0" ${colr(c.hot)}>${SB.icon(s.id, x, y)}</g>` : '');
    }).join('');
    const defs = anim ? `<defs><mask id="${id}-m" maskUnits="userSpaceOnUse" x="-6" y="-6" width="62.2" height="76.4"><rect x="-6" y="-6" width="62.2" height="76.4" fill="#fff"/>${T.pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${R}"/>`).join('')}</mask></defs>` : '';
    const pulse = anim ? `<g mask="url(#${id}-m)" fill="none" stroke="${c.pulse}" stroke-linecap="round" stroke-linejoin="round">` +
      `<path class="sbe-pg" d="${T.d}" stroke-width="2.8" opacity=".22" stroke-dasharray="${M.halo} ${gap}" stroke-dashoffset="${M.halo}"/>` +
      M.tails.map(([L, op], k) => `<path class="sbe-p${k}" d="${T.d}" stroke-width="1.15" opacity="${op}" stroke-dasharray="${L} ${gap}" stroke-dashoffset="${L}"/>`).join('') + `</g>` : '';
    const bolt = anim
      ? `<g class="sbe-bg" opacity="0" fill="none" stroke="${c.glow}" stroke-linejoin="round"><path d="${SB.BOLT}" stroke-width="3.8" stroke-opacity=".35"/><path d="${SB.BOLT}" stroke-width="2" stroke-opacity=".6"/></g>` +
        `<g class="sbe-b"><path fill="${c.bolt}" d="${SB.BOLT}"/><path class="sbe-bw" opacity="0" fill="#FFFFFF" d="${SB.BOLT}"/></g>`
      : `<path fill="${c.bolt}" d="${SB.BOLT}"/>`;
    const inner = (o.standalone && anim ? `<style>${SB.css()}</style>` : '') + defs +
      `<path fill="${c.blk}" d="${mods}"/><path d="${trace}" fill="none" stroke="${c.tr}" stroke-opacity="${c.trO}" stroke-width="${SB.P.TRACE_SW}"/>` +
      pulse + icons + bolt;
    const cls = anim ? ` class="sbe sbe-on"` : '';
    return `<svg ${XMLNS}${cls} viewBox="${vb}"${o.attrs ? ' ' + o.attrs : ''}>${inner}${o.extra || ''}</svg>`;
  };
})(typeof module !== 'undefined' && module.exports ? module.exports : (window.SB = {}));
