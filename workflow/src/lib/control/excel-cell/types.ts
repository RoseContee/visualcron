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
class ExcelCellActivateCell extends ExcelCell {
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
class ExcelCellSelectAddress extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellSelectAllCells extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellSetCellValue extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellGetCellValue extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellClearCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellDeleteCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellInsertCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellCopyCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellCutCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellMergeCells extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellUnmergeCells extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExcelCellPasteToCell extends ExcelCell {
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