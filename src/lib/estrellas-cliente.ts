// Estrellas en el navegador: código personal y consulta de la libreta.
import { ESTRELLAS } from '../data/config';

const CLAVE = 'alejandria:codigo';
const ALFABETO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export const normalizarCodigo = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^EST/, '').slice(0, 5);
export const formatoCodigo = (s: string) => `EST-${normalizarCodigo(s)}`;
export const codigoValido = (s: string) => normalizarCodigo(s).length === 5;

/** Código de estrellas de este celular (se crea la primera vez que se necesita). */
export function miCodigo(crear = true): string | null {
  let c = localStorage.getItem(CLAVE);
  if (!c && crear) {
    const r = crypto.getRandomValues(new Uint32Array(5));
    c = 'EST-' + Array.from(r, (n) => ALFABETO[n % ALFABETO.length]).join('');
    localStorage.setItem(CLAVE, c);
  }
  return c;
}
export function usarCodigo(c: string) {
  localStorage.setItem(CLAVE, formatoCodigo(c));
  document.dispatchEvent(new CustomEvent('estrellas:codigo'));
}

let libreta: Promise<Map<string, number>> | null = null;
/** Lee la libreta (CSV: codigo,estrellas). */
export function leerLibreta() {
  if (!libreta) {
    const base = document.documentElement.dataset.base || '/';
    const fuente = ESTRELLAS.libretaCSV || `${base}estrellas.csv`;
    libreta = fetch(fuente, { cache: 'no-store' })
      .then((r) => (r.ok ? r.text() : ''))
      .then((t) => {
        const m = new Map<string, number>();
        for (const fila of t.split(/\r?\n/)) {
          const [c, n] = fila.split(/[,;\t]/).map((x) => x.trim().replace(/^"|"$/g, ''));
          const num = Number(n);
          if (c && codigoValido(c) && Number.isFinite(num)) m.set(formatoCodigo(c), (m.get(formatoCodigo(c)) || 0) + num);
        }
        return m;
      })
      .catch(() => new Map());
  }
  return libreta;
}
/** Saldo confirmado del código, o null si no aparece en la libreta. */
export async function saldo(codigo = miCodigo(false)) {
  if (!codigo) return null;
  const m = await leerLibreta();
  return m.has(codigo) ? m.get(codigo)! : null;
}
