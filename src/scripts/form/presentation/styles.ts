/** Clases Tailwind usadas al construir DOM desde TS (copiadas del original). */
const CHIP_BASE =
  'inline-flex cursor-pointer items-center gap-2 border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 transition hover:border-sky-400 hover:bg-sky-50 has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50 has-[:checked]:font-semibold has-[:checked]:text-teal-800';

export const STYLES = {
  chipLg: `${CHIP_BASE} rounded-lg py-2`,
  chipFull: `${CHIP_BASE} rounded-full py-1.5`,
  chipInput: 'accent-teal-600',

  categoryDetails: 'overflow-hidden rounded-lg border border-slate-200 bg-white',
  categorySummary: 'cursor-pointer bg-sky-50 px-4 py-3 font-semibold text-sky-800',
  categoryBody: 'grid grid-cols-1 gap-x-6 px-4 sm:grid-cols-2',

  row: 'flex min-h-12 items-center justify-between gap-3 border-b border-slate-100 py-2',
  rowTitle: 'text-sm font-medium text-slate-700',

  stepButton:
    'h-8 w-8 rounded border border-slate-200 bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40',
  quantity: 'min-w-6 text-center font-semibold',
  toggleLabel: 'flex items-center gap-2 text-sm',
  toggleInput: 'h-4 w-4 accent-teal-600',
  select:
    'max-w-32 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-sm disabled:opacity-50',
} as const;
