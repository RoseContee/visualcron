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


interface IExcelWorkbookActivateWorkbookData {}

class ExcelWorkbookActivateWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookActivateWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookOpenWorkbookData {}

class ExcelWorkbookOpenWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookOpenWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookCloseWorkbookData {}

class ExcelWorkbookCloseWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookCloseWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookCloseWorkbooksData {}

class ExcelWorkbookCloseWorkbooks extends ExcelWorkbook {
    data: IExcelWorkbookCloseWorkbooksData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookCreateWorkbookData {}

class ExcelWorkbookCreateWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookCreateWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookSaveWorkbookData {}

class ExcelWorkbookSaveWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookSaveWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookSaveAsWorkbookData {}

class ExcelWorkbookSaveAsWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookSaveAsWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookSaveCopyAsWorkbookData {}

class ExcelWorkbookSaveCopyAsWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookSaveCopyAsWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookProtectWorkbookData {}

class ExcelWorkbookProtectWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookProtectWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookUnprotectWorkbookData {}

class ExcelWorkbookUnprotectWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookUnprotectWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookPrintWorkbookData {}

class ExcelWorkbookPrintWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookPrintWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookZoomWorkbookData {}

class ExcelWorkbookZoomWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookZoomWorkbookData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookFreezeWorkbookPanesData {}

class ExcelWorkbookFreezeWorkbookPanes extends ExcelWorkbook {
    data: IExcelWorkbookFreezeWorkbookPanesData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookUnfreezeWorkbookPanesData {}

class ExcelWorkbookUnfreezeWorkbookPanes extends ExcelWorkbook {
    data: IExcelWorkbookUnfreezeWorkbookPanesData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelWorkbookGetInfoWorkbookData {}

class ExcelWorkbookGetInfoWorkbook extends ExcelWorkbook {
    data: IExcelWorkbookGetInfoWorkbookData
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
export {
    type IExcelWorkbookActivateWorkbookData, type IExcelWorkbookOpenWorkbookData,
    type IExcelWorkbookCloseWorkbookData, type IExcelWorkbookCloseWorkbooksData,
    type IExcelWorkbookCreateWorkbookData, type IExcelWorkbookSaveWorkbookData,
    type IExcelWorkbookSaveAsWorkbookData, type IExcelWorkbookSaveCopyAsWorkbookData,
    type IExcelWorkbookProtectWorkbookData, type IExcelWorkbookUnprotectWorkbookData,
    type IExcelWorkbookPrintWorkbookData, type IExcelWorkbookZoomWorkbookData,
    type IExcelWorkbookFreezeWorkbookPanesData, type IExcelWorkbookUnfreezeWorkbookPanesData,
    type IExcelWorkbookGetInfoWorkbookData
}