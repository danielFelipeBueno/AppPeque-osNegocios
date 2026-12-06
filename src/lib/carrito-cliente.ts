// Carrito en el navegador: guarda en localStorage, pinta el cajón y arma el pedido de WhatsApp.
import { NEGOCIO, PROMOS, CICLO, ESTRELLAS } from '../data/config';
import { calcularTotales } from './promos';
import { cop } from './format';
import { botellaSVG } from './botella';
import { mapaProductos, type ProdCliente } from './datos-cliente';
import { estrellasGanadas } from './estrellas';
import { miCodigo, saldo } from './estrellas-cliente';

const CLAVE = 'alejandria:carrito:v2';
const CLAVE_DATOS = 'alejandria:datos';
/** Una línea de canje lleva `canje: true` y su costo en `estrellas`. */
type ProdLinea = ProdCliente & { canje?: boolean; estrellas?: number };
type Linea = { q: number; p: ProdLinea };
type Carrito = Record<string, Linea>;

export const leer = (): Carrito => {
  try { return JSON.parse(localStorage.getItem(CLAVE) || '{}'); } catch { return {}; }
};
const guardar = (c: Carrito) => {
  localStorage.setItem(CLAVE, JSON.stringify(c));
  document.dispatchEvent(new CustomEvent('carrito:cambio'));
};

export async function agregar(id: string, n = 1, variante?: string) {
  const c = leer();
  if (variante) id = `${id}:${variante}`;
  if (!c[id]) {
    const [base, codigo] = id.split(':');
    const orig = (await mapaProductos()).get(base);
    if (!orig) return null;
    const v = orig.variants?.find((x) => x.code === codigo);
    const p = v ? { ...orig, id, code: v.code, name: `${orig.name} · ${v.label}`, variants: undefined } : orig;
    c[id] = { q: 0, p };
  }
  c[id].q = Math.max(0, c[id].q + n);
  const p = c[id].p;
  if (!c[id].q) delete c[id];
  guardar(c);
  return p;
}

/** Agrega un premio del catálogo especial (se paga con estrellas). */
export function agregarCanje(p: ProdLinea, n = 1) {
  const c = leer();
  const id = `canje~${p.id}`;
  c[id] ??= { q: 0, p: { ...p, id, canje: true, price: 0, priceList: 0, variants: undefined } };
  c[id].q = Math.max(0, c[id].q + n);
  if (!c[id].q) delete c[id];
  guardar(c);
  return p;
}

const lineas = (c = leer()) => Object.values(c).filter((l) => l && l.p && l.q > 0);
const compras = (c = leer()) => lineas(c).filter((l) => !l.p.canje);
const canjes = (c = leer()) => lineas(c).filter((l) => l.p.canje);
const cuenta = () => lineas().reduce((s, l) => s + l.q, 0);
const subtotal = (c = leer()) => compras(c).reduce((s, l) => s + l.p.price * l.q, 0);
const ahorroCatalogo = () => compras().reduce((s, l) => s + (l.p.priceList - l.p.price) * l.q, 0);
export const estrellasEnCanje = () => canjes().reduce((s, l) => s + (l.p.estrellas || 0) * l.q, 0);

const datos = () => {
  try { return JSON.parse(localStorage.getItem(CLAVE_DATOS) || '{}'); } catch { return {}; }
};

function numeroPedido() {
  const k = 'alejandria:pedido';
  let n = sessionStorage.getItem(k);
  if (!n) { n = 'ALX-' + Math.floor(1000 + Math.random() * 9000); sessionStorage.setItem(k, n); }
  return n;
}

export function mensajePedido(form: Record<string, string>) {
  const enBogota = form.ciudad === 'Bogotá';
  const t = calcularTotales(subtotal(), enBogota);
  const codigo = miCodigo();
  const refGuardado = localStorage.getItem('alejandria:ref');
  const ref = refGuardado && refGuardado !== codigo ? refGuardado : null;
  const ganadas = estrellasGanadas(t.total);
  const enCanje = estrellasEnCanje();
  const fila = (l: Linea) => l.p.canje
    ? `• ${l.q}× ${l.p.name}${l.p.code ? ` (${cap(l.p.brand)} cód. ${l.p.code})` : ''} — canje ★${(l.p.estrellas || 0) * l.q}`
    : `• ${l.q}× ${l.p.name}${l.p.size ? ' ' + l.p.size : ''} (${cap(l.p.brand)} cód. ${l.p.code}) — ${cop(l.p.price * l.q)}`;
  const filas = compras().map(fila);
  const filasCanje = canjes().map(fila);
  const partes = [
    `¡Hola ${NEGOCIO.nombre}! Quiero hacer este pedido 📚`,
    `*Pedido ${numeroPedido()} · ${CICLO.nombre}*`,
    '',
    ...filas,
    '',
    `Subtotal: ${cop(t.subtotal)}`,
    t.descuento ? `Descuento ${PROMOS.descuentoPct}% Bogotá: −${cop(t.descuento)}` : null,
    `Envío: ${t.envioGratis ? 'GRATIS' : 'por confirmar'}`,
    `*Total: ${cop(t.total)}*`,
    ...(filasCanje.length ? ['', '*Canje de estrellas ⭐*', ...filasCanje] : []),
    '',
    `⭐ Código de estrellas: ${codigo}`,
    ganadas ? `Con este pedido gano ★${ganadas}` : null,
    enCanje ? `Canjeo ★${enCanje}` : null,
    '',
    `Nombre: ${form.nombre || '—'}`,
    `Ciudad: ${form.ciudad === 'Otra' ? form.otraCiudad || 'Otra' : form.ciudad}${form.barrio ? ` · ${form.barrio}` : ''}`,
    `Pago: ${form.pago}`,
    form.regalo ? '🎁 Es para regalo (sin precio, envuelto por favor)' : null,
    form.nota ? `Nota: ${form.nota}` : null,
    ref ? `Vengo de parte de: ${ref}` : null,
  ];
  return partes.filter((x): x is string => x !== null).filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n').replace(/\n{3,}/g, '\n\n');
}

export const enlaceWA = (texto: string) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ───────── Interfaz ───────── */

function pintarContadores() {
  const n = cuenta();
  document.querySelectorAll<HTMLElement>('[data-contador]').forEach((el) => {
    el.textContent = String(n);
    el.dataset.n = String(n);
  });
}

function meta(titulo: string, falta: number, total: number, logrado: string) {
  const p = Math.min(100, Math.round(((total - falta) / total) * 100));
  return `<div class="meta ${falta === 0 ? 'lograda' : ''}">
    ${falta === 0 ? `✓ <strong>${logrado}</strong>` : `${titulo.replace('{x}', `<strong>${cop(falta)}</strong>`)}`}
    <div class="meta-barra" aria-hidden="true"><span style="--p:${p}%"></span></div>
  </div>`;
}

function pintarCajon() {
  const cuerpo = document.getElementById('cajon-cuerpo');
  const pie = document.getElementById('cajon-pie');
  const acciones = document.getElementById('cajon-acciones');
  if (!cuerpo || !pie) return;
  const ls = lineas();
  if (acciones) acciones.hidden = !ls.length;
  if (!ls.length) {
    cuerpo.innerHTML = `<div class="vacio">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>
      <p style="font-family:var(--f-titulo);font-size:1.3rem;color:var(--tinta)">Tu pedido está en blanco</p>
      <p>Como un cuaderno nuevo. Empieza por los más pedidos o descubre tu aroma con el test.</p>
      <a class="btn btn-linea btn-peq" href="${base()}catalogo">Ver el catálogo</a>
      <a class="btn btn-primario btn-peq" href="${base()}test-de-perfume" style="margin-top:.5rem">Hacer el test de aroma</a>
    </div>`;
    pie.hidden = true;
    return;
  }
  pie.hidden = false;
  const st = subtotal();
  const f = obtenerForm();
  const t = calcularTotales(st, f.ciudad === 'Bogotá');
  const ahorro = ahorroCatalogo();
  const ganadas = estrellasGanadas(t.total);
  const enCanje = estrellasEnCanje();
  cuerpo.innerHTML = `
    <div class="metas">
      ${meta('Te faltan {x} para <strong>envío gratis</strong>', t.faltaEnvio, PROMOS.envioGratisDesde, '¡Tienes envío gratis!')}
      ${meta(`Te faltan {x} para tu <strong>${PROMOS.descuentoPct}% de descuento</strong> (${PROMOS.descuentoZona})`, t.faltaDescuento, PROMOS.descuentoDesde, `¡${PROMOS.descuentoPct}% de descuento desbloqueado${f.ciudad === 'Bogotá' ? '' : ' (para entregas en Bogotá)'}!`)}
    </div>
    <div class="meta meta-estrellas">
      ⭐ ${ganadas ? `Con este pedido sumas <strong>★${ganadas}</strong>` : `Suma <strong>★1</strong> por cada ${cop(ESTRELLAS.porCada)}`}${enCanje ? ` · canjeas <strong>★${enCanje}</strong>` : ''}
      <span class="meta-saldo" data-saldo></span>
    </div>
    ${ls.map((l) => `<div class="linea${l.p.canje ? ' linea-canje' : ''}">
      <div class="linea-img" style="--c:${l.p.color}">${botellaSVG(l.p)}</div>
      <div>
        <div class="linea-nombre">${l.p.name}</div>
        <div class="linea-sub">${l.p.canje ? `Canje · ★${l.p.estrellas} c/u` : `${cap(l.p.brand)} · cód. ${l.p.code}${l.p.size ? ' · ' + l.p.size : ''} · ${cop(l.p.price)}`}</div>
        <div class="cant" role="group" aria-label="Cantidad de ${l.p.name}">
          <button type="button" data-menos="${l.p.id}" aria-label="Quitar uno">−</button>
          <span>${l.q}</span>
          <button type="button" data-mas="${l.p.id}" aria-label="Agregar uno">+</button>
        </div>
      </div>
      <strong>${l.p.canje ? `★${(l.p.estrellas || 0) * l.q}` : cop(l.p.price * l.q)}</strong>
    </div>`).join('')}
    ${ahorro > 0 ? `<p class="mono" style="margin-top:1rem;color:var(--salvia)">Ahorras ${cop(ahorro)} frente al precio de catálogo</p>` : ''}
  `;
  saldo().then((s) => {
    const el = cuerpo.querySelector<HTMLElement>('[data-saldo]');
    if (!el || s === null) return;
    el.innerHTML = ` · tu saldo: <strong>★${s}</strong>${enCanje > s ? ' <em>(no te alcanza para todo el canje)</em>' : ''}`;
  });
  const tot = document.getElementById('totales');
  if (tot) tot.innerHTML = `
    <div><span>Subtotal</span><span>${cop(t.subtotal)}</span></div>
    ${t.descuento ? `<div class="verde"><span>Descuento ${PROMOS.descuentoPct}% Bogotá</span><span>−${cop(t.descuento)}</span></div>` : ''}
    <div><span>Envío</span><span class="${t.envioGratis ? 'verde' : ''}">${t.envioGratis ? 'Gratis' : 'Se confirma por WhatsApp'}</span></div>
    <div class="total"><span>Total</span><span>${cop(t.total)}</span></div>`;
}

function obtenerForm(): Record<string, string> {
  const form = document.getElementById('form-pedido') as HTMLFormElement | null;
  if (!form) return datos();
  const fd = new FormData(form);
  const o: Record<string, string> = {};
  fd.forEach((v, k) => (o[k] = String(v)));
  return o;
}

const base = () => (document.documentElement.dataset.base || '/');

export function abrirCajon() {
  document.documentElement.classList.add('cajon-abierto');
  pintarCajon();
  setTimeout(() => (document.querySelector('#cajon .cajon-cab button') as HTMLElement | null)?.focus(), 50);
}
export function cerrarCajon() { document.documentElement.classList.remove('cajon-abierto'); }

let toastTimer: number | undefined;
function toast(msg: string) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.querySelector('span')!.textContent = msg;
  t.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove('visible'), 3500);
}

export function iniciarCarrito() {
  // Referidos: ?ref=nombre se recuerda para el mensaje de WhatsApp.
  const ref = new URLSearchParams(location.search).get('ref');
  if (ref) localStorage.setItem('alejandria:ref', ref.slice(0, 40));

  pintarContadores();
  document.addEventListener('carrito:cambio', () => { pintarContadores(); pintarCajon(); });

  document.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-agregar],[data-mas],[data-menos],[data-abrir-carrito],[data-cerrar-carrito]');
    if (!el) return;
    if (el.dataset.agregar) {
      agregar(el.dataset.agregar, 1, el.dataset.variante || undefined).then((p) => toast(`${p?.name ?? 'Producto'} quedó en tu pedido`));
      el.classList.add('pulso');
      setTimeout(() => el.classList.remove('pulso'), 400);
    } else if (el.dataset.mas) agregar(el.dataset.mas, 1);
    else if (el.dataset.menos) agregar(el.dataset.menos, -1);
    else if ('abrirCarrito' in el.dataset) abrirCajon();
    else if ('cerrarCarrito' in el.dataset) cerrarCajon();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarCajon(); });

  const form = document.getElementById('form-pedido') as HTMLFormElement | null;
  if (form) {
    const d = datos();
    for (const [k, v] of Object.entries(d)) {
      const campo = form.elements.namedItem(k) as HTMLInputElement | null;
      if (!campo) continue;
      if (campo.type === 'checkbox') campo.checked = !!v; else campo.value = String(v);
    }
    const sync = () => {
      const o = obtenerForm();
      localStorage.setItem(CLAVE_DATOS, JSON.stringify(o));
      const otra = form.querySelector<HTMLElement>('[data-otra-ciudad]');
      if (otra) otra.hidden = o.ciudad !== 'Otra';
      pintarCajon();
    };
    form.addEventListener('input', sync);
    form.addEventListener('change', sync);
    sync();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const texto = mensajePedido(obtenerForm());
      window.open(enlaceWA(texto), '_blank', 'noopener');
      const copia = document.getElementById('copia-pedido');
      if (copia) { copia.hidden = false; (copia.querySelector('textarea') as HTMLTextAreaElement).value = texto; }
    });
  }
}
