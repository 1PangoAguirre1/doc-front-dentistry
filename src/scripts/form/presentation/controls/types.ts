import type { CatalogActivity } from '../../../../lib/api/types/catalog';
import type { Activity, ActivityIdentity } from '../../domain/types';

export interface ControlContext {
  elementId: string;
  activity: CatalogActivity;
}

/** Cada tipo de control encapsula cómo se crea, lee, reinicia y habilita. */
export interface ActivityControl {
  create(context: ControlContext): HTMLElement;
  read(row: HTMLElement, identity: ActivityIdentity): Activity;
  reset(row: HTMLElement): void;
  setEnabled(row: HTMLElement, enabled: boolean): void;
}
