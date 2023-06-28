import { IPropertyValue } from '../..';

interface IClipboardSetClipboardProps {
  displayName?: string;
  value?: string;
  [key: string]: IPropertyValue;
}

interface IClipboardGetClipboardProps {
  displayName?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IPropertyValue;
}

interface IClipboardClearClipboardProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

export { type IClipboardSetClipboardProps, type IClipboardGetClipboardProps, type IClipboardClearClipboardProps };
