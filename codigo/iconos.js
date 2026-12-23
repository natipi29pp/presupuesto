/* Dibuja los iconos (requiere Playwright). */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), hoja = (x, y, l, s) => `<g transform="translate(${x} ${y}) scale(${l * s} ${s})"><path d="M0 0C8-24 34-35 62-25 54 0 27 14 0 0Z" fill="#7c3336"/><path d="M4-2Q28-8 50-20" fill="none" stroke="#e9c8c0" stroke-width="2.4"/></g>`;
  const rama = `<path d="M160 268C152 225 170 170 162 92" fill="none" stroke="#7c3336" stroke-width="7" stroke-linecap="round"/>${hoja(159, 246, -1, 1.15)}${hoja(160, 212, 1, 1.15)}${hoja(163, 178, -1, 1.05)}${hoja(164, 146, 1, 1)}<g transform="translate(162 96) rotate(-62)"><path d="M0 0C8-24 34-35 62-25 54 0 27 14 0 0Z" fill="#7c3336"/></g>`;
  for (const [f, n, fondo, vb] of [['../icono-180', 180, '#e9c8c0', '10 -2 300 300'], ['../icono-192', 192, '#e9c8c0', '10 -2 300 300'], ['../icono-512', 512, '#e9c8c0', '10 -2 300 300']]) {
    const p = await b.newPage({ viewport: { width: n, height: n } });
    await p.setContent(`<body style="margin:0;background:${fondo}"><svg width="${n}" height="${n}" viewBox="${vb}" style="display:block">${rama}</svg>`);
    await p.screenshot({ path: `${__dirname}/${f}.png`, omitBackground: true }); await p.close();
  }
  await b.close();
})();
