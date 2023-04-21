import { Base } from '../base'
import Data from './data'

class ExcelSheet extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IExcelSheetActivateSheetData {
    sheet: string
}

class ExcelSheetActivateSheet extends ExcelSheet {
    data: IExcelSheetActivateSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetSelectAllSheetsData {}

class ExcelSheetSelectAllSheets extends ExcelSheet {
    data: IExcelSheetSelectAllSheetsData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.needAction = 'Excel'
        this.data = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSheetSelectSheetData {
    sheet: string
}

class ExcelSheetSelectSheet extends ExcelSheet {
    data: IExcelSheetSelectSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetCreateSheetData {
    sheet: string
}

class ExcelSheetCreateSheet extends ExcelSheet {
    data: IExcelSheetCreateSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetDeleteSheetData {
    sheet: string
}

class ExcelSheetDeleteSheet extends ExcelSheet {
    data: IExcelSheetDeleteSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetHideSheetData {
    sheet: string
}

class ExcelSheetHideSheet extends ExcelSheet {
    data: IExcelSheetHideSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetShowSheetData {
    sheet: string
}

class ExcelSheetShowSheet extends ExcelSheet {
    data: IExcelSheetShowSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetCopySheetData {
    sourceSheet: string,
    destSheet: string
}

class ExcelSheetCopySheet extends ExcelSheet {
    data: IExcelSheetCopySheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceSheet: '',
            destSheet: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceSheet ? ''
            : `The 'SourceSheet' field must be filled.`
        const error2 = this.data.destSheet ? ''
            : `The 'DestinationSheet' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetMoveSheetData {
    sheet: string,
    afterSheet: string
}

class ExcelSheetMoveSheet extends ExcelSheet {
    data: IExcelSheetMoveSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: '',
            afterSheet: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        const error2 = this.data.afterSheet ? ''
            : `The 'AfterSheet' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetRenameSheetData {
    sheet: string,
    newName: string
}

class ExcelSheetRenameSheet extends ExcelSheet {
    data: IExcelSheetRenameSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: '',
            newName: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        const error2 = this.data.newName ? ''
            : `The 'NewName' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetProtectSheetData {
    sheet: string,
    password: string
}

class ExcelSheetProtectSheet extends ExcelSheet {
    data: IExcelSheetProtectSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: '',
            password: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetUnprotectSheetData {
    sheet: string,
    password: string
}

class ExcelSheetUnprotectSheet extends ExcelSheet {
    data: IExcelSheetUnprotectSheetData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: '',
            password: ''
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelSheetSetPageOrientationData {
    sheet: string,
    orientation: string
}

class ExcelSheetSetPageOrientation extends ExcelSheet {
    data: IExcelSheetSetPageOrientationData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sheet: '',
            orientation: 'Portrait'
        }
    }
    GetError(): string {
        const error = this.data.sheet ? ''
            : `The 'Sheet' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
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
    type IExcelSheetActivateSheetData, type IExcelSheetSelectAllSheetsData,
    type IExcelSheetSelectSheetData, type IExcelSheetCreateSheetData,
    type IExcelSheetDeleteSheetData, type IExcelSheetHideSheetData,
    type IExcelSheetShowSheetData, type IExcelSheetCopySheetData,
    type IExcelSheetMoveSheetData, type IExcelSheetRenameSheetData,
    type IExcelSheetProtectSheetData, type IExcelSheetUnprotectSheetData,
    type IExcelSheetSetPageOrientationData
}