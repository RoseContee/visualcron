import { IPropertyValue } from '../..';

interface IExcelWorkbookActivateWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookOpenWorkbookProps {
  displayName?: string;
  fileName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookCloseWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookCloseWorkbooksProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookCreateWorkbookProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookSaveWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookSaveAsWorkbookProps {
  displayName?: string;
  workbook?: string;
  fileName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookSaveCopyAsWorkbookProps {
  displayName?: string;
  workbook?: string;
  fileName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookProtectWorkbookProps {
  displayName?: string;
  workbook?: string;
  password?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookUnprotectWorkbookProps {
  displayName?: string;
  workbook?: string;
  password?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookPrintWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookZoomWorkbookProps {
  displayName?: string;
  workbook?: string;
  zoom?: number;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookFreezeWorkbookPanesProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookUnfreezeWorkbookPanesProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IPropertyValue;
}

interface IExcelWorkbookGetInfoWorkbookProps {
  displayName?: string;
  workbook?: string;
  info?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IPropertyValue;
}

export {
  type IExcelWorkbookActivateWorkbookProps,
  type IExcelWorkbookOpenWorkbookProps,
  type IExcelWorkbookCloseWorkbookProps,
  type IExcelWorkbookCloseWorkbooksProps,
  type IExcelWorkbookCreateWorkbookProps,
  type IExcelWorkbookSaveWorkbookProps,
  type IExcelWorkbookSaveAsWorkbookProps,
  type IExcelWorkbookSaveCopyAsWorkbookProps,
  type IExcelWorkbookProtectWorkbookProps,
  type IExcelWorkbookUnprotectWorkbookProps,
  type IExcelWorkbookPrintWorkbookProps,
  type IExcelWorkbookZoomWorkbookProps,
  type IExcelWorkbookFreezeWorkbookPanesProps,
  type IExcelWorkbookUnfreezeWorkbookPanesProps,
  type IExcelWorkbookGetInfoWorkbookProps,
};
