import { Base } from '../index'
import Data from './data'
import { forceRendering } from '../../../store'

class ExcelCell extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class ActivateCell extends ExcelCell {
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
class SelectAddress extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SelectAllCells extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SetCellValue extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class GetCellValue extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ClearCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class DeleteCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class InsertCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CopyCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CutCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class MergeCells extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class UnmergeCells extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class PasteToCell extends ExcelCell {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    ActivateCell, SelectAddress, SelectAllCells, SetCellValue, GetCellValue, ClearCell,
    DeleteCell, InsertCell, CopyCell, CutCell, MergeCells, UnmergeCells, PasteToCell
}