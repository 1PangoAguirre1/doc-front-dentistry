import type { Activity, FormState } from '../domain/types';

export const quantity = (id: string, categoryId: Activity['categoryId'], value = 1): Activity => ({
  id, categoryId, name: id, control: 'quantity', value, selected: value > 0,
});

export const toggle = (id: string, categoryId: Activity['categoryId'], on = true): Activity => ({
  id, categoryId, name: id, control: 'toggle', value: on, selected: on,
});

export const select = (id: string, categoryId: Activity['categoryId'], value: string, label?: string): Activity => ({
  id, categoryId, name: id, control: 'select', value, label, selected: value !== '',
});

export const makeState = (overrides: Partial<FormState> = {}): FormState => ({
  typeId: '1',
  patient: { identification: '123', name: 'Paciente Prueba' },
  diagnosisText: '',
  priority: [],
  riskManagement: [],
  controlled: false,
  activities: [],
  ...overrides,
});
