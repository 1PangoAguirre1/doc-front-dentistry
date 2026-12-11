import type {
  FormView,
  FormViewModel,
  MessageTone,
} from '../application/ports';
import type { CleanupPlan, FieldErrors, FieldKey, FormState } from '../domain/types';
import { MESSAGES } from '../messages';
import { listRows } from './activity-rows';
import { CONTROLS } from './controls';
import type { FormDom } from './dom';
import { FIELD_IDS, INPUT_NAMES } from './selectors';

function setFieldError(id: string, message: string): void {
  const field = document.getElementById(id);
  const error = document.getElementById(`error-${id}`);
  if (!field || !error) return;

  error.textContent = message;
  error.classList.toggle('hidden', message === '');
  field.setAttribute('aria-invalid', String(message !== ''));
  field.classList.toggle('border-red-500', message !== '');
  field.classList.toggle('border-slate-300', message === '');
}

export function createFormView(dom: FormDom): FormView {
  const submitButton = dom.form.querySelector<HTMLButtonElement>('button[type="submit"]');
  dom.message.setAttribute('aria-live', 'polite');

  const inputsNamed = (name: string) =>
    dom.form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`);

  const checkedValues = (name: string): string[] =>
    Array.from(inputsNamed(name)).filter((input) => input.checked).map((input) => input.value);

  const uncheckAll = (name: string): void =>
    inputsNamed(name).forEach((input) => {
      input.checked = false;
    });

  const resetRows = (ids?: ReadonlySet<string>): void => {
    for (const row of listRows(dom.categories)) {
      if (!ids || ids.has(row.id)) CONTROLS[row.control].reset(row.element);
    }
  };

  return {
    read(): FormState {
      return {
        typeId: dom.typeSelect.value,
        patient: {
          identification: dom.identification.value.trim(),
          name: dom.patientName.value.trim(),
        },
        diagnosisText: dom.diagnosis.value.trim(),
        priority: checkedValues(INPUT_NAMES.priority),
        riskManagement: checkedValues(INPUT_NAMES.risk),
        controlled: dom.controlled.checked,
        activities: listRows(dom.categories).map(({ element, control, ...identity }) =>
          CONTROLS[control].read(element, identity),
        ),
      };
    },

    clear(plan: CleanupPlan): void {
      resetRows(plan.resetAllActivities ? undefined : new Set(plan.activityIdsToReset));

      if (plan.clearAttentionData) {
        dom.diagnosis.value = '';
        uncheckAll(INPUT_NAMES.priority);
        uncheckAll(INPUT_NAMES.risk);
      }
      if (plan.clearControlled) dom.controlled.checked = false;
    },

    paint(model: FormViewModel): void {
      dom.attentionFields.disabled = !model.hasType;
      dom.controlled.disabled = !model.hasType;

      for (const row of listRows(dom.categories)) {
        CONTROLS[row.control].setEnabled(row.element, model.isActivityEnabled(row));
      }

      dom.lockMessage.hidden = model.effective;
      dom.lockMessage.textContent = model.hasType
        ? MESSAGES.lockedNotApplicable
        : MESSAGES.lockedNoType;
      dom.categories.classList.toggle('opacity-50', !model.effective);

      dom.businessRules.textContent = model.notices.join(' ');
      dom.businessRules.classList.toggle('hidden', model.notices.length === 0);
      dom.summary.textContent = model.summary;
    },

    showFieldErrors(errors: FieldErrors): void {
      for (const key of Object.keys(FIELD_IDS) as FieldKey[]) {
        setFieldError(FIELD_IDS[key], errors[key] ?? '');
      }
    },

    focusField(key: FieldKey): void {
      document.getElementById(FIELD_IDS[key])?.focus();
    },

    showMessage(text: string, tone: MessageTone): void {
      dom.message.textContent = text;
      dom.message.classList.toggle('text-red-600', tone === 'error');
      dom.message.classList.toggle('text-teal-700', tone === 'success');
    },

    clearMessage(): void {
      dom.message.textContent = '';
    },

    resetInputs(): void {
      dom.form.reset();
      resetRows();
    },

    setSubmitting(submitting: boolean): void {
      if (submitButton) submitButton.disabled = submitting;
    },
  };
}
