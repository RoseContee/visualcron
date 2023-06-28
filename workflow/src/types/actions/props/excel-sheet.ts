import { IPropertyValue } from '../..';

interface IExcelSheetActivateSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetSelectAllSheetsProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetSelectSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetCreateSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetDeleteSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetHideSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetShowSheetProps {
  displayName?: string;
  sheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetCopySheetProps {
  displayName?: string;
  sourceSheet?: string;
  destSheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetMoveSheetProps {
  displayName?: string;
  sheet?: string;
  afterSheet?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetRenameSheetProps {
  displayName?: string;
  sheet?: string;
  newName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetProtectSheetProps {
  displayName?: string;
  sheet?: string;
  password?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetUnprotectSheetProps {
  displayName?: string;
  sheet?: string;
  password?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSheetSetPageOrientationProps {
  displayName?: string;
  sheet?: string;
  orientation?: string;
  [key: string]: IPropertyValue;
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
