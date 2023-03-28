import { Base } from '../index'
import Data from './data'

class ExcelSheet extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class ActivateSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SelectAllSheets extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SelectSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CreateSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class DeleteSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class HideSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ShowSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CopySheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class MoveSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class RenameSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ProtectSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class UnprotectSheet extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SetPageOrientation extends ExcelSheet {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    ActivateSheet, SelectAllSheets, SelectSheet, CreateSheet, DeleteSheet, HideSheet,
    ShowSheet, CopySheet, MoveSheet, RenameSheet, ProtectSheet, UnprotectSheet,
    SetPageOrientation
}