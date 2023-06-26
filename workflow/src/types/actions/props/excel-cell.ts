import { IValueType } from '../..';

interface IExcelCellActivateCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IValueType;
}

interface IExcelCellSelectAddressProps {
  displayName?: string;
  address?: string;
  [key: string]: IValueType;
}

interface IExcelCellSelectAllCellsProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IExcelCellSetCellValueProps {
  displayName?: string;
  address?: string;
  value?: string;
  [key: string]: IValueType;
}

interface IExcelCellGetCellValueProps {
  displayName?: string;
  address?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IValueType;
}

interface IExcelCellClearCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IValueType;
}

interface IExcelCellDeleteCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IValueType;
}

interface IExcelCellInsertCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IValueType;
}

interface IExcelCellCopyCellProps {
  displayName?: string;
  sourceAddress?: string;
  destAddress?: string;
  [key: string]: IValueType;
}

interface IExcelCellCutCellProps {
  displayName?: string;
  sourceAddress?: string;
  destAddress?: string;
  [key: string]: IValueType;
}

interface IExcelCellMergeCellsProps {
  displayName?: string;
  sourceAddress: string;
  destAddress: string;
  [key: string]: IValueType;
}

interface IExcelCellUnmergeCellsProps {
  displayName?: string;
  address?: string;
  [key: string]: IValueType;
}

interface IExcelCellPasteToCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IValueType;
}

export {
  type IExcelCellActivateCellProps,
  type IExcelCellSelectAddressProps,
  type IExcelCellSelectAllCellsProps,
  type IExcelCellSetCellValueProps,
  type IExcelCellGetCellValueProps,
  type IExcelCellClearCellProps,
  type IExcelCellDeleteCellProps,
  type IExcelCellInsertCellProps,
  type IExcelCellCopyCellProps,
  type IExcelCellCutCellProps,
  type IExcelCellMergeCellsProps,
  type IExcelCellUnmergeCellsProps,
  type IExcelCellPasteToCellProps,
};
