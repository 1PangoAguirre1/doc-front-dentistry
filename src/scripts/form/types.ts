
export type ControlType = 'quantity' | 'toggle' | 'select';

export interface Activity {
  id: string;
  categoryId: string;
  name: string;
  control: ControlType;
  value: number | boolean | string;
  selected: boolean;
  label?: string;
}

export interface FormState {
  typeId: string;
  typeName: string;
  activities: Activity[];
}

export type ViolationCode =
  | 'AMBIENTATION_NEEDS_REFERRAL'
  | 'AMBIENTATION_BLOCKS_TREATMENTS';

export interface Violation {
  code: ViolationCode;
  message: string;
}
