import type { RecordPayload } from '../../../lib/api/types/records';
import type {
  ActivityIdentity,
  CleanupPlan,
  FieldErrors,
  FieldKey,
  FormState,
} from '../domain/types';

export type MessageTone = 'error' | 'success';

export interface FormViewModel {
  hasType: boolean;
  effective: boolean;
  notices: string[];
  summary: string;
  isActivityEnabled: (
    activity: Pick<ActivityIdentity, 'id' | 'categoryId'>,
  ) => boolean;
}

/** Puerto: lo único que el controller necesita saber de la pantalla. */
export interface FormView {
  read(): FormState;
  clear(plan: CleanupPlan): void;
  paint(model: FormViewModel): void;
  showFieldErrors(errors: FieldErrors): void;
  focusField(key: FieldKey): void;
  showMessage(text: string, tone: MessageTone): void;
  clearMessage(): void;
  resetInputs(): void;
  setSubmitting(submitting: boolean): void;
}

export type SubmitRecord = (payload: RecordPayload) => Promise<unknown>;
