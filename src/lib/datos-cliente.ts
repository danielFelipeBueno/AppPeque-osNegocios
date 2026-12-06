// Carga perezosa del catálogo compacto en el navegador.
export interface ProdCliente {
  id: string; code: string; brand: 'natura' | 'avon' | 'yanbal'; name: string; line: string; category: string;
  family: string | null; gender: 'ella' | 'el' | 'unisex'; size: string; priceList: number; price: number;
  color: string; bestseller?: boolean; promo?: string; isKit?: boolean; page?: number;
  variants?: { code: string; label: string }[];
}
let cache: Promise<ProdCliente[]> | null = null;
export function cargarProductos(): Promise<ProdCliente[]> {
  if (!cache) {
    const base = document.documentElement.dataset.base || '/';
    cache = fetch(`${base}catalogo.json`).then((r) => r.json());
  }
  return cache;
}
export async function mapaProductos() {
  const ps = await cargarProductos();
  return new Map(ps.map((p) => [p.id, p]));
}
