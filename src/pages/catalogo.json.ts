import { PRODUCTOS } from '../data/catalogo';

// Versión compacta del catálogo para el navegador (carrito, filtros, tests).
export function GET() {
  const datos = PRODUCTOS.map((p) => ({
    id: p.id, code: p.code, brand: p.brand, name: p.name, line: p.line, category: p.category,
    family: p.family, gender: p.gender, size: p.size, priceList: p.priceList, price: p.price,
    color: p.color, bestseller: p.bestseller || undefined, promo: p.promo || undefined, isKit: p.isKit || undefined,
    page: p.page ?? undefined, variants: p.variants,
  }));
  return new Response(JSON.stringify(datos), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
