import Action from './_action'
import {
    IExcelSheetActivateSheetProps, IExcelSheetSelectAllSheetsProps,
    IExcelSheetSelectSheetProps, IExcelSheetCreateSheetProps,
    IExcelSheetDeleteSheetProps, IExcelSheetHideSheetProps,
    IExcelSheetShowSheetProps, IExcelSheetCopySheetProps,
    IExcelSheetMoveSheetProps, IExcelSheetRenameSheetProps,
    IExcelSheetProtectSheetProps, IExcelSheetUnprotectSheetProps,
    IExcelSheetSetPageOrientationProps
} from '../../types'


class ExcelSheet extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
    GetError(): string {
        const error = this.props.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


class ExcelSheetActivateSheet extends ExcelSheet {
    props: IExcelSheetActivateSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetSelectAllSheets extends ExcelSheet {
    props: IExcelSheetSelectAllSheetsProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}

class ExcelSheetSelectSheet extends ExcelSheet {
    props: IExcelSheetSelectSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetCreateSheet extends ExcelSheet {
    props: IExcelSheetCreateSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetDeleteSheet extends ExcelSheet {
    props: IExcelSheetDeleteSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetHideSheet extends ExcelSheet {
    props: IExcelSheetHideSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetShowSheet extends ExcelSheet {
    props: IExcelSheetShowSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetCopySheet extends ExcelSheet {
    props: IExcelSheetCopySheetProps
    constructor(guid: string) {
        super(guid)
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

class ExcelSheetMoveSheet extends ExcelSheet {
    props: IExcelSheetMoveSheetProps
    constructor(guid: string) {
        super(guid)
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

class ExcelSheetRenameSheet extends ExcelSheet {
    props: IExcelSheetRenameSheetProps
    constructor(guid: string) {
        super(guid)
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

class ExcelSheetProtectSheet extends ExcelSheet {
    props: IExcelSheetProtectSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetUnprotectSheet extends ExcelSheet {
    props: IExcelSheetUnprotectSheetProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelSheetSetPageOrientation extends ExcelSheet {
    props: IExcelSheetSetPageOrientationProps
    constructor(guid: string) {
        super(guid)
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