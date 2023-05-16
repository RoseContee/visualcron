import { Base } from '../base'

class ExcelSheet extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
    GetError(): string {
        const error = this.props.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetActivateSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

class ExcelSheetActivateSheet extends ExcelSheet {
    props: IExcelSheetActivateSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetSelectAllSheetsProps {
    displayName?: string
    [key: string]: any
}

class ExcelSheetSelectAllSheets extends ExcelSheet {
    props: IExcelSheetSelectAllSheetsProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSheetSelectSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

class ExcelSheetSelectSheet extends ExcelSheet {
    props: IExcelSheetSelectSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetCreateSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

class ExcelSheetCreateSheet extends ExcelSheet {
    props: IExcelSheetCreateSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetDeleteSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

class ExcelSheetDeleteSheet extends ExcelSheet {
    props: IExcelSheetDeleteSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetHideSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

class ExcelSheetHideSheet extends ExcelSheet {
    props: IExcelSheetHideSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetShowSheetProps {
    displayName?: string
    sheet?: string
    [key: string]: any
}

class ExcelSheetShowSheet extends ExcelSheet {
    props: IExcelSheetShowSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetCopySheetProps {
    displayName?: string
    sourceSheet?: string
    destSheet?: string
    [key: string]: any
}

class ExcelSheetCopySheet extends ExcelSheet {
    props: IExcelSheetCopySheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        const error1 = this.props.sourceSheet ? ''
            : `The 'SourceSheet' field must be filled.`
        const error2 = this.props.destSheet ? ''
            : `The 'DestinationSheet' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetMoveSheetProps {
    displayName?: string
    sheet?: string
    afterSheet?: string
    [key: string]: any
}

class ExcelSheetMoveSheet extends ExcelSheet {
    props: IExcelSheetMoveSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        const error1 = this.props.sheet ? ''
            : `The 'Sheet' field must be filled.`
        const error2 = this.props.afterSheet ? ''
            : `The 'AfterSheet' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetRenameSheetProps {
    displayName?: string
    sheet?: string
    newName?: string
    [key: string]: any
}

class ExcelSheetRenameSheet extends ExcelSheet {
    props: IExcelSheetRenameSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        const error1 = this.props.sheet ? ''
            : `The 'Sheet' field must be filled.`
        const error2 = this.props.newName ? ''
            : `The 'NewName' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetProtectSheetProps {
    displayName?: string
    sheet?: string
    password?: string
    [key: string]: any
}

class ExcelSheetProtectSheet extends ExcelSheet {
    props: IExcelSheetProtectSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetUnprotectSheetProps {
    displayName?: string
    sheet?: string
    password?: string
    [key: string]: any
}

class ExcelSheetUnprotectSheet extends ExcelSheet {
    props: IExcelSheetUnprotectSheetProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelSheetSetPageOrientationProps {
    displayName?: string
    sheet?: string
    orientation?: string
    [key: string]: any
}

class ExcelSheetSetPageOrientation extends ExcelSheet {
    props: IExcelSheetSetPageOrientationProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


export {
    ExcelSheetActivateSheet, ExcelSheetSelectAllSheets,
    ExcelSheetSelectSheet, ExcelSheetCreateSheet,
    ExcelSheetDeleteSheet, ExcelSheetHideSheet,
    ExcelSheetShowSheet, ExcelSheetCopySheet,
    ExcelSheetMoveSheet, ExcelSheetRenameSheet,
    ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
    ExcelSheetSetPageOrientation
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