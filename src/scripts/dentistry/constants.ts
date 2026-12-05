// Categorías de actividades: única fuente para el frontmatter (catálogo + título)
// y para el resumen. El id coincide con la entrada de la colección 'catalogs'.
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

// Tipos de consulta
export const EFFECTIVE_TYPES = new Set(['1', '2', '3', '4', '7']);
export const PRIORITY_TYPES = new Set(['3', '4']);

// Actividades especiales
export const AMBIENTATION_ID = 'procedures-4';
export const REFERRAL_IDS = ['referral-1', 'referral-2', 'referral-3'];

// Categorías incompatibles con Ambientación
export const TREATMENT_CATEGORIES: string[] = [
  'dental-operation',
  'promotion-prevention',
  'oral-surgery',
  'completed-endodontics',
  'procedures'
];

// Campos obligatorios
export const REQUIRED_FIELDS = [
  { id: 'tipo', label: 'Tipo de consulta' },
  { id: 'cc', label: 'Identificación' },
  { id: 'nombre', label: 'Nombre del paciente' },
] as const;
