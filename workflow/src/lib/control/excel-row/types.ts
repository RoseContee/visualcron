import { Base } from '../base'
import Data from './data'

class ExcelRow extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IExcelRowSelectRowData {}

class ExcelRowSelectRow extends ExcelRow {
    data: IExcelRowSelectRowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowSetRowValueData {}

class ExcelRowSetRowValue extends ExcelRow {
    data: IExcelRowSetRowValueData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowClearRowData {}

class ExcelRowClearRow extends ExcelRow {
    data: IExcelRowClearRowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowDeleteRowData {}

class ExcelRowDeleteRow extends ExcelRow {
    data: IExcelRowDeleteRowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowInsertRowData {}

class ExcelRowInsertRow extends ExcelRow {
    data: IExcelRowInsertRowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowCopyRowData {}

class ExcelRowCopyRow extends ExcelRow {
    data: IExcelRowCopyRowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowCutRowData {}

class ExcelRowCutRow extends ExcelRow {
    data: IExcelRowCutRowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowMergeRowsData {}

class ExcelRowMergeRows extends ExcelRow {
    data: IExcelRowMergeRowsData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelRowUnmergeRowsData {}

class ExcelRowUnmergeRows extends ExcelRow {
    data: IExcelRowUnmergeRowsData
    constructor(index: number) {
        super(index)
        this.data = {}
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