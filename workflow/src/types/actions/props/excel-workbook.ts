interface IExcelWorkbookActivateWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

interface IExcelWorkbookOpenWorkbookProps {
    displayName?: string
    fileName?: string
    [key: string]: any
}

interface IExcelWorkbookCloseWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

interface IExcelWorkbookCloseWorkbooksProps {
    displayName?: string
    [key: string]: any
}

interface IExcelWorkbookCreateWorkbookProps {
    displayName?: string
    [key: string]: any
}

interface IExcelWorkbookSaveWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

interface IExcelWorkbookSaveAsWorkbookProps {
    displayName?: string
    workbook?: string
    fileName?: string
    [key: string]: any
}

interface IExcelWorkbookSaveCopyAsWorkbookProps {
    displayName?: string
    workbook?: string
    fileName?: string
    [key: string]: any
}

interface IExcelWorkbookProtectWorkbookProps {
    displayName?: string
    workbook?: string
    password?: string
    [key: string]: any
}

interface IExcelWorkbookUnprotectWorkbookProps {
    displayName?: string
    workbook?: string
    password?: string
    [key: string]: any
}

interface IExcelWorkbookPrintWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

interface IExcelWorkbookZoomWorkbookProps {
    displayName?: string
    workbook?: string
    zoom?: number
    [key: string]: any
}

interface IExcelWorkbookFreezeWorkbookPanesProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

interface IExcelWorkbookUnfreezeWorkbookPanesProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

interface IExcelWorkbookGetInfoWorkbookProps {
    displayName?: string
    workbook?: string
    info?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}


export {
    type IExcelWorkbookActivateWorkbookProps, type IExcelWorkbookOpenWorkbookProps,
    type IExcelWorkbookCloseWorkbookProps, type IExcelWorkbookCloseWorkbooksProps,
    type IExcelWorkbookCreateWorkbookProps, type IExcelWorkbookSaveWorkbookProps,
    type IExcelWorkbookSaveAsWorkbookProps, type IExcelWorkbookSaveCopyAsWorkbookProps,
    type IExcelWorkbookProtectWorkbookProps, type IExcelWorkbookUnprotectWorkbookProps,
    type IExcelWorkbookPrintWorkbookProps, type IExcelWorkbookZoomWorkbookProps,
    type IExcelWorkbookFreezeWorkbookPanesProps, type IExcelWorkbookUnfreezeWorkbookPanesProps,
    type IExcelWorkbookGetInfoWorkbookProps
}