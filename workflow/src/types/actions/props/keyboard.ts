import { IPropertyValue } from '../..';

interface IKeyboardKeyEventProps {
  displayName?: string;
  key?: string;
  status?: string;
  [key: string]: IPropertyValue;
}

interface IKeyboardPressKeyProps {
  displayName?: string;
  keys?: string;
  isCombination?: boolean;
  [key: string]: IPropertyValue;
}

export { type IKeyboardKeyEventProps, type IKeyboardPressKeyProps };
