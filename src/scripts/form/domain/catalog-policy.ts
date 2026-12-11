/**
 * Política local del formulario: ÚNICA tabla de reglas por id.
 * El backend sólo entrega catálogos; qué significa cada id vive aquí.
 * Nunca se decide por nombre visible.
 */

export const CATEGORIES = [
  { id: 'dental-operation', title: 'Operatoria', kind: 'treatment' },
  { id: 'promotion-prevention', title: 'Prevención', kind: 'treatment' },
  { id: 'oral-surgery', title: 'Cirugía', kind: 'treatment' },
  { id: 'completed-endodontics', title: 'Endodoncia terminada', kind: 'treatment' },
  { id: 'referral', title: 'Remisión', kind: 'referral' },
  { id: 'procedures', title: 'Trámites y apoyos', kind: 'treatment' },
] as const;

export type Category = (typeof CATEGORIES)[number];
export type CategoryId = Category['id'];

const CATEGORY_BY_ID: ReadonlyMap<string, Category> = new Map(
  CATEGORIES.map((category) => [category.id, category] as const),
);

export const isCategoryId = (value: string): value is CategoryId =>
  CATEGORY_BY_ID.has(value);

export const getCategoryTitle = (id: CategoryId): string =>
  CATEGORY_BY_ID.get(id)?.title ?? id;

export const isTreatmentCategory = (id: CategoryId): boolean =>
  CATEGORY_BY_ID.get(id)?.kind === 'treatment';

/** Tipos de consulta que habilitan registrar actividades (ids del catálogo). */
export const EFFECTIVE_CONSULTATION_TYPE_IDS: ReadonlySet<string> = new Set([
  '1',
  '2',
  '3',
  '4',
  '7',
]);

/** Id compuesto `${categoryId}-${catalogId}` de "Ambientación a la consulta". */
export const AMBIENTATION_ACTIVITY_ID = 'procedures-4';
