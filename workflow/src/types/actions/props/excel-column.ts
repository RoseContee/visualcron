import { IValueType } from '../..';

interface IExcelColumnSelectColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IValueType;
}

interface IExcelColumnSetColumnValueProps {
  displayName?: string;
  column?: string;
  value?: string;
  [key: string]: IValueType;
}

interface IExcelColumnClearColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IValueType;
}

interface IExcelColumnDeleteColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IValueType;
}

interface IExcelColumnInsertColumnProps {
  displayName?: string;
  column?: string;
  [key: string]: IValueType;
}

interface IExcelColumnCopyColumnProps {
  displayName?: string;
  sourceColumn?: string;
  destColumn?: string;
  [key: string]: IValueType;
}

interface IExcelColumnCutColumnProps {
  displayName?: string;
  sourceColumn?: string;
  destColumn?: string;
  [key: string]: IValueType;
}

interface IExcelColumnMergeColumnsProps {
  displayName?: string;
  sourceColumn?: string;
  destColumn?: string;
  [key: string]: IValueType;
}

interface IExcelColumnUnmergeColumnsProps {
  displayName?: string;
  column?: string;
  [key: string]: IValueType;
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
