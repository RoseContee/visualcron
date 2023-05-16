import { Base } from '../base'

class ExcelWorkbook extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
    GetError(): string {
        const error = this.props.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
    GetFilenameError(): string {
        const error1 = this.props.workbook ? ''
            : `The 'Workbook' field must be filled.`
        const error2 = this.props.fileName ? ''
            : `The 'Filename' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookActivateWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

class ExcelWorkbookActivateWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookActivateWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookOpenWorkbookProps {
    displayName?: string
    fileName?: string
    [key: string]: any
}

class ExcelWorkbookOpenWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookOpenWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        const error = this.props.fileName ? ''
            : `The 'Filename' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookCloseWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

class ExcelWorkbookCloseWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookCloseWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookCloseWorkbooksProps {
    displayName?: string
    [key: string]: any
}

class ExcelWorkbookCloseWorkbooks extends ExcelWorkbook {
    props: IExcelWorkbookCloseWorkbooksProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.emptyBody = true
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelWorkbookCreateWorkbookProps {
    displayName?: string
    [key: string]: any
}

class ExcelWorkbookCreateWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookCreateWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.emptyBody = true
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelWorkbookSaveWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

class ExcelWorkbookSaveWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookSaveWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookSaveAsWorkbookProps {
    displayName?: string
    workbook?: string
    fileName?: string
    [key: string]: any
}

class ExcelWorkbookSaveAsWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookSaveAsWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetFilenameError()
    }
}


interface IExcelWorkbookSaveCopyAsWorkbookProps {
    displayName?: string
    workbook?: string
    fileName?: string
    [key: string]: any
}

class ExcelWorkbookSaveCopyAsWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookSaveCopyAsWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetFilenameError()
    }
}


interface IExcelWorkbookProtectWorkbookProps {
    displayName?: string
    workbook?: string
    password?: string
    [key: string]: any
}

class ExcelWorkbookProtectWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookProtectWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookUnprotectWorkbookProps {
    displayName?: string
    workbook?: string
    password?: string
    [key: string]: any
}

class ExcelWorkbookUnprotectWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookUnprotectWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookPrintWorkbookProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

class ExcelWorkbookPrintWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookPrintWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookZoomWorkbookProps {
    displayName?: string
    workbook?: string
    zoom?: number
    [key: string]: any
}

class ExcelWorkbookZoomWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookZoomWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookFreezeWorkbookPanesProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

class ExcelWorkbookFreezeWorkbookPanes extends ExcelWorkbook {
    props: IExcelWorkbookFreezeWorkbookPanesProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookUnfreezeWorkbookPanesProps {
    displayName?: string
    workbook?: string
    [key: string]: any
}

class ExcelWorkbookUnfreezeWorkbookPanes extends ExcelWorkbook {
    props: IExcelWorkbookUnfreezeWorkbookPanesProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelWorkbookGetInfoWorkbookProps {
    displayName?: string
    workbook?: string
    info?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}

class ExcelWorkbookGetInfoWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookGetInfoWorkbookProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


export {
    ExcelWorkbookActivateWorkbook, ExcelWorkbookOpenWorkbook,
    ExcelWorkbookCloseWorkbook, ExcelWorkbookCloseWorkbooks,
    ExcelWorkbookCreateWorkbook, ExcelWorkbookSaveWorkbook,
    ExcelWorkbookSaveAsWorkbook, ExcelWorkbookSaveCopyAsWorkbook,
    ExcelWorkbookProtectWorkbook, ExcelWorkbookUnprotectWorkbook,
    ExcelWorkbookPrintWorkbook, ExcelWorkbookZoomWorkbook,
    ExcelWorkbookFreezeWorkbookPanes, ExcelWorkbookUnfreezeWorkbookPanes,
    ExcelWorkbookGetInfoWorkbook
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