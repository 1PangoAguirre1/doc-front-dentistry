import type { ControlType } from '../../domain/types';
import { quantityControl } from './quantity';
import { selectControl } from './select';
import { toggleControl } from './toggle';
import type { ActivityControl } from './types';

/** Registro: un tipo de control nuevo = un archivo + una línea aquí. */
export const CONTROLS: Readonly<Record<ControlType, ActivityControl>> = {
  quantity: quantityControl,
  toggle: toggleControl,
  select: selectControl,
};

export const isControlType = (value: string): value is ControlType =>
  Object.hasOwn(CONTROLS, value);

export { applyQuantityAction } from './quantity';
