interface IExcelCellActivateCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

interface IExcelCellSelectAddressProps {
    displayName?: string
    address?: string
    [key: string]: any
}

interface IExcelCellSelectAllCellsProps {
    displayName?: string
    [key: string]: any
}

interface IExcelCellSetCellValueProps {
    displayName?: string
    address?: string
    value?: string
    [key: string]: any
}

interface IExcelCellGetCellValueProps {
    displayName?: string
    address?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}

interface IExcelCellClearCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

interface IExcelCellDeleteCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

interface IExcelCellInsertCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

interface IExcelCellCopyCellProps {
    displayName?: string
    sourceAddress?: string
    destAddress?: string
    [key: string]: any
}

interface IExcelCellCutCellProps {
    displayName?: string
    sourceAddress?: string
    destAddress?: string
    [key: string]: any
}

interface IExcelCellMergeCellsProps {
    displayName?: string
    sourceAddress: string
    destAddress: string
    [key: string]: any
}

interface IExcelCellUnmergeCellsProps {
    displayName?: string
    address?: string
    [key: string]: any
}

interface IExcelCellPasteToCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}


export {
    type IExcelCellActivateCellProps, type IExcelCellSelectAddressProps,
    type IExcelCellSelectAllCellsProps, type IExcelCellSetCellValueProps,
    type IExcelCellGetCellValueProps, type IExcelCellClearCellProps,
    type IExcelCellDeleteCellProps, type IExcelCellInsertCellProps,
    type IExcelCellCopyCellProps, type IExcelCellCutCellProps,
    type IExcelCellMergeCellsProps, type IExcelCellUnmergeCellsProps,
    type IExcelCellPasteToCellProps
}