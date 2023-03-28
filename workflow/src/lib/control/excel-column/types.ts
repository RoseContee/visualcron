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
class ExcelColumnSelectColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnSetColumnValue extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnClearColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnDeleteColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnInsertColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnCopyColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnCutColumn extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnMergeColumns extends ExcelColumn {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelColumnUnmergeColumns extends ExcelColumn {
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