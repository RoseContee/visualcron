import { IPropertyValue } from '../..';

interface IExcelRowSelectRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowSetRowValueProps {
  displayName?: string;
  row?: string;
  value?: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowClearRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowDeleteRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowInsertRowProps {
  displayName?: string;
  row?: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowCopyRowProps {
  displayName?: string;
  sourceRow: string;
  destRow: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowCutRowProps {
  displayName?: string;
  sourceRow?: string;
  destRow?: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowMergeRowsProps {
  displayName?: string;
  sourceRow?: string;
  destRow?: string;
  [key: string]: IPropertyValue;
}

interface IExcelRowUnmergeRowsProps {
  displayName?: string;
  row?: string;
  [key: string]: IPropertyValue;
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
