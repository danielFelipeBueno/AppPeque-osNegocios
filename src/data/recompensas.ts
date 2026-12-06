// Catálogo especial: lo que se puede canjear con estrellas.
// Para cambiarlo, agrega o quita códigos de producto (los `id` de products.json).
// Si un premio no trae `estrellas`, su costo se calcula con ESTRELLAS.valor.
import { PRODUCTOS, type Producto } from './catalogo';
import { costoEstrellas } from '../lib/estrellas';

const IDS: { id: string; estrellas?: number }[] = [
  // Pequeños placeres
  { id: 'nat-183308' }, { id: 'yan-6402' }, { id: 'avo-156905' }, { id: 'yan-351' },
  { id: 'nat-190132' }, { id: 'avo-131058' }, { id: 'avo-130879' },
  // Favoritos
  { id: 'nat-248320' }, { id: 'avo-215642' }, { id: 'yan-5433' }, { id: 'nat-213868' },
  { id: 'avo-164943' }, { id: 'yan-170' }, { id: 'nat-199389' }, { id: 'avo-130964' },
  // Tesoros
  { id: 'nat-91204' }, { id: 'avo-172816' }, { id: 'yan-43915' }, { id: 'nat-80967' },
  { id: 'avo-216769' }, { id: 'yan-578' }, { id: 'nat-95757' }, { id: 'avo-130801' },
];

/** Premios que no son productos del catálogo. */
export const EXTRAS = [
  { id: 'extra-envoltura', name: 'Envoltura de regalo premium', desc: 'Caja, papel kraft, cinta y tarjeta escrita a mano.', estrellas: 10, category: 'accesorios', color: '#c2a060' },
  { id: 'extra-envio', name: 'Envío gratis en tu próximo pedido', desc: 'Sin importar el monto, a cualquier ciudad de Colombia.', estrellas: 20, category: 'accesorios', color: '#7d8b6f' },
  { id: 'extra-muestras', name: 'Sobre de muestras sorpresa', desc: 'Tres muestras de perfume o cuidado para descubrir tu próximo favorito.', estrellas: 15, category: 'perfumeria', color: '#b4532f' },
];

export interface Premio extends Producto { estrellas: number }
const porId = new Map(PRODUCTOS.map((p) => [p.id, p]));
export const PREMIOS: Premio[] = IDS.flatMap(({ id, estrellas }) => {
  const p = porId.get(id);
  return p ? [{ ...p, estrellas: estrellas ?? costoEstrellas(p.price) }] : [];
}).sort((a, b) => a.estrellas - b.estrellas);
