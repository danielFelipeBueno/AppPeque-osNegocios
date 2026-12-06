// Genera las imágenes de vista previa (1200×630) para WhatsApp/redes.
// Uso: npm run build && npx astro preview  (en otra terminal)  →  node scripts/generar-og.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.env.OG_URL || 'http://localhost:4321';
const SALIDA = path.join(__dirname, '..', 'public', 'og');

const OCULTAR = `.aviso-sup,.cabecera,.migas,.barra-movil,.toast,.q-aviso,.q-portada .mono,.q-modos,.q-portada .btn{display:none!important}
body{background:#f5eee2!important}.revelar{opacity:1!important;transform:none!important}
.seccion{padding-top:56px!important}`;

(async () => {
  fs.mkdirSync(SALIDA, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const tomas = [['', 'alejandria'], ['test-de-perfume', 'manuscrito'], ['buscador-de-regalos', 'oraculo'], ['test-tipo-de-piel', 'ritual']];
  const quizzes = { 'test-de-perfume': 'manuscrito', 'buscador-de-regalos': 'oraculo', 'test-tipo-de-piel': 'ritual' };
  // Perfiles: se leen del sitemap generado
  const sitemap = fs.readFileSync(path.join(__dirname, '..', 'dist', 'sitemap-0.xml'), 'utf8');
  for (const [ruta, id] of Object.entries(quizzes)) {
    const re = new RegExp(`/${ruta}/([a-z0-9-]+)/?<`, 'g');
    let m; while ((m = re.exec(sitemap))) tomas.push([`${ruta}/${m[1]}`, `${id}-${m[1]}`]);
  }
  for (const [ruta, nombre] of tomas) {
    await p.goto(`${BASE}/${ruta}`, { waitUntil: 'networkidle' });
    await p.addStyleTag({ content: OCULTAR });
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(SALIDA, `${nombre}.png`), clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log('✓', nombre);
  }
  await b.close();
})();
