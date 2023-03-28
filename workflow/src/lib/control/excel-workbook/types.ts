import { Base } from '../base'
import Data from './data'

class ExcelWorkbook extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}
class ExcelWorkbookActivateWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookOpenWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookCloseWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookCloseWorkbooks extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookCreateWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookSaveWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookSaveAsWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookSaveCopyAsWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookProtectWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookUnprotectWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookPrintWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookZoomWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookFreezeWorkbookPanes extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookUnfreezeWorkbookPanes extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelWorkbookGetInfoWorkbook extends ExcelWorkbook {
    constructor(index: number) {
        super(index)
        this.data = {}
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