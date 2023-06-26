import { IValueType } from '../..';

interface IExcelRowSelectRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IValueType;
}

interface IExcelRowSetRowValueProps {
  displayName?: string;
  row?: string;
  value?: string;
  [key: string]: IValueType;
}

interface IExcelRowClearRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IValueType;
}

interface IExcelRowDeleteRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IValueType;
}

interface IExcelRowInsertRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IValueType;
}

interface IExcelRowCopyRowProps {
  displayName?: string;
  sourceRow: string;
  destRow: string;
  [key: string]: IValueType;
}

interface IExcelRowCutRowProps {
  displayName?: string;
  sourceRow?: string;
  destRow?: string;
  [key: string]: IValueType;
}

interface IExcelRowMergeRowsProps {
  displayName?: string;
  sourceRow?: string;
  destRow?: string;
  [key: string]: IValueType;
}

interface IExcelRowUnmergeRowsProps {
  displayName?: string;
  row?: string;
  [key: string]: IValueType;
}

export {
  type IExcelRowSelectRowProps,
  type IExcelRowSetRowValueProps,
  type IExcelRowClearRowProps,
  type IExcelRowDeleteRowProps,
  type IExcelRowInsertRowProps,
  type IExcelRowCopyRowProps,
  type IExcelRowCutRowProps,
  type IExcelRowMergeRowsProps,
  type IExcelRowUnmergeRowsProps,
};
