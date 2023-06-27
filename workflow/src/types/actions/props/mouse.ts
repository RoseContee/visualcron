import { IPropertyValue } from '../..';

interface IMouseClickProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IMouseDoubleClickProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IMouseMouseMoveProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IMouseMouseKeyProps {
  displayName?: string;
  mouseButton?: string;
  status?: string;
  [key: string]: IPropertyValue;
}

export { type IMouseClickProps, type IMouseDoubleClickProps, type IMouseMouseMoveProps, type IMouseMouseKeyProps };
