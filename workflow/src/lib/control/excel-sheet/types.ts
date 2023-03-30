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


interface IExcelSheetActivateSheetData {}

class ExcelSheetActivateSheet extends ExcelSheet {
    data: IExcelSheetActivateSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetSelectAllSheetsData {}

class ExcelSheetSelectAllSheets extends ExcelSheet {
    data: IExcelSheetSelectAllSheetsData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetSelectSheet {}

class ExcelSheetSelectSheet extends ExcelSheet {
    data: IExcelSheetSelectAllSheetsData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetCreateSheetData {}

class ExcelSheetCreateSheet extends ExcelSheet {
    data: IExcelSheetCreateSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetDeleteSheetData {}

class ExcelSheetDeleteSheet extends ExcelSheet {
    data: IExcelSheetDeleteSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetHideSheetData {}

class ExcelSheetHideSheet extends ExcelSheet {
    data: IExcelSheetHideSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetShowSheetData {}

class ExcelSheetShowSheet extends ExcelSheet {
    data: IExcelSheetShowSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetCopySheetData {}

class ExcelSheetCopySheet extends ExcelSheet {
    data: IExcelSheetCopySheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetMoveSheetData {}

class ExcelSheetMoveSheet extends ExcelSheet {
    data: IExcelSheetMoveSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetRenameSheetData {}

class ExcelSheetRenameSheet extends ExcelSheet {
    data: IExcelSheetRenameSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetProtectSheetData {}

class ExcelSheetProtectSheet extends ExcelSheet {
    data: IExcelSheetProtectSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetUnprotectSheetData {}

class ExcelSheetUnprotectSheet extends ExcelSheet {
    data: IExcelSheetUnprotectSheetData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelSheetSetPageOrientationData {}

class ExcelSheetSetPageOrientation extends ExcelSheet {
    data: IExcelSheetSetPageOrientationData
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
export {
    type IExcelSheetActivateSheetData, type IExcelSheetSelectAllSheetsData,
    type IExcelSheetSelectSheet, type IExcelSheetCreateSheetData,
    type IExcelSheetDeleteSheetData, type IExcelSheetHideSheetData,
    type IExcelSheetShowSheetData, type IExcelSheetCopySheetData,
    type IExcelSheetMoveSheetData, type IExcelSheetRenameSheetData,
    type IExcelSheetProtectSheetData, type IExcelSheetUnprotectSheetData,
    type IExcelSheetSetPageOrientationData
}