import { IPropertyValue } from '../..';

interface IExcelColumnSelectColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnSetColumnValueProps {
  displayName?: string;
  column?: string;
  value?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnClearColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnDeleteColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnInsertColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnCopyColumnProps {
  displayName?: string;
  sourceColumn?: string;
  destColumn?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnCutColumnProps {
  displayName?: string;
  sourceColumn?: string;
  destColumn?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnMergeColumnsProps {
  displayName?: string;
  sourceColumn?: string;
  destColumn?: string;
  [key: string]: IPropertyValue;
}

interface IExcelColumnUnmergeColumnsProps {
  displayName?: string;
  column?: string;
  [key: string]: IPropertyValue;
}

export {
  type IExcelColumnSelectColumnProps,
  type IExcelColumnSetColumnValueProps,
  type IExcelColumnClearColumnProps,
  type IExcelColumnDeleteColumnProps,
  type IExcelColumnInsertColumnProps,
  type IExcelColumnCopyColumnProps,
  type IExcelColumnCutColumnProps,
  type IExcelColumnMergeColumnsProps,
  type IExcelColumnUnmergeColumnsProps,
};
