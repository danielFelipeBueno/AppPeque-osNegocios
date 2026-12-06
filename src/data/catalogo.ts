import productos from './products.json';

export interface Producto {
  id: string; brand: 'natura' | 'avon' | 'yanbal'; name: string; line: string;
  category: string; family: string | null; gender: 'ella' | 'el' | 'unisex';
  size: string; priceList: number; price: number; color: string;
  bestseller?: boolean; occasions: string[]; desc: string;
}

export const PRODUCTOS = productos as Producto[];

export const MARCAS = {
  natura: { nombre: 'Natura', termino: 'ciclo', intro: 'Biodiversidad brasileña, fórmulas veganas y repuestos que cuidan el planeta. Kaiak, Essencial, Ekos, Tododia y Chronos.', color: '#b4532f' },
  avon: { nombre: 'Avon', termino: 'ciclo', intro: 'Clásicos que todos recuerdan y precios que se agradecen. Far Away, Imari, Black Suede, Anew y Power Stay.', color: '#8c1f3d' },
  yanbal: { nombre: 'Yanbal', termino: 'campaña', intro: 'Perfumería con carácter y joyería para regalar. Ohm, Gaia, Osadía, Ccori y Temptation.', color: '#c99a2e' },
} as const;

export const CATEGORIAS: Record<string, string> = {
  perfumeria: 'Perfumería',
  rostro: 'Cuidado facial',
  cuerpo: 'Cuerpo y baño',
  maquillaje: 'Maquillaje',
  cabello: 'Cabello',
  ninos: 'Niños y bebés',
};

export const FAMILIAS: Record<string, string> = {
  floral: 'Floral', ambar: 'Oriental · ámbar', amaderado: 'Amaderado', citrico: 'Cítrico',
  fresco: 'Fresco · acuático', gourmand: 'Gourmand', chipre: 'Chipre',
};

export const ahorro = (p: Producto) => p.priceList - p.price;
export const ahorroPct = (p: Producto) => Math.round((1 - p.price / p.priceList) * 100);
export const numFicha = (p: Producto) => 'Nº ' + String(PRODUCTOS.indexOf(p) + 1).padStart(3, '0');

/* Páginas de aterrizaje SEO: una URL por intención de búsqueda. */
export interface Landing {
  slug: string; h1: string; title: string; description: string; antetitulo: string;
  intro: string; filtro: (p: Producto) => boolean; faqs?: { q: string; a: string }[];
}

const faqMarca = (m: string, termino: string) => [
  { q: `¿Eres tienda oficial de ${m}?`, a: `No. Alejandría es una consultora independiente: compro directamente a ${m} con mi código de consultora y te lo entrego. No somos tienda oficial ni estamos afiliadas a la marca.` },
  { q: `¿Cuándo cambia el catálogo de ${m}?`, a: `${m} renueva su catálogo cada ${termino} (aprox. cada 3 semanas). Esta página se actualiza en cada ${termino} con los precios vigentes.` },
  { q: `¿Los productos ${m} son originales?`, a: 'Sí, 100 %. Llegan sellados y con su lote. Si alguna vez un producto no es original, te devolvemos el dinero completo.' },
];

export const LANDINGS: Landing[] = [
  { slug: 'natura', antetitulo: 'Catálogo Natura · Colombia', h1: 'Natura en Bogotá, más cerca y a mejor precio', title: 'Catálogo Natura en Bogotá | Pide por WhatsApp – Alejandría', description: 'Kaiak, Essencial, Ekos y Tododia con precio por debajo del catálogo. Pide por WhatsApp. Envío gratis desde $150.000 y 15% off en Bogotá desde $200.000.', intro: MARCAS.natura.intro, filtro: (p) => p.brand === 'natura', faqs: faqMarca('Natura', 'ciclo') },
  { slug: 'avon', antetitulo: 'Revista Avon · Colombia', h1: 'Avon a domicilio, sin esperar a la próxima visita', title: 'Revista Avon Ciclo Actual | Pedido por WhatsApp en Bogotá – Alejandría', description: 'Far Away, Imari, Black Suede y Anew más baratos que en la revista. Pide por WhatsApp y recibe en Bogotá. 15% de descuento desde $200.000.', intro: MARCAS.avon.intro, filtro: (p) => p.brand === 'avon', faqs: faqMarca('Avon', 'ciclo') },
  { slug: 'yanbal', antetitulo: 'Catálogo Yanbal · Colombia', h1: 'Yanbal con asesoría de verdad', title: 'Catálogo Yanbal Campaña Actual | Consultora en Bogotá – Alejandría', description: 'Ohm, Gaia, Osadía y Ccori originales, con precio por debajo del catálogo. Pide por WhatsApp. Envío gratis desde $150.000.', intro: MARCAS.yanbal.intro, filtro: (p) => p.brand === 'yanbal', faqs: [...faqMarca('Yanbal', 'campaña'), { q: '¿Se escribe Yanbal o "Yambal"?', a: 'La marca se escribe Yanbal, con n. Mucha gente la busca como "yambal" o "jambal": es la misma marca y aquí la encuentras.' }] },
  { slug: 'perfumes-mujer', antetitulo: 'Perfumería', h1: 'Perfumes para mujer', title: 'Perfumes para Mujer Natura, Avon y Yanbal | Bogotá – Alejandría', description: 'Florales, ámbar, gourmand y chipre de Natura, Avon y Yanbal con precio de consultora. ¿No sabes cuál? Haz el test de aroma gratis.', intro: 'Elige por familia olfativa o deja que el test de aroma lo haga por ti. Todos con precio por debajo del catálogo.', filtro: (p) => p.category === 'perfumeria' && p.gender !== 'el' },
  { slug: 'perfumes-hombre', antetitulo: 'Perfumería', h1: 'Perfumes para hombre', title: 'Perfumes para Hombre: Kaiak, Ohm, Black Suede | Bogotá – Alejandría', description: 'Kaiak, Essencial, Ohm, Temptation y Black Suede con precio de consultora y entrega en Bogotá. Ideal para regalar.', intro: 'De lo fresco acuático a lo amaderado intenso: los clásicos masculinos de catálogo que nunca fallan como regalo.', filtro: (p) => p.category === 'perfumeria' && p.gender !== 'ella' },
  { slug: 'cuidado-corporal', antetitulo: 'Cuerpo y baño', h1: 'Cuidado corporal', title: 'Cremas y Aceites Corporales Ekos, Tododia | Bogotá – Alejandría', description: 'Ekos, Tododia y Avon Care: hidratación para el frío bogotano con precio de consultora.', intro: 'Cremas, aceites y rituales de baño para consentirte (o consentir a alguien).', filtro: (p) => p.category === 'cuerpo' },
  { slug: 'cuidado-facial', antetitulo: 'Cuidado facial', h1: 'Cuidado facial', title: 'Cuidado Facial Chronos, Anew y Yanbal | Bogotá – Alejandría', description: 'Sérums, cremas antiedad e hidratantes. Haz el test de tipo de piel y arma tu rutina.', intro: '¿No sabes por dónde empezar? Haz el test de tipo de piel y te armamos la rutina.', filtro: (p) => p.category === 'rostro' },
  { slug: 'maquillaje', antetitulo: 'Maquillaje', h1: 'Maquillaje', title: 'Maquillaje Natura Una, Avon Power Stay y Yanbal | Alejandría', description: 'Bases, labiales y pestañinas de catálogo con precio de consultora y entrega en Bogotá.', intro: 'Bases, labiales de larga duración y pestañinas. Te ayudamos a escoger el tono por WhatsApp.', filtro: (p) => p.category === 'maquillaje' },
  { slug: 'regalos-menos-de-100000', antetitulo: 'Regalos', h1: 'Regalos por menos de $100.000', title: 'Regalos por menos de $100.000: Perfumes y Kits | Bogotá – Alejandría', description: 'Ideas de regalo de Natura, Avon y Yanbal por menos de $100.000, envueltas y con entrega en Bogotá. Amigo secreto, cumpleaños y más.', intro: 'Detalles que se ven caros sin serlo. Perfectos para amigo secreto, cumpleaños o "porque sí".', filtro: (p) => p.price < 100_000 },
];
