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
| Productos | `src/data/products.json` (generado por `scripts/importar-catalogo.py`) |
| Preguntas y resultados de los tests | `src/data/quizzes.ts` |
| Páginas de marca y categoría | `src/data/catalogo.ts` → `LANDINGS` |

| Descuento de la consultora sobre el catálogo | `src/data/config.ts` → `PRECIOS` (10 % por defecto) |

### Catálogo real (Natura y Avon Ciclo 17B 2026, Yanbal Campaña 13 2026)

`products.json` tiene **1367 productos reales** (Natura 620, Avon 509, Yanbal 238), sacados de los PDF/páginas oficiales del ciclo. 155 fichas agrupan tonos, letras u opciones como variantes y 89 son kits.

Cada producto guarda `priceRegular` (precio tachado del catálogo) y `priceCatalog` (precio del ciclo). **El precio Alejandría se calcula solo**: precio del ciclo − `PRECIOS.descuentoConsultora` %, redondeado a `PRECIOS.redondeo`. Cambiar ese número cambia toda la tienda.

Para cargar un ciclo nuevo:

```bash
# 1. Extraer los productos a JSON (uno o varios archivos con el mismo formato que products.json)
python3 scripts/importar-catalogo.py carpeta/con/jsons      # limpia, quita duplicados, agrupa variantes y elige favoritos
# 2. Miniaturas de cada página del catálogo (sección "Así aparece en el catálogo")
python3 scripts/miniaturas.py --natura natura.pdf --avon avon.pdf --yanbal carpeta_paginas_yanbal
```

Campos: `id`, `code`, `brand`, `name`, `line`, `type`, `category` (`perfumeria`, `rostro`, `cuerpo`, `maquillaje`, `cabello`, `ninos`, `hombre-cuidado`, `joyeria`, `hogar`, `accesorios`), `family`, `gender`, `size`, `priceRegular`, `priceCatalog`, `promo`, `isKit`, `includes`, `page`, `variants`…

## Estrellas de Alejandría (programa de puntos)

- Reglas en `src/data/config.ts` → `ESTRELLAS`: 1 estrella por cada $10.000 pagados, 5 de bienvenida, 10 por referida; 1 estrella ≈ $500 al poner precio a los premios.
- Catálogo especial en `src/data/recompensas.ts`: lista de `id` de productos (el costo en estrellas se calcula solo, o se fija a mano) y premios propios (`EXTRAS`).
- Cada celular recibe un código `EST-XXXXX` que viaja en el mensaje de WhatsApp de cada pedido, junto con las estrellas ganadas y los canjes.
- **La libreta**: un archivo con dos columnas, `codigo,estrellas`. Lo más fácil es una hoja de Google Sheets publicada como CSV (Archivo → Compartir → Publicar en la web → CSV) y pegar el enlace en `ESTRELLAS.libretaCSV`; así se actualiza desde el celular sin volver a publicar el sitio. Si se deja vacío, se lee `public/estrellas.csv`.
- En la hoja va **solo** el código y el saldo (nada de nombres ni teléfonos): es pública. El canje se confirma siempre por el WhatsApp que usa ese código.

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
