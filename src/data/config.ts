// Configuración del negocio: edita aquí sin tocar el resto del código.
export const NEGOCIO = {
  nombre: 'Alejandría',
  lema: 'La biblioteca de la belleza por catálogo',
  // Número de WhatsApp en formato internacional sin "+" ni espacios.
  whatsapp: '573000000000',
  whatsappVisible: '+57 300 000 0000',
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
