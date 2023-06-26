import { IValueType } from '../..';

interface IExcelWorkbookActivateWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookOpenWorkbookProps {
  displayName?: string;
  fileName?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookCloseWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookCloseWorkbooksProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookCreateWorkbookProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookSaveWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookSaveAsWorkbookProps {
  displayName?: string;
  workbook?: string;
  fileName?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookSaveCopyAsWorkbookProps {
  displayName?: string;
  workbook?: string;
  fileName?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookProtectWorkbookProps {
  displayName?: string;
  workbook?: string;
  password?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookUnprotectWorkbookProps {
  displayName?: string;
  workbook?: string;
  password?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookPrintWorkbookProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookZoomWorkbookProps {
  displayName?: string;
  workbook?: string;
  zoom?: number;
  [key: string]: IValueType;
}

interface IExcelWorkbookFreezeWorkbookPanesProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookUnfreezeWorkbookPanesProps {
  displayName?: string;
  workbook?: string;
  [key: string]: IValueType;
}

interface IExcelWorkbookGetInfoWorkbookProps {
  displayName?: string;
  workbook?: string;
  info?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IValueType;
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
