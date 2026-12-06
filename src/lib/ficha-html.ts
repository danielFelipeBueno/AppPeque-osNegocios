// Versión en el navegador de la tarjeta de producto (para resultados de tests).
import type { ProdCliente as Producto } from './datos-cliente';
import { botellaSVG } from './botella';
import { cop } from './format';

export function fichaHTML(p: Producto, base: string) {
  const pct = Math.round((1 - p.price / p.priceList) * 100);
  const enlace = `${base}producto/${p.id}`;
  return `<article class="ficha" style="--c:${p.color}">
    <a class="ficha-img" href="${enlace}" aria-label="${p.name}" tabindex="-1"><span class="ficha-num">Cód. ${p.code}</span>${p.promo ? `<span class="ficha-promo">${p.promo}</span>` : ''}${pct > 0 ? `<span class="sello-ahorro">−${pct}%</span>` : ''}${botellaSVG(p)}</a>
    <div class="ficha-cuerpo">
      <span class="ficha-marca">${p.brand}</span>
      <h3 class="ficha-nombre"><a href="${enlace}">${p.name}</a></h3>
      <span class="ficha-meta">${[p.size, p.family].filter(Boolean).join(' · ')}</span>
      <div class="precios"><span class="precio">${cop(p.price)}</span><span class="precio-lista">${cop(p.priceList)}</span></div>
      ${p.variants ? `<a class="btn btn-linea btn-bloque" href="${enlace}">Elegir ${p.variants.every((v) => v.label.length <= 2) ? 'letra' : p.category === 'maquillaje' ? 'tono' : 'opción'} (${p.variants.length})</a>` : `<button class="btn btn-tinta btn-bloque" type="button" data-agregar="${p.id}">Agregar</button>`}
    </div></article>`;
}
