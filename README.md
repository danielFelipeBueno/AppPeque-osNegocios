# Alejandría · La biblioteca de la belleza por catálogo

Tienda web de una consultora independiente de **Natura, Avon y Yanbal**. Precios por debajo del catálogo,
pedido por WhatsApp y una sala de experiencias que se pueden compartir: tests de aroma, de regalo, de piel y de signo.

## Qué incluye

- **Catálogo** con búsqueda tolerante a errores ("yambal" encuentra Yanbal, "kayak" encuentra Kaiak) y filtros por marca, categoría, familia olfativa, para quién, precio y orden.
- **Pedido por WhatsApp**:
  - el carrito se guarda en el celular;
  - unas barras muestran cuánto falta para el **envío gratis (desde $150.000)** y para el **15% de descuento en Bogotá (desde $200.000)**;
  - antes de enviar se piden los datos de entrega y el mensaje llega armado, con número de pedido.
- **Sala de descubrimiento** (`/descubre`):
  - `/test-de-perfume`: ¿Qué manuscrito eres? (7 familias olfativas). Incluye "reta a una amiga" con % de compatibilidad.
  - `/buscador-de-regalos`: El Oráculo del Regalo, con modo "indirecta".
  - `/test-tipo-de-piel`: Tu Ritual de Cuidado.
  - `/tu-aroma-segun-tu-signo`: astrología olfativa con un ritual nuevo cada mes.
  - Cada resultado genera una **tarjeta 1080×1920** para historias y tiene su propia página para compartir, con vista previa en WhatsApp.
- **SEO**:
  - páginas por marca y categoría (`/natura`, `/perfumes-hombre`, `/regalos-menos-de-100000`…);
  - una ficha por producto con datos estructurados `Product`;
  - preguntas frecuentes con `FAQPage`;
  - sitemap, Open Graph y textos pensados para las búsquedas reales en Colombia.
- **Confianza**: precio de catálogo al lado del nuestro, guía "¿es original?", página "quién soy", términos y aviso de consultora independiente.

## Editar el negocio

| Qué | Dónde |
|---|---|
| WhatsApp, redes, nombre | `src/data/config.ts` → `NEGOCIO` |
| Montos de envío gratis y descuento | `src/data/config.ts` → `PROMOS` |
| Ciclo vigente y fecha de cierre | `src/data/config.ts` → `CICLO` |
| Productos y precios | `src/data/products.json` |
| Preguntas y resultados de los tests | `src/data/quizzes.ts` |
| Páginas de marca y categoría | `src/data/catalogo.ts` → `LANDINGS` |

> ⚠️ Los productos de `products.json` son **de ejemplo**, con precios de muestra. Hay que reemplazarlos por el catálogo real.

Cada producto en `products.json` lleva estos campos:

```json
{"id":"yan-ohm","brand":"yanbal","name":"Ohm","line":"Ohm","category":"perfumeria",
 "family":"amaderado","gender":"el","size":"90 ml","priceList":189900,"price":164900,
 "color":"#203a4c","bestseller":true,"occasions":["diario","regalo"],"desc":"…"}
```

- `category`: `perfumeria`, `rostro`, `cuerpo`, `maquillaje`, `cabello` o `ninos`.
- `family`: `floral`, `ambar`, `amaderado`, `citrico`, `fresco`, `gourmand`, `chipre` o `null`.
- `gender`: `ella`, `el` o `unisex`.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera /dist (sitio estático)
```

Para regenerar las imágenes de vista previa (`public/og`):

```bash
npm run build && npx astro preview &
npm run og
```

## Publicar

`dist/` es un sitio estático: sirve en Netlify, Vercel, Cloudflare Pages o GitHub Pages.

- Define la variable `SITE` con el dominio final (ej. `SITE=https://alejandria.com.co npm run build`).
- Si se publica en una subcarpeta, usa también `BASE_PATH=/subcarpeta`.

## Pendientes antes de lanzar

- [ ] Número de WhatsApp real y redes en `config.ts`.
- [ ] Catálogo real (productos, precios y, si es posible, fotos).
- [ ] Historia, foto y código de consultora en `/quien-soy`.
- [ ] Datos legales del vendedor en `/terminos` (revisión de un abogado).
- [ ] Confirmar con cada marca su política sobre sitios propios y precios por debajo del catálogo.
- [ ] Dominio, Google Search Console y Google Business Profile (área de servicio Bogotá).
