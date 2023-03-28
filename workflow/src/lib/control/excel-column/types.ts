import { Base } from '../index'
import Data from './data'

class ExcelColumn extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class SelectColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SetColumnValue extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ClearColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class DeleteColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class InsertColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CopyColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CutColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class MergeColumns extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class UnmergeColumns extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    SelectColumn, SetColumnValue, ClearColumn, DeleteColumn, InsertColumn, CopyColumn,
    CutColumn, MergeColumns, UnmergeColumns
}