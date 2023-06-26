import { IValueType } from '../..';

interface IKeyboardKeyEventProps {
  displayName?: string;
  key?: string;
  status?: string;
  [key: string]: IValueType;
}

interface IKeyboardPressKeyProps {
  displayName?: string;
  keys?: string;
  isCombination?: boolean;
  [key: string]: IValueType;
}

export { type IKeyboardKeyEventProps, type IKeyboardPressKeyProps };
