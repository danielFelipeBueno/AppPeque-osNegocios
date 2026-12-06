/** Comparte un enlace con el menú nativo del celular; si no hay, lo copia o abre WhatsApp. */
export async function compartirEnlace(d: { title: string; text: string; url: string }, boton?: HTMLElement) {
  const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
  if (nav.share) {
    try { await nav.share(d); return; } catch (e) { if ((e as Error).name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(`${d.text} ${d.url}`);
    if (boton) {
      const antes = boton.textContent;
      boton.textContent = '¡Enlace copiado! Pégalo en tus chats';
      setTimeout(() => (boton.textContent = antes), 2500);
    }
  } catch {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${d.text} ${d.url}`)}`, '_blank', 'noopener');
  }
}
