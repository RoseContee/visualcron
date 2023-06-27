import { IPropertyValue } from '../..';

interface IExcelMacrosRunMacroProps {
  displayName?: string;
  macroName?: string;
  arguments?: string;
  argumentDelimiter?: string;
  [key: string]: IPropertyValue;
}

export { type IExcelMacrosRunMacroProps };
