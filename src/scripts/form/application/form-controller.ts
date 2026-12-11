import { ApiError } from '../../../lib/api/services/records';
import { MESSAGES } from '../messages';
import type { DiagnosisIndex } from '../domain/diagnosis';
import { buildPayload } from '../domain/payload';
import {
  createEnabledPredicate,
  getViolations,
  isEffective,
  isEmptyPlan,
  planCleanup,
} from '../domain/rules';
import { buildSummary } from '../domain/summary';
import { AMBIENTATION_ACTIVITY_ID } from '../domain/catalog-policy';
import type { FormState } from '../domain/types';
import { validate } from '../domain/validation';
import type { FormView, SubmitRecord } from './ports';

export interface FormControllerOptions {
  getManualDatetime?: () => string | null;
}

const formatBullets = (messages: readonly string[]): string =>
  messages.map((message) => `• ${message}`).join(' ');

function describeSubmitError(error: unknown): string {
  if (error instanceof ApiError) {
    // Estado siempre; el cuerpo puede traer datos del paciente: sólo en desarrollo.
    console.error('Error al guardar el registro:', {
      status: error.status,
      ...(import.meta.env.DEV ? { body: error.body } : {}),
    });
    return error.status >= 500 ? MESSAGES.serverError : MESSAGES.saveRejected;
  }

  console.error('Error de red al guardar el registro:', error);
  return MESSAGES.connectionFailed;
}

/**
 * Orquesta: leer pantalla -> aplicar reglas (dominio) -> pedir pintar.
 * No toca el DOM ni hace fetch: ambos llegan por inyección.
 */
export class FormController {
  private readonly view: FormView;
  private readonly diagnoses: DiagnosisIndex;
  private readonly submitRecord: SubmitRecord;
  private readonly getManualDatetime?: () => string | null;

  private notice = '';
  private submitting = false;

  constructor(
    view: FormView,
    diagnoses: DiagnosisIndex,
    submitRecord: SubmitRecord,
    options?: FormControllerOptions,
  ) {
    this.view = view;
    this.diagnoses = diagnoses;
    this.submitRecord = submitRecord;
    this.getManualDatetime = options?.getManualDatetime;
  }

  start(): void {
    this.render();
  }

  onTypeChange(): void {
    this.notice = '';
    this.render();
  }

  onAttentionChange(): void {
    this.render();
  }

  onActivityChange(activityId: string | null): void {
    if (activityId === AMBIENTATION_ACTIVITY_ID) this.notice = '';
    this.render();
  }

  onClear(): void {
    this.view.resetInputs();
    this.view.showFieldErrors({});
    this.view.clearMessage();
    this.notice = '';
    this.render();
  }

  async onSubmit(): Promise<void> {
    if (this.submitting) return;

    // Sincroniza antes de validar: el payload nunca lleva datos que las reglas limpiarían.
    const state = this.render();
    const result = validate(state, this.diagnoses);

    this.view.showFieldErrors(result.fieldErrors);

    if (!result.valid) {
      this.view.showMessage(formatBullets(result.messages), 'error');
      if (result.firstInvalid) this.view.focusField(result.firstInvalid);
      return;
    }

    const manualDatetime = this.getManualDatetime?.()?.trim() || undefined;
    const payload = {
      ...buildPayload(state, this.diagnoses),
      ...(manualDatetime ? { manualDatetime } : {}),
    };

    this.view.showMessage(MESSAGES.validationOk, 'success');
    this.submitting = true;
    this.view.setSubmitting(true);

    try {
      await this.submitRecord(payload);
      this.view.showMessage(MESSAGES.saved, 'success');
      this.view.resetInputs();
      this.notice = '';
      this.render();
    } catch (error) {
      this.view.showMessage(describeSubmitError(error), 'error');
    } finally {
      this.submitting = false;
      this.view.setSubmitting(false);
    }
  }

  /** Aplica limpiezas pendientes y devuelve el estado ya coherente. */
  private sync(): FormState {
    let state = this.view.read();
    const plan = planCleanup(state);

    if (!isEmptyPlan(plan)) {
      this.view.clear(plan);
      if (plan.removedTreatments) this.notice = MESSAGES.clearedTreatments;
      state = this.view.read();
    }

    return state;
  }

  private render(): FormState {
    const state = this.sync();

    this.view.paint({
      hasType: state.typeId !== '',
      effective: isEffective(state.typeId),
      isActivityEnabled: createEnabledPredicate(state),
      notices: [
        this.notice,
        ...getViolations(state).map(({ message }) => message),
      ].filter((text) => text !== ''),
      summary: buildSummary(state.activities),
    });

    return state;
  }
}
