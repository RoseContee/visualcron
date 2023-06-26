import { IValueType } from '../..';

interface IExcelSheetActivateSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetSelectAllSheetsProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IExcelSheetSelectSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetCreateSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetDeleteSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetHideSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetShowSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetCopySheetProps {
  displayName?: string;
  sourceSheet?: string;
  destSheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetMoveSheetProps {
  displayName?: string;
  sheet?: string;
  afterSheet?: string;
  [key: string]: IValueType;
}

interface IExcelSheetRenameSheetProps {
  displayName?: string;
  sheet?: string;
  newName?: string;
  [key: string]: IValueType;
}

interface IExcelSheetProtectSheetProps {
  displayName?: string;
  sheet?: string;
  password?: string;
  [key: string]: IValueType;
}

interface IExcelSheetUnprotectSheetProps {
  displayName?: string;
  sheet?: string;
  password?: string;
  [key: string]: IValueType;
}

interface IExcelSheetSetPageOrientationProps {
  displayName?: string;
  sheet?: string;
  orientation?: string;
  [key: string]: IValueType;
}

export {
  type IExcelSheetActivateSheetProps,
  type IExcelSheetSelectAllSheetsProps,
  type IExcelSheetSelectSheetProps,
  type IExcelSheetCreateSheetProps,
  type IExcelSheetDeleteSheetProps,
  type IExcelSheetHideSheetProps,
  type IExcelSheetShowSheetProps,
  type IExcelSheetCopySheetProps,
  type IExcelSheetMoveSheetProps,
  type IExcelSheetRenameSheetProps,
  type IExcelSheetProtectSheetProps,
  type IExcelSheetUnprotectSheetProps,
  type IExcelSheetSetPageOrientationProps,
};
