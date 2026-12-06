import { ESTRELLAS } from '../data/config';

/** Estrellas que se ganan con un total pagado. */
export const estrellasGanadas = (total: number) => Math.floor(total / ESTRELLAS.porCada);
/** Costo en estrellas de un premio según su precio Alejandría (múltiplos de 5). */
export const costoEstrellas = (precio: number) => Math.max(5, Math.ceil(precio / ESTRELLAS.valor / 5) * 5);
