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
class ExcelRowSelectRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowSetRowValue extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowClearRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowDeleteRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowInsertRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowCopyRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowCutRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowMergeRows extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelRowUnmergeRows extends ExcelRow {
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