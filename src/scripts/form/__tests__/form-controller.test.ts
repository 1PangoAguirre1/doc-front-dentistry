import { describe, expect, it, vi } from 'vitest';
import type { FormView } from '../application/ports';
import { FormController } from '../application/form-controller';
import { buildDiagnosisIndex } from '../domain/diagnosis';
import type { FormState } from '../domain/types';
import { makeState, toggle } from './helpers';

function fakeView(initial: FormState) {
  let state = initial;
  const view: FormView = {
    read: () => state,
    clear: vi.fn(),
    paint: vi.fn(),
    showFieldErrors: vi.fn(),
    focusField: vi.fn(),
    showMessage: vi.fn(),
    clearMessage: vi.fn(),
    resetInputs: vi.fn(),
    setSubmitting: vi.fn(),
  };
  return { view, set: (next: FormState) => { state = next; } };
}

const diagnoses = buildDiagnosisIndex([]);

describe('FormController.onSubmit', () => {
  it('con datos inválidos no envía y enfoca el primer campo', async () => {
    const { view } = fakeView(makeState({ patient: { identification: '', name: 'x' } }));
    const submit = vi.fn().mockResolvedValue(null);

    await new FormController(view, diagnoses, submit).onSubmit();

    expect(submit).not.toHaveBeenCalled();
    expect(view.focusField).toHaveBeenCalledWith('identification');
  });

  it('con datos válidos envía, informa y reinicia', async () => {
    const { view } = fakeView(makeState());
    const submit = vi.fn().mockResolvedValue(null);

    await new FormController(view, diagnoses, submit).onSubmit();

    expect(submit).toHaveBeenCalledOnce();
    expect(view.resetInputs).toHaveBeenCalled();
    expect(view.setSubmitting).toHaveBeenLastCalledWith(false);
  });

  it('ignora un segundo envío mientras hay uno en curso', async () => {
    const { view } = fakeView(makeState());
    let release: () => void = () => undefined;
    const submit = vi.fn(() => new Promise<null>((resolve) => { release = () => resolve(null); }));
    const controller = new FormController(view, diagnoses, submit);

    const first = controller.onSubmit();
    await controller.onSubmit();
    release();
    await first;

    expect(submit).toHaveBeenCalledOnce();
  });

  it('un error de red muestra mensaje y libera el botón', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { view } = fakeView(makeState());
    const submit = vi.fn().mockRejectedValue(new TypeError('network'));

    await new FormController(view, diagnoses, submit).onSubmit();

    expect(view.showMessage).toHaveBeenLastCalledWith(expect.stringContaining('conectar'), 'error');
    expect(view.setSubmitting).toHaveBeenLastCalledWith(false);
  });
});

describe('FormController.render', () => {
  it('pide limpiar y relee cuando la ambientación vuelve incompatible algo', () => {
    const { view } = fakeView(makeState({ activities: [toggle('procedures-4', 'procedures')] }));
    new FormController(view, diagnoses, vi.fn()).start();
    expect(view.clear).toHaveBeenCalledOnce();
  });
});
