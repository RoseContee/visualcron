import { Base } from '../base'
import Data from './data'

class ExcelSheet extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}
class ExcelSheetActivateSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetSelectAllSheets extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetSelectSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetCreateSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetDeleteSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetHideSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetShowSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetCopySheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetMoveSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetRenameSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetProtectSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetUnprotectSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelSheetSetPageOrientation extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    ExcelSheetActivateSheet, ExcelSheetSelectAllSheets,
    ExcelSheetSelectSheet, ExcelSheetCreateSheet,
    ExcelSheetDeleteSheet, ExcelSheetHideSheet,
    ExcelSheetShowSheet, ExcelSheetCopySheet,
    ExcelSheetMoveSheet, ExcelSheetRenameSheet,
    ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
    ExcelSheetSetPageOrientation
}