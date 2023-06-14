import Action from './_action'
import {
    IExcelWorkbookActivateWorkbookProps, IExcelWorkbookOpenWorkbookProps,
    IExcelWorkbookCloseWorkbookProps, IExcelWorkbookCloseWorkbooksProps,
    IExcelWorkbookCreateWorkbookProps, IExcelWorkbookSaveWorkbookProps,
    IExcelWorkbookSaveAsWorkbookProps, IExcelWorkbookSaveCopyAsWorkbookProps,
    IExcelWorkbookProtectWorkbookProps, IExcelWorkbookUnprotectWorkbookProps,
    IExcelWorkbookPrintWorkbookProps, IExcelWorkbookZoomWorkbookProps,
    IExcelWorkbookFreezeWorkbookPanesProps, IExcelWorkbookUnfreezeWorkbookPanesProps,
    IExcelWorkbookGetInfoWorkbookProps
} from '../../types'


class ExcelWorkbook extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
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


class ExcelWorkbookActivateWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookActivateWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookOpenWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookOpenWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        const error = this.props.fileName ? ''
            : `The 'Filename' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}

class ExcelWorkbookCloseWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookCloseWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookCloseWorkbooks extends ExcelWorkbook {
    props: IExcelWorkbookCloseWorkbooksProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.emptyBody = true
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}

class ExcelWorkbookCreateWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookCreateWorkbookProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.emptyBody = true
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}

class ExcelWorkbookSaveWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookSaveWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookSaveAsWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookSaveAsWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetFilenameError()
    }
}

class ExcelWorkbookSaveCopyAsWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookSaveCopyAsWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetFilenameError()
    }
}

class ExcelWorkbookProtectWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookProtectWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookUnprotectWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookUnprotectWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookPrintWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookPrintWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookZoomWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookZoomWorkbookProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookFreezeWorkbookPanes extends ExcelWorkbook {
    props: IExcelWorkbookFreezeWorkbookPanesProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookUnfreezeWorkbookPanes extends ExcelWorkbook {
    props: IExcelWorkbookUnfreezeWorkbookPanesProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelWorkbookGetInfoWorkbook extends ExcelWorkbook {
    props: IExcelWorkbookGetInfoWorkbookProps
    constructor(guid: string) {
        super(guid)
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