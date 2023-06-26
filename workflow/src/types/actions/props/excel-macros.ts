import { IValueType } from '../..';

interface IExcelMacrosRunMacroProps {
  displayName?: string;
  macroName?: string;
  arguments?: string;
  argumentDelimiter?: string;
  [key: string]: IValueType;
}

export { type IExcelMacrosRunMacroProps };
