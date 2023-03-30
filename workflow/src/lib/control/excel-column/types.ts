import { Base } from '../base'
import Data from './data'

class ExcelColumn extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IExcelColumnSelectColumnData {}

class ExcelColumnSelectColumn extends ExcelColumn {
    data: IExcelColumnSelectColumnData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnSetColumnValueData {}

class ExcelColumnSetColumnValue extends ExcelColumn {
    data: IExcelColumnSetColumnValueData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnClearColumnData {}

class ExcelColumnClearColumn extends ExcelColumn {
    data: IExcelColumnClearColumnData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnDeleteColumnData {}

class ExcelColumnDeleteColumn extends ExcelColumn {
    data: IExcelColumnDeleteColumnData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnInsertColumnData {}

class ExcelColumnInsertColumn extends ExcelColumn {
    data: IExcelColumnInsertColumnData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnCopyColumnData {}

class ExcelColumnCopyColumn extends ExcelColumn {
    data: IExcelColumnCopyColumnData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnCutColumnData {}

class ExcelColumnCutColumn extends ExcelColumn {
    data: IExcelColumnCutColumnData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnMergeColumnsData {}

class ExcelColumnMergeColumns extends ExcelColumn {
    data: IExcelColumnMergeColumnsData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelColumnUnmergeColumnsData {}

class ExcelColumnUnmergeColumns extends ExcelColumn {
    data: IExcelColumnUnmergeColumnsData
    constructor(index: number) {
        super(index)
        this.data = {}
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