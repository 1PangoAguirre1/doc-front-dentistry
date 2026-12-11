import { SELECTORS } from './selectors';

const TIME_ZONE = 'America/Bogota';

const setText = (selector: string, text: string): void => {
  const element = document.querySelector<HTMLElement>(selector);
  if (element) element.textContent = text;
};

/** La fecha se calcula en el navegador (en el build/SSR quedaba fija o en otra zona). */
export function renderDate(now: Date = new Date()): void {
  setText(
    SELECTORS.date,
    new Intl.DateTimeFormat('es-CO', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      timeZone: TIME_ZONE,
    }).format(now),
  );
}

export function renderSession(session: {
  dentist: { name: string };
  branch: { name: string };
}): void {
  setText(SELECTORS.professional, session.dentist.name);
  setText(SELECTORS.branch, session.branch.name);
}
