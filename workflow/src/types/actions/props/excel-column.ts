interface IExcelColumnSelectColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

interface IExcelColumnSetColumnValueProps {
    displayName?: string
    column?: string
    value?: string
    [key: string]: any
}

interface IExcelColumnClearColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

interface IExcelColumnDeleteColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

interface IExcelColumnInsertColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

interface IExcelColumnCopyColumnProps {
    displayName?: string
    sourceColumn?: string
    destColumn?: string
    [key: string]: any
}

interface IExcelColumnCutColumnProps {
    displayName?: string
    sourceColumn?: string
    destColumn?: string
    [key: string]: any
}

interface IExcelColumnMergeColumnsProps {
    displayName?: string
    sourceColumn?: string
    destColumn?: string
    [key: string]: any
}

interface IExcelColumnUnmergeColumnsProps {
    displayName?: string
    column?: string
    [key: string]: any
}


export {
    type IExcelColumnSelectColumnProps, type IExcelColumnSetColumnValueProps,
    type IExcelColumnClearColumnProps, type IExcelColumnDeleteColumnProps,
    type IExcelColumnInsertColumnProps, type IExcelColumnCopyColumnProps,
    type IExcelColumnCutColumnProps, type IExcelColumnMergeColumnsProps,
    type IExcelColumnUnmergeColumnsProps
}