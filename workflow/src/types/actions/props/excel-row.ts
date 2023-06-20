interface IExcelRowSelectRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

interface IExcelRowSetRowValueProps {
    displayName?: string
    row?: string
    value?: string
    [key: string]: any
}

interface IExcelRowClearRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

interface IExcelRowDeleteRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

interface IExcelRowInsertRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

interface IExcelRowCopyRowProps {
    displayName?: string
    sourceRow: string
    destRow: string
    [key: string]: any
}

interface IExcelRowCutRowProps {
    displayName?: string
    sourceRow?: string
    destRow?: string
    [key: string]: any
}

interface IExcelRowMergeRowsProps {
    displayName?: string
    sourceRow?: string
    destRow?: string
    [key: string]: any
}

interface IExcelRowUnmergeRowsProps {
    displayName?: string
    row?: string
    [key: string]: any
}


export {
    type IExcelRowSelectRowProps, type IExcelRowSetRowValueProps,
    type IExcelRowClearRowProps, type IExcelRowDeleteRowProps,
    type IExcelRowInsertRowProps, type IExcelRowCopyRowProps,
    type IExcelRowCutRowProps, type IExcelRowMergeRowsProps,
    type IExcelRowUnmergeRowsProps
}