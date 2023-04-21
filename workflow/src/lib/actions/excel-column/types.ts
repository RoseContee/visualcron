import { Base } from '../base'
import Data from './data'

class ExcelColumn extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IExcelColumnSelectColumnData {
    column: string
}

class ExcelColumnSelectColumn extends ExcelColumn {
    data: IExcelColumnSelectColumnData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            column: ''
        }
    }
    GetError(): string {
        const error = this.data.column ? ''
            : `The 'Column' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnSetColumnValueData {
    column: string,
    value: string
}

class ExcelColumnSetColumnValue extends ExcelColumn {
    data: IExcelColumnSetColumnValueData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            column: '',
            value: ''
        }
    }
    GetError(): string {
        const error = this.data.column ? ''
            : `The 'Column' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnClearColumnData {
    column: string
}

class ExcelColumnClearColumn extends ExcelColumn {
    data: IExcelColumnClearColumnData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            column: ''
        }
    }
    GetError(): string {
        const error = this.data.column ? ''
            : `The 'Column' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnDeleteColumnData {
    column: string
}

class ExcelColumnDeleteColumn extends ExcelColumn {
    data: IExcelColumnDeleteColumnData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            column: ''
        }
    }
    GetError(): string {
        const error = this.data.column ? ''
            : `The 'Column' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnInsertColumnData {
    column: string
}

class ExcelColumnInsertColumn extends ExcelColumn {
    data: IExcelColumnInsertColumnData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            column: ''
        }
    }
    GetError(): string {
        const error = this.data.column ? ''
            : `The 'Column' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnCopyColumnData {
    sourceColumn: string,
    destColumn: string
}

class ExcelColumnCopyColumn extends ExcelColumn {
    data: IExcelColumnCopyColumnData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceColumn: '',
            destColumn: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceColumn ? ''
            : `The 'SourceColumn' field must be filled.`
        const error2 = this.data.destColumn ? ''
            : `The 'DestinationColumn' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnCutColumnData {
    sourceColumn: string,
    destColumn: string
}

class ExcelColumnCutColumn extends ExcelColumn {
    data: IExcelColumnCutColumnData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceColumn: '',
            destColumn: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceColumn ? ''
            : `The 'SourceColumn' field must be filled.`
        const error2 = this.data.destColumn ? ''
            : `The 'DestinationColumn' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnMergeColumnsData {
    sourceColumn: string,
    destColumn: string
}

class ExcelColumnMergeColumns extends ExcelColumn {
    data: IExcelColumnMergeColumnsData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceColumn: '',
            destColumn: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceColumn ? ''
            : `The 'SourceColumn' field must be filled.`
        const error2 = this.data.destColumn ? ''
            : `The 'DestinationColumn' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelColumnUnmergeColumnsData {
    column: string
}

class ExcelColumnUnmergeColumns extends ExcelColumn {
    data: IExcelColumnUnmergeColumnsData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            column: ''
        }
    }
    GetError(): string {
        const error = this.data.column ? ''
            : `The 'Column' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


export {
    ExcelColumnSelectColumn, ExcelColumnSetColumnValue,
    ExcelColumnClearColumn, ExcelColumnDeleteColumn,
    ExcelColumnInsertColumn, ExcelColumnCopyColumn,
    ExcelColumnCutColumn, ExcelColumnMergeColumns,
    ExcelColumnUnmergeColumns
}
export {
    type IExcelColumnSelectColumnData, type IExcelColumnSetColumnValueData,
    type IExcelColumnClearColumnData, type IExcelColumnDeleteColumnData,
    type IExcelColumnInsertColumnData, type IExcelColumnCopyColumnData,
    type IExcelColumnCutColumnData, type IExcelColumnMergeColumnsData,
    type IExcelColumnUnmergeColumnsData
}