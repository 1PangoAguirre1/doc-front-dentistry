import { describe, expect, it } from 'vitest';
import { AMBIENTATION_ACTIVITY_ID } from '../domain/catalog-policy';
import {
  createEnabledPredicate, getViolations, isEmptyPlan, isEffective, planCleanup,
} from '../domain/rules';
import { makeState, quantity, toggle } from './helpers';

const ambientation = toggle(AMBIENTATION_ACTIVITY_ID, 'procedures');

describe('tipos de consulta', () => {
  it('sólo los ids de la tabla local son efectivos', () => {
    expect(['1', '2', '3', '4', '7'].every(isEffective)).toBe(true);
    expect(['', '5', '6', '8'].some(isEffective)).toBe(false);
  });
});

describe('planCleanup', () => {
  it('tipo no efectivo: limpia todo', () => {
    const plan = planCleanup(makeState({ typeId: '' }));
    expect(plan).toMatchObject({ resetAllActivities: true, clearAttentionData: true, clearControlled: true });
  });

  it('tipo efectivo sin ambientación: no hay nada que limpiar', () => {
    const state = makeState({ activities: [quantity('dental-operation-1', 'dental-operation')] });
    expect(isEmptyPlan(planCleanup(state))).toBe(true);
  });

  it('ambientación: limpia dx/prioridad/riesgo y tratamientos, conserva remisión', () => {
    const state = makeState({
      activities: [
        ambientation,
        quantity('dental-operation-1', 'dental-operation'),
        quantity('referral-1', 'referral'),
      ],
    });
    expect(planCleanup(state)).toEqual({
      resetAllActivities: false,
      activityIdsToReset: ['dental-operation-1'],
      clearAttentionData: true,
      clearControlled: false,
      removedTreatments: true,
    });
  });
});

describe('createEnabledPredicate', () => {
  const state = makeState({ activities: [ambientation] });
  const enabled = createEnabledPredicate(state);

  it('con ambientación bloquea tratamientos pero no remisión ni la propia ambientación', () => {
    expect(enabled({ id: 'dental-operation-1', categoryId: 'dental-operation' })).toBe(false);
    expect(enabled({ id: 'referral-1', categoryId: 'referral' })).toBe(true);
    expect(enabled({ id: AMBIENTATION_ACTIVITY_ID, categoryId: 'procedures' })).toBe(true);
  });

  it('con tipo no efectivo bloquea todo', () => {
    const none = createEnabledPredicate(makeState({ typeId: '' }));
    expect(none({ id: 'referral-1', categoryId: 'referral' })).toBe(false);
  });
});

describe('getViolations', () => {
  it('ambientación sin remisión es violación', () => {
    const codes = getViolations(makeState({ activities: [ambientation] })).map((v) => v.code);
    expect(codes).toEqual(['AMBIENTATION_NEEDS_REFERRAL']);
  });

  it('ambientación con remisión es válida', () => {
    const state = makeState({ activities: [ambientation, quantity('referral-1', 'referral')] });
    expect(getViolations(state)).toEqual([]);
  });

  it('tipo no efectivo no evalúa reglas', () => {
    expect(getViolations(makeState({ typeId: '', activities: [ambientation] }))).toEqual([]);
  });
});
