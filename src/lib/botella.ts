// Ilustraciones SVG de producto (mientras llegan las fotos reales del catálogo).
// Se usan tanto en el servidor como en el navegador.

export interface ProdVisual { id: string; category: string; color: string; name: string; brand: string }

function tinte(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const m = (c: number) => Math.round(f > 0 ? c + (255 - c) * f : c * (1 + f));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}

export function botellaSVG(p: ProdVisual): string {
  const c = p.color;
  const claro = tinte(c, 0.35);
  const osc = tinte(c, -0.35);
  const gid = 'g' + p.id.replace(/[^a-z0-9]/gi, '');
  const defs = `<defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="${osc}"/><stop offset=".45" stop-color="${c}"/><stop offset=".7" stop-color="${claro}"/><stop offset="1" stop-color="${osc}"/></linearGradient></defs>`;
  const etiqueta = (y: number, w = 56) =>
    `<rect x="${60 - w / 2}" y="${y}" width="${w}" height="26" rx="3" fill="#fbf7f0" opacity=".92"/><text x="60" y="${y + 17}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="9" font-style="italic" fill="#1e2a44">${p.brand.slice(0, 1).toUpperCase() + p.brand.slice(1)}</text>`;
  let cuerpo = '';
  switch (p.category) {
    case 'perfumeria':
    case 'ninos':
      cuerpo = `<rect x="50" y="10" width="20" height="16" rx="3" fill="#c2a060"/><rect x="46" y="24" width="28" height="12" rx="2" fill="#1e2a44"/>
      <path d="M28 44 Q28 36 36 36 H84 Q92 36 92 44 V132 Q92 142 82 142 H38 Q28 142 28 132 Z" fill="url(#${gid})"/>
      <path d="M36 46 V128" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>${etiqueta(80)}`;
      break;
    case 'maquillaje':
      cuerpo = `<rect x="44" y="12" width="32" height="40" rx="6" fill="${c}"/><path d="M44 30 L76 22 V52 H44Z" fill="${claro}" opacity=".5"/>
      <rect x="40" y="52" width="40" height="10" fill="#c2a060"/><rect x="38" y="62" width="44" height="78" rx="6" fill="#1e2a44"/>
      <path d="M46 70 V132" stroke="#fff" stroke-opacity=".18" stroke-width="4" stroke-linecap="round"/>${etiqueta(92, 36)}`;
      break;
    case 'joyeria':
      cuerpo = `<ellipse cx="60" cy="78" rx="34" ry="34" fill="none" stroke="url(#${gid})" stroke-width="9"/>
      <ellipse cx="60" cy="78" rx="34" ry="34" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="20 60"/>
      <path d="M60 28 L72 42 L60 56 L48 42 Z" fill="#fbf7f0" stroke="${osc}" stroke-width="2"/><path d="M48 42 H72 M60 28 L56 42 L60 56 L64 42 Z" stroke="${osc}" stroke-width="1" fill="none"/>`;
      break;
    case 'hogar':
      cuerpo = `<path d="M60 18 Q66 30 60 38 Q54 30 60 18Z" fill="#f0b443"/><rect x="58.5" y="36" width="3" height="10" fill="#1e2a44"/>
      <path d="M30 52 Q30 46 36 46 H84 Q90 46 90 52 V134 Q90 142 82 142 H38 Q30 142 30 134 Z" fill="url(#${gid})"/>
      <path d="M38 54 V130" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>${etiqueta(88)}`;
      break;
    case 'accesorios':
      cuerpo = `<path d="M44 52 Q44 30 60 30 Q76 30 76 52" fill="none" stroke="#1e2a44" stroke-width="5"/>
      <path d="M26 56 H94 L88 140 H32 Z" fill="url(#${gid})"/><path d="M34 62 V132" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>${etiqueta(88)}`;
      break;
    case 'hombre-cuidado':
    case 'cabello':
      cuerpo = `<rect x="54" y="8" width="26" height="8" rx="3" fill="#1e2a44"/><rect x="56" y="14" width="8" height="18" fill="#1e2a44"/>
      <rect x="48" y="30" width="24" height="14" rx="3" fill="#c2a060"/>
      <path d="M34 54 Q34 44 44 44 H76 Q86 44 86 54 V134 Q86 142 78 142 H42 Q34 142 34 134 Z" fill="url(#${gid})"/>
      <path d="M41 56 V130" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>${etiqueta(84, 44)}`;
      break;
    case 'rostro':
      cuerpo = `<rect x="46" y="26" width="28" height="22" rx="4" fill="#c2a060"/><rect x="50" y="18" width="20" height="10" rx="3" fill="#1e2a44"/>
      <path d="M38 56 Q38 48 46 48 H74 Q82 48 82 56 V134 Q82 142 74 142 H46 Q38 142 38 134 Z" fill="url(#${gid})"/>
      <path d="M45 58 V130" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/>${etiqueta(86, 40)}`;
      break;
    default: // cuerpo: tarro / frasco ancho
      cuerpo = `<rect x="30" y="56" width="60" height="16" rx="4" fill="#c2a060"/>
      <path d="M24 78 Q24 72 30 72 H90 Q96 72 96 78 V134 Q96 142 88 142 H32 Q24 142 24 134 Z" fill="url(#${gid})"/>
      <path d="M32 80 V130" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>${etiqueta(96)}`;
  }
  return `<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name}">${defs}<ellipse cx="60" cy="144" rx="38" ry="4" fill="#000" opacity=".12"/>${cuerpo}</svg>`;
}
