import '../logout';
import { renderHeaderDate } from '../shared/date';

import { getCatalogs } from '../../lib/api/services/catalog';
import { createRecord } from '../../lib/api/services/records';
import { getSession } from '../../lib/api/services/session';
import { FormController } from './application/form-controller';
import { buildDiagnosisIndex } from './domain/diagnosis';
import { MESSAGES } from './messages';
import { renderCatalogs } from './presentation/catalog-renderer';
import { resolveDom } from './presentation/dom';
import { bindFormEvents } from './presentation/events';
import { createFormView } from './presentation/form-view';
import { renderSession } from './presentation/header';
import { SELECTORS } from './presentation/selectors';

function reportInitError(error: unknown): void {
  console.error('Error al inicializar el formulario:', error);

  const message = document.querySelector(SELECTORS.message);
  if (message) message.textContent = MESSAGES.initFailed;
}

/** Composition root: único lugar donde se cablean las capas. */
async function bootstrap(): Promise<void> {
  try {
    renderHeaderDate();

    const dom = resolveDom();
    const [catalogs, session] = await Promise.all([getCatalogs(), getSession()]);

    renderCatalogs(dom, catalogs);
    renderSession(session);

    const controller = new FormController(
      createFormView(dom),
      buildDiagnosisIndex(catalogs.cie10),
      createRecord,
      dom.manualDatetime
        ? { getManualDatetime: () => dom.manualDatetime?.value ?? null }
        : undefined,
    );

    bindFormEvents(dom, controller);
    controller.start();
  } catch (error) {
    reportInitError(error);
  }
}

void bootstrap();
