interface IExcelSheetActivateSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

interface IExcelSheetSelectAllSheetsProps {
    displayName?: string
    [key: string]: any
}

interface IExcelSheetSelectSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

interface IExcelSheetCreateSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

interface IExcelSheetDeleteSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

interface IExcelSheetHideSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

interface IExcelSheetShowSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

interface IExcelSheetCopySheetProps {
    displayName?: string
    sourceSheet?: string
    destSheet?: string
    [key: string]: any
}

interface IExcelSheetMoveSheetProps {
    displayName?: string
    sheet?: string
    afterSheet?: string
    [key: string]: any
}

interface IExcelSheetRenameSheetProps {
    displayName?: string
    sheet?: string
    newName?: string
    [key: string]: any
}

interface IExcelSheetProtectSheetProps {
    displayName?: string
    sheet?: string
    password?: string
    [key: string]: any
}

interface IExcelSheetUnprotectSheetProps {
    displayName?: string
    sheet?: string
    password?: string
    [key: string]: any
}

interface IExcelSheetSetPageOrientationProps {
    displayName?: string
    sheet?: string
    orientation?: string
    [key: string]: any
}


export {
    type IExcelSheetActivateSheetProps, type IExcelSheetSelectAllSheetsProps,
    type IExcelSheetSelectSheetProps, type IExcelSheetCreateSheetProps,
    type IExcelSheetDeleteSheetProps, type IExcelSheetHideSheetProps,
    type IExcelSheetShowSheetProps, type IExcelSheetCopySheetProps,
    type IExcelSheetMoveSheetProps, type IExcelSheetRenameSheetProps,
    type IExcelSheetProtectSheetProps, type IExcelSheetUnprotectSheetProps,
    type IExcelSheetSetPageOrientationProps
}