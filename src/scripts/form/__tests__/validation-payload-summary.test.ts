import { describe, expect, it } from 'vitest';
import { buildDiagnosisIndex } from '../domain/diagnosis';
import { buildPayload } from '../domain/payload';
import { buildSummary } from '../domain/summary';
import { validate } from '../domain/validation';
import { makeState, quantity, select, toggle } from './helpers';

const diagnoses = buildDiagnosisIndex([{ id: 10, name: 'K02 Caries' }]);

describe('validate', () => {
  it('exige tipo, identificación y nombre', () => {
    const result = validate(
      makeState({ typeId: '', patient: { identification: ' ', name: '' } }),
      diagnoses,
    );
    expect(result.valid).toBe(false);
    expect(Object.keys(result.fieldErrors)).toEqual(['type', 'identification', 'name']);
    expect(result.firstInvalid).toBe('type');
  });

  it('el dx es opcional', () => {
    expect(validate(makeState(), diagnoses).valid).toBe(true);
  });

  it('un dx escrito a mano que no está en el catálogo es inválido', () => {
    const result = validate(makeState({ diagnosisText: 'texto libre' }), diagnoses);
    expect(result.fieldErrors.diagnosis).toBeDefined();
    expect(result.firstInvalid).toBe('diagnosis');
  });

  it('incluye violaciones de negocio', () => {
    const state = makeState({ activities: [toggle('procedures-4', 'procedures')] });
    expect(validate(state, diagnoses).valid).toBe(false);
  });
});

describe('buildPayload (contrato sin cambios)', () => {
  it('mantiene la forma y el activityId compuesto', () => {
    const state = makeState({
      diagnosisText: 'K02 Caries',
      priority: ['1'],
      riskManagement: ['2'],
      controlled: true,
      activities: [
        quantity('dental-operation-3', 'dental-operation', 2),
        quantity('oral-surgery-1', 'oral-surgery', 0),
        select('procedures-9', 'procedures', 'a', 'Opción A'),
      ],
    });

    expect(buildPayload(state, diagnoses)).toEqual({
      patient: { identification: '123', name: 'Paciente Prueba' },
      attention: {
        consultationTypeId: 1,
        diagnosisId: 10,
        priority: ['1'],
        riskManagement: ['2'],
        controlled: true,
      },
      activities: [
        { category: 'dental-operation', activityId: 'dental-operation-3', name: 'dental-operation-3', value: 2 },
        { category: 'procedures', activityId: 'procedures-9', name: 'procedures-9', value: 'a' },
      ],
    });
  });

  it('sin dx, diagnosisId es null', () => {
    expect(buildPayload(makeState(), diagnoses).attention.diagnosisId).toBeNull();
  });
});

describe('buildSummary', () => {
  it('sin selección', () => {
    expect(buildSummary([])).toBe('Sin procedimientos marcados aún.');
  });

  it('suma cantidades y cuenta toggles/selects como 1', () => {
    const summary = buildSummary([
      quantity('dental-operation-1', 'dental-operation', 2),
      select('procedures-9', 'procedures', 'a', 'Opción A'),
    ]);
    expect(summary).toBe(
      'Marcado (3): Operatoria: dental-operation-1 (2) | Trámites y apoyos: procedures-9: Opción A',
    );
  });
});
