export type ControlType = 'quantity' | 'toggle' | 'select';

export interface Activity {
  id: string;
  categoryId: string;
  name: string;
  control: ControlType;
  value: number | boolean | string; // 0 / false / '' = sin seleccionar
  selected: boolean;
  label?: string; // texto de la opción elegida (solo select)
}

export interface FormState {
  typeId: string;
  activities: Activity[];
}

export interface Violation {
  code:
    | 'AMBIENTATION_NEEDS_REFERRAL'
    | 'AMBIENTATION_BLOCKS_TREATMENTS';
  message: string;
}