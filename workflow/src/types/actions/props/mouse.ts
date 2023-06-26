import { IValueType } from '../..';

interface IMouseClickProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IMouseDoubleClickProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IMouseMouseMoveProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IMouseMouseKeyProps {
  displayName?: string;
  mouseButton?: string;
  status?: string;
  [key: string]: IValueType;
}

export { type IMouseClickProps, type IMouseDoubleClickProps, type IMouseMouseMoveProps, type IMouseMouseKeyProps };
