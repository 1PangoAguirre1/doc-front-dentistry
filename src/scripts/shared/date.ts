export function getBogotaFormattedDate(now: Date = new Date()): string {
  return now.toLocaleDateString('es-CO', {
    timeZone: 'America/Bogota',
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
  });
}

export function renderHeaderDate(selector = '#date', now: Date = new Date()): void {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;

  el.textContent = getBogotaFormattedDate(now);
}
