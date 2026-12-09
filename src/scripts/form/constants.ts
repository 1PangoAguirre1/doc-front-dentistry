
export const CATEGORIES = [
  { id: 'dental-operation', title: 'Operatoria' },
  { id: 'promotion-prevention', title: 'Prevención' },
  { id: 'oral-surgery', title: 'Cirugía' },
  { id: 'completed-endodontics', title: 'Endodoncia terminada' },
  { id: 'referral', title: 'Remisión' },
  { id: 'procedures', title: 'Trámites y apoyos' },
] as const;

export const CATEGORY_NAMES: Record<string, string> = Object.fromEntries(
  CATEGORIES.map(({ id, title }) => [id, title]),
);

export const TREATMENT_CATEGORIES: string[] = [
  'dental-operation',
  'promotion-prevention',
  'oral-surgery',
  'completed-endodontics',
  'procedures',
];

export const REQUIRED_FIELDS = [
  { id: 'tipo', label: 'Tipo de consulta' },
  { id: 'cc', label: 'Identificación' },
  { id: 'nombre', label: 'Nombre del paciente' },
] as const;
