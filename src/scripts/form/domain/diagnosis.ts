/** nombre visible (datalist) -> id de CIE-10 */
export type DiagnosisIndex = ReadonlyMap<string, number>;

export const buildDiagnosisIndex = (
  items: readonly { id: number; name: string }[],
): DiagnosisIndex => new Map(items.map((item) => [item.name, item.id] as const));
