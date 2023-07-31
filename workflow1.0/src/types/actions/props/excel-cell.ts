import { IPropertyValue } from '../..';

interface IExcelCellActivateCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellSelectAddressProps {
  displayName?: string;
  address?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellSelectAllCellsProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellSetCellValueProps {
  displayName?: string;
  address?: string;
  value?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellGetCellValueProps {
  displayName?: string;
  address?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellClearCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellDeleteCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellInsertCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellCopyCellProps {
  displayName?: string;
  sourceAddress?: string;
  destAddress?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellCutCellProps {
  displayName?: string;
  sourceAddress?: string;
  destAddress?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellMergeCellsProps {
  displayName?: string;
  sourceAddress: string;
  destAddress: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellUnmergeCellsProps {
  displayName?: string;
  address?: string;
  [key: string]: IPropertyValue;
}

interface IExcelCellPasteToCellProps {
  displayName?: string;
  address?: string;
  [key: string]: IPropertyValue;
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
