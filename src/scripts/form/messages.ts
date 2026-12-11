/** Todos los textos visibles del formulario, en un solo lugar. */
export const MESSAGES = {
  required: (label: string) => `${label} es obligatorio.`,
  invalidDiagnosis: 'El diagnóstico debe seleccionarse de la lista.',

  ambientationNeedsReferral:
    'Ambientación a la consulta: debes seleccionar al menos una remisión.',
  ambientationBlocksTreatments:
    'La ambientación a la consulta no permite tratamientos odontológicos.',
  clearedTreatments:
    'Ambientación activada: se eliminaron los tratamientos odontológicos incompatibles que estaban seleccionados.',

  summaryEmpty: 'Sin procedimientos marcados aún.',
  summaryMarked: (total: number, details: string) =>
    `Marcado (${total}): ${details}`,

  lockedNoType: 'Selecciona primero el tipo de consulta',
  lockedNotApplicable: 'No aplica para este tipo de consulta',

  validationOk: 'Validaciones correctas.',
  saved: 'Registro guardado correctamente.',
  initFailed: 'No se pudieron cargar los datos. Intenta nuevamente.',
  connectionFailed: 'No fue posible conectar con el servidor.',
  saveRejected:
    'El servidor rechazó el registro. Revisa los datos e intenta nuevamente.',
  serverError: 'Error del servidor. Intenta nuevamente en unos minutos.',

  decrease: (name: string) => `Disminuir ${name}`,
  increase: (name: string) => `Aumentar ${name}`,
  toggleYes: 'Sí',
  selectNone: 'No aplica',
} as const;
