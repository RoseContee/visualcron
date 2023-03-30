import { forceRendering } from '../../../store'
import { Base } from '../base'
import Data from './data'

class ExcelCell extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IExcelCellActivateCellData {
    address: string
}
type IExcelCellActivateCellValueField = 'address'

class ExcelCellActivateCell extends ExcelCell {
    data: IExcelCellActivateCellData
    constructor(index: number) {
        super(index)
        this.data = {
            address: ''
        }
    }
    UpdateValue(which: string, value: string): void {
        super.UpdateValue(which, value)
        this.CheckError()
        forceRendering()
    }
    GetError(): string {
        let error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error}\n${this.GetExcelActionsError()}`
    }
}


interface IExcelCellSelectAddressData {}

class ExcelCellSelectAddress extends ExcelCell {
    data: IExcelCellSelectAddressData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellSelectAllCellsData {}

class ExcelCellSelectAllCells extends ExcelCell {
    data: IExcelCellSelectAllCellsData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellSetCellValueData {}

class ExcelCellSetCellValue extends ExcelCell {
    data: IExcelCellSetCellValueData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellGetCellValueData {}

class ExcelCellGetCellValue extends ExcelCell {
    data: IExcelCellGetCellValueData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellClearCellData {}

class ExcelCellClearCell extends ExcelCell {
    data: IExcelCellClearCellData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellDeleteCellData {}

class ExcelCellDeleteCell extends ExcelCell {
    data: IExcelCellDeleteCellData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellInsertCellData {}

class ExcelCellInsertCell extends ExcelCell {
    data: IExcelCellInsertCellData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellCopyCellData {}

class ExcelCellCopyCell extends ExcelCell {
    data: IExcelCellCopyCellData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellCutCellData {}

class ExcelCellCutCell extends ExcelCell {
    data: IExcelCellCutCellData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellMergeCellsData {}

class ExcelCellMergeCells extends ExcelCell {
    data: IExcelCellMergeCellsData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellUnmergeCellsData {}

class ExcelCellUnmergeCells extends ExcelCell {
    data: IExcelCellUnmergeCellsData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IExcelCellPasteToCellData {}

class ExcelCellPasteToCell extends ExcelCell {
    data: IExcelCellPasteToCellData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


export {
    ExcelCellActivateCell, ExcelCellSelectAddress,
    ExcelCellSelectAllCells, ExcelCellSetCellValue,
    ExcelCellGetCellValue, ExcelCellClearCell,
    ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
    ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
    ExcelCellPasteToCell
}
export {
    type IExcelCellActivateCellData, type IExcelCellSelectAddressData,
    type IExcelCellSelectAllCellsData, type IExcelCellSetCellValueData,
    type IExcelCellGetCellValueData, type IExcelCellClearCellData,
    type IExcelCellDeleteCellData, type IExcelCellInsertCellData,
    type IExcelCellCopyCellData, type IExcelCellCutCellData,
    type IExcelCellMergeCellsData, type IExcelCellUnmergeCellsData,
    type IExcelCellPasteToCellData
}
export {
    type IExcelCellActivateCellValueField
}