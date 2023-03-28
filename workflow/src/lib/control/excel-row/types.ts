import { Base } from '../index'
import Data from './data'

class ExcelRow extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class SelectRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SetRowValue extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ClearRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class DeleteRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class InsertRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CopyRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CutRow extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class MergeRows extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class UnmergeRows extends ExcelRow {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    SelectRow, SetRowValue, ClearRow, DeleteRow, InsertRow, CopyRow, CutRow,
    MergeRows, UnmergeRows
}