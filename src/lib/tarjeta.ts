// Genera la tarjeta de resultado (1080×1920, formato historia) con canvas, sin servidor.
import type { Perfil } from '../data/quizzes';

export interface DatosTarjeta {
  perfil: Perfil;
  encabezado: string; // ej: "Mi manuscrito es"
  pregunta: string;   // ej: "¿Y tú qué manuscrito eres?"
  dominio: string;
  extra?: string;     // ej: nota secundaria o compatibilidad
  formato?: 'historia' | 'cuadrado';
}

function envolver(ctx: CanvasRenderingContext2D, texto: string, ancho: number) {
  const palabras = texto.split(' ');
  const lineas: string[] = [];
  let l = '';
  for (const w of palabras) {
    const prueba = l ? l + ' ' + w : w;
    if (ctx.measureText(prueba).width > ancho && l) { lineas.push(l); l = w; } else l = prueba;
  }
  if (l) lineas.push(l);
  return lineas;
}

export async function dibujarTarjeta(d: DatosTarjeta): Promise<HTMLCanvasElement> {
  await document.fonts.ready;
  try {
    await Promise.all([
      document.fonts.load('500 100px Fraunces'), document.fonts.load('italic 400 60px Fraunces'),
      document.fonts.load('500 30px "IBM Plex Mono"'), document.fonts.load('500 40px Figtree'),
    ]);
  } catch { /* si no cargan, usa respaldo */ }
  const W = 1080, H = d.formato === 'cuadrado' ? 1080 : 1920;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  const { perfil: p } = d;
  const cy = H === 1920 ? 0 : -330; // desplazamiento vertical para el cuadrado

  // Fondo azul noche con degradado del color del perfil
  const g = x.createRadialGradient(W / 2, H * 0.38, 50, W / 2, H * 0.4, H * 0.8);
  g.addColorStop(0, p.color); g.addColorStop(0.55, '#1e2a44'); g.addColorStop(1, '#121a2c');
  x.fillStyle = g; x.fillRect(0, 0, W, H);

  // Estrellas (constelación)
  let semilla = p.code.charCodeAt(0) * 97 + p.code.charCodeAt(1);
  const rnd = () => ((semilla = (semilla * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 120; i++) {
    x.globalAlpha = 0.2 + rnd() * 0.6;
    x.fillStyle = rnd() > 0.7 ? '#c2a060' : '#ffffff';
    x.beginPath(); x.arc(rnd() * W, rnd() * H, rnd() * 2.2 + 0.4, 0, Math.PI * 2); x.fill();
  }
  x.globalAlpha = 1;

  // Marco tipo arco (puerta de biblioteca)
  const mx = 90, top = (H === 1920 ? 300 : 70), bot = H - (H === 1920 ? 360 : 70);
  x.strokeStyle = '#c2a060'; x.lineWidth = 3;
  x.beginPath();
  x.moveTo(mx, bot); x.lineTo(mx, top + (W / 2 - mx)); x.arc(W / 2, top + (W / 2 - mx), W / 2 - mx, Math.PI, 0); x.lineTo(W - mx, bot); x.closePath(); x.stroke();
  x.lineWidth = 1; x.globalAlpha = 0.5;
  x.beginPath();
  const m2 = mx + 16;
  x.moveTo(m2, bot - 16); x.lineTo(m2, top + (W / 2 - mx)); x.arc(W / 2, top + (W / 2 - mx), W / 2 - m2, Math.PI, 0); x.lineTo(W - m2, bot - 16); x.closePath(); x.stroke();
  x.globalAlpha = 1;

  x.textAlign = 'center';
  // Encabezado
  x.fillStyle = '#e6d4a8'; x.font = '500 30px "IBM Plex Mono", monospace';
  (x as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '8px';
  x.fillText(d.encabezado.toUpperCase(), W / 2, 490 + cy);
  (x as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '0px';

  // Sello circular con el símbolo
  const sy = (H === 1920 ? 680 : 760) + cy;
  x.fillStyle = p.acento; x.globalAlpha = 0.15; x.beginPath(); x.arc(W / 2, sy, 150, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1;
  x.strokeStyle = '#c2a060'; x.lineWidth = 2; x.beginPath(); x.arc(W / 2, sy, 125, 0, Math.PI * 2); x.stroke();
  x.setLineDash([4, 8]); x.beginPath(); x.arc(W / 2, sy, 140, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
  x.fillStyle = p.acento; x.font = '140px Fraunces, Georgia, serif'; x.textBaseline = 'middle';
  x.fillText(p.simbolo, W / 2, sy + 6); x.textBaseline = 'alphabetic';

  // Nombre del perfil
  x.fillStyle = '#ffffff'; x.font = '500 86px Fraunces, Georgia, serif';
  const lineas = envolver(x, p.nombre, W - 2 * mx - 80);
  let y = (H === 1920 ? 930 : 1010) + cy;
  for (const l of lineas) { x.fillText(l, W / 2, y); y += 96; }

  // Etiqueta
  x.fillStyle = p.acento; x.font = 'italic 400 46px Fraunces, Georgia, serif';
  x.fillText(p.etiqueta, W / 2, y + 10); y += 80;

  if (d.formato !== 'cuadrado') {
    // Palabras clave
    x.font = '500 36px Figtree, sans-serif'; x.fillStyle = '#e6d4a8';
    x.fillText(p.palabras.join('  ·  '), W / 2, y + 30); y += 100;
    // Descripción
    x.font = '400 36px Figtree, sans-serif'; x.fillStyle = '#d8dbe3';
    const todas = envolver(x, p.desc, W - 2 * mx - 120);
    const max = lineas.length > 1 ? 2 : 3;
    const desc = todas.slice(0, max);
    if (todas.length > max) desc[max - 1] = desc[max - 1].replace(/[\s,.;:]*\S*$/, '') + '…';
    for (const l of desc) { x.fillText(l, W / 2, y); y += 52; }
    if (d.extra) { y += 14; x.fillStyle = '#ffffff'; x.font = '600 36px Figtree, sans-serif'; x.fillText(d.extra, W / 2, y); }
  }

  // Pie: pregunta y dominio (dentro de la zona segura)
  x.fillStyle = '#ffffff'; x.font = 'italic 400 52px Fraunces, Georgia, serif';
  x.fillText(d.pregunta, W / 2, bot - (H === 1920 ? 66 : 90));
  x.fillStyle = '#c2a060'; x.font = '500 30px "IBM Plex Mono", monospace';
  x.fillText(d.dominio.toUpperCase(), W / 2, H === 1920 ? bot + 100 : bot - 40);

  // Sello A
  x.fillStyle = '#1e2a44'; x.beginPath(); x.arc(W / 2, bot, 42, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#c2a060'; x.lineWidth = 3; x.stroke();
  x.fillStyle = '#e6d4a8'; x.font = 'italic 500 46px Fraunces, Georgia, serif'; x.textBaseline = 'middle';
  x.fillText('A', W / 2, bot + 2); x.textBaseline = 'alphabetic';
  return c;
}

export async function compartirTarjeta(canvas: HTMLCanvasElement, nombreArchivo: string, texto: string, enlace: string) {
  const blob: Blob = await new Promise((r) => canvas.toBlob((b) => r(b!), 'image/png'));
  const archivo = new File([blob], nombreArchivo, { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare && nav.canShare({ files: [archivo] })) {
    try { await nav.share({ files: [archivo], text: `${texto} ${enlace}` }); return 'compartido'; } catch { return 'cancelado'; }
  }
  descargar(blob, nombreArchivo);
  return 'descargado';
}

export function descargar(blob: Blob, nombre: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
