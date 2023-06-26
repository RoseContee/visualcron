import { IValueType } from '../..';

interface IClipboardSetClipboardProps {
  displayName?: string;
  value?: string;
  [key: string]: IValueType;
}

interface IClipboardGetClipboardProps {
  displayName?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IValueType;
}

interface IClipboardClearClipboardProps {
  displayName?: string;
  [key: string]: IValueType;
}

export { type IClipboardSetClipboardProps, type IClipboardGetClipboardProps, type IClipboardClearClipboardProps };
