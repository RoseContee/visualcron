import { Base } from '../base'
import Data from './data'

class ExcelWorkbook extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IExcelWorkbookActivateWorkbookData {
    workbook: string
}

class ExcelWorkbookActivateWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookActivateWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookOpenWorkbookData {
    filename: string
}

class ExcelWorkbookOpenWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookOpenWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            filename: ''
        }
    }
    GetError(): string {
        const error = this.data.filename ? ''
            : `The 'Filename' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookCloseWorkbookData {
    workbook: string
}

class ExcelWorkbookCloseWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookCloseWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookCloseWorkbooksData {}

class ExcelWorkbookCloseWorkbooks extends ExcelWorkbook {
    data: IExcelWorkbookCloseWorkbooksData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.emptyBody = true
        this.needAction = 'Excel'
        this.data = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelWorkbookCreateWorkbookData {}

class ExcelWorkbookCreateWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookCreateWorkbookData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.emptyBody = true
        this.needAction = 'Excel'
        this.data = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelWorkbookSaveWorkbookData {
    workbook: string
}

class ExcelWorkbookSaveWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookSaveWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookSaveAsWorkbookData {
    workbook: string,
    filename: string
}

class ExcelWorkbookSaveAsWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookSaveAsWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: '',
            filename: ''
        }
    }
    GetError(): string {
        const error1 = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        const error2 = this.data.filename ? ''
            : `The 'Filename' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookSaveCopyAsWorkbookData {
    workbook: string,
    filename: string
}

class ExcelWorkbookSaveCopyAsWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookSaveCopyAsWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: '',
            filename: ''
        }
    }
    GetError(): string {
        const error1 = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        const error2 = this.data.filename ? ''
            : `The 'Filename' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookProtectWorkbookData {
    workbook: string,
    password: string
}

class ExcelWorkbookProtectWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookProtectWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: '',
            password: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookUnprotectWorkbookData {
    workbook: string,
    password: string
}

class ExcelWorkbookUnprotectWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookUnprotectWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: '',
            password: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookPrintWorkbookData {
    workbook: string
}

class ExcelWorkbookPrintWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookPrintWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookZoomWorkbookData {
    workbook: string,
    zoom: number
}

class ExcelWorkbookZoomWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookZoomWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: '',
            zoom: 100
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookFreezeWorkbookPanesData {
    workbook: string
}

class ExcelWorkbookFreezeWorkbookPanes extends ExcelWorkbook {
    data: IExcelWorkbookFreezeWorkbookPanesData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookUnfreezeWorkbookPanesData {
    workbook: string
}

class ExcelWorkbookUnfreezeWorkbookPanes extends ExcelWorkbook {
    data: IExcelWorkbookUnfreezeWorkbookPanesData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelWorkbookGetInfoWorkbookData {
    workbook: string,
    info: string,
    variableType: string,
    variable: string
}

class ExcelWorkbookGetInfoWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookGetInfoWorkbookData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            workbook: '',
            info: '',
            variableType: 'User',
            variable: ''
        }
    }
    GetError(): string {
        const error = this.data.workbook ? ''
            : `The 'Workbook' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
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
    type IExcelWorkbookActivateWorkbookData, type IExcelWorkbookOpenWorkbookData,
    type IExcelWorkbookCloseWorkbookData, type IExcelWorkbookCloseWorkbooksData,
    type IExcelWorkbookCreateWorkbookData, type IExcelWorkbookSaveWorkbookData,
    type IExcelWorkbookSaveAsWorkbookData, type IExcelWorkbookSaveCopyAsWorkbookData,
    type IExcelWorkbookProtectWorkbookData, type IExcelWorkbookUnprotectWorkbookData,
    type IExcelWorkbookPrintWorkbookData, type IExcelWorkbookZoomWorkbookData,
    type IExcelWorkbookFreezeWorkbookPanesData, type IExcelWorkbookUnfreezeWorkbookPanesData,
    type IExcelWorkbookGetInfoWorkbookData
}