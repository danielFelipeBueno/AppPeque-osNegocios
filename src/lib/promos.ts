import { PROMOS } from '../data/config';

export interface Totales {
  subtotal: number;
  descuento: number;
  total: number;
  envioGratis: boolean;
  faltaEnvio: number;
  faltaDescuento: number;
  aplicaDescuento: boolean;
}

/** Calcula promociones. `enBogota` decide si aplica el 15%. */
export function calcularTotales(subtotal: number, enBogota: boolean): Totales {
  const aplicaDescuento = enBogota && subtotal >= PROMOS.descuentoDesde;
  const descuento = aplicaDescuento ? Math.round((subtotal * PROMOS.descuentoPct) / 100) : 0;
  return {
    subtotal,
    descuento,
    total: subtotal - descuento,
    envioGratis: subtotal >= PROMOS.envioGratisDesde,
    faltaEnvio: Math.max(0, PROMOS.envioGratisDesde - subtotal),
    faltaDescuento: Math.max(0, PROMOS.descuentoDesde - subtotal),
    aplicaDescuento,
  };
}
