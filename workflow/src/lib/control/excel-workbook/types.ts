import { Base } from '../index'
import Data from './data'

class ExcelWorkbook extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class ActivateWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class OpenWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CloseWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CloseWorkbooks extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CreateWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SaveWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SaveAsWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SaveCopyAsWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ProtectWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class UnprotectWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class PrintWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ZoomWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class FreezeWorkbookPanes extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class UnfreezeWorkbookPanes extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class GetInfoWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    ActivateWorkbook, OpenWorkbook, CloseWorkbook, CloseWorkbooks, CreateWorkbook,
    SaveWorkbook, SaveAsWorkbook, SaveCopyAsWorkbook, ProtectWorkbook, UnprotectWorkbook,
    PrintWorkbook, ZoomWorkbook, FreezeWorkbookPanes, UnfreezeWorkbookPanes,
    GetInfoWorkbook
}