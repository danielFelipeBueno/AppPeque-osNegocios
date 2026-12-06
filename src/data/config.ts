// Configuración del negocio: edita aquí sin tocar el resto del código.
export const NEGOCIO = {
  nombre: 'Alejandría',
  lema: 'La biblioteca de la belleza por catálogo',
  // Número de WhatsApp en formato internacional sin "+" ni espacios.
  whatsapp: '573162945869',
  whatsappVisible: '+57 316 294 5869',
  ciudadBase: 'Bogotá',
  instagram: 'https://instagram.com/',
  tiktok: 'https://tiktok.com/',
  marcas: ['Natura', 'Avon', 'Yanbal'],
};

export const PROMOS = {
  envioGratisDesde: 150_000, // COP
  descuentoDesde: 200_000, // COP
  descuentoPct: 15,
  descuentoZona: 'Bogotá',
};

export const CICLO = {
  // Actualiza cada ciclo/campaña de catálogo.
  nombre: 'Ciclo 17 · 2026',
  cierre: '2026-12-21',
};

/** Precio Alejandría = precio del catálogo vigente − este % (redondeado a la centena). */
export const PRECIOS = {
  descuentoConsultora: 10,
  redondeo: 100,
};

/** Catálogos de origen (enlaces de la consultora). */
export const CATALOGOS = {
  natura: { nombre: 'Natura · Ciclo 17B 2026', url: 'https://encurtador.naturaavon.com/l4AMR20' },
  avon: { nombre: 'Avon · Ciclo 17-B 2026', url: 'https://short.natura.com/uLKCC3G' },
  yanbal: { nombre: 'Yanbal · Campaña 13 2026', url: 'https://nuevasrevistas.com/co/catalogo-yanbal-campana-13/' },
};

/**
 * Estrellas de Alejandría (programa de puntos).
 * Se ganan con cada pedido entregado y se canjean por productos del catálogo especial (/estrellas).
 * La consultora lleva la libreta: una hoja con dos columnas, `codigo` y `estrellas`.
 */
export const ESTRELLAS = {
  porCada: 10_000, // 1 estrella por cada $10.000 del total pagado
  valor: 500, // a cuántos pesos equivale 1 estrella al poner precio a los premios (≈ 5 % de retorno)
  bienvenida: 5, // de regalo con el primer pedido entregado
  referido: 10, // para quien recomienda, cuando su referida recibe su primer pedido
  vigenciaMeses: 12,
  /**
   * Enlace CSV de la libreta en Google Sheets (Archivo → Compartir → Publicar en la web → CSV).
   * Vacío: se usa public/estrellas.csv.
   */
  libretaCSV: '',
};
