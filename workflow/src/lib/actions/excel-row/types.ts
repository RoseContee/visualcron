import { Base } from '../base'
import Data from './data'

class ExcelRow extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IExcelRowSelectRowData {
    row: string
}

class ExcelRowSelectRow extends ExcelRow {
    data: IExcelRowSelectRowData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            row: ''
        }
    }
    GetError(): string {
        const error = this.data.row ? ''
            : `The 'Row' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowSetRowValueData {
    row: string,
    value: string
}

class ExcelRowSetRowValue extends ExcelRow {
    data: IExcelRowSetRowValueData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            row: '',
            value: ''
        }
    }
    GetError(): string {
        const error = this.data.row ? ''
            : `The 'Row' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowClearRowData {
    row: string
}

class ExcelRowClearRow extends ExcelRow {
    data: IExcelRowClearRowData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            row: ''
        }
    }
    GetError(): string {
        const error = this.data.row ? ''
            : `The 'Row' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowDeleteRowData {
    row: string
}

class ExcelRowDeleteRow extends ExcelRow {
    data: IExcelRowDeleteRowData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            row: ''
        }
    }
    GetError(): string {
        const error = this.data.row ? ''
            : `The 'Row' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowInsertRowData {
    row: string
}

class ExcelRowInsertRow extends ExcelRow {
    data: IExcelRowInsertRowData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            row: ''
        }
    }
    GetError(): string {
        const error = this.data.row ? ''
            : `The 'Row' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowCopyRowData {
    sourceRow: string,
    destRow: string
}

class ExcelRowCopyRow extends ExcelRow {
    data: IExcelRowCopyRowData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceRow: '',
            destRow: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceRow ? ''
            : `The 'SourceRow' field must be filled.`
        const error2 = this.data.destRow ? ''
            : `The 'DestinationRow' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowCutRowData {
    sourceRow: string,
    destRow: string
}

class ExcelRowCutRow extends ExcelRow {
    data: IExcelRowCutRowData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceRow: '',
            destRow: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceRow ? ''
            : `The 'SourceRow' field must be filled.`
        const error2 = this.data.destRow ? ''
            : `The 'DestinationRow' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowMergeRowsData {
    sourceRow: string,
    destRow: string
}

class ExcelRowMergeRows extends ExcelRow {
    data: IExcelRowMergeRowsData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceRow: '',
            destRow: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceRow ? ''
            : `The 'SourceRow' field must be filled.`
        const error2 = this.data.destRow ? ''
            : `The 'DestinationRow' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelRowUnmergeRowsData {
    row: string
}

class ExcelRowUnmergeRows extends ExcelRow {
    data: IExcelRowUnmergeRowsData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            row: ''
        }
    }
    GetError(): string {
        const error = this.data.row ? ''
            : `The 'Row' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


export {
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow,
    ExcelRowDeleteRow, ExcelRowInsertRow, ExcelRowCopyRow,
    ExcelRowCutRow, ExcelRowMergeRows, ExcelRowUnmergeRows
}
export {
    type IExcelRowSelectRowData, type IExcelRowSetRowValueData,
    type IExcelRowClearRowData, type IExcelRowDeleteRowData,
    type IExcelRowInsertRowData, type IExcelRowCopyRowData,
    type IExcelRowCutRowData, type IExcelRowMergeRowsData,
    type IExcelRowUnmergeRowsData
}