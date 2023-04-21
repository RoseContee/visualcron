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

class ExcelCellActivateCell extends ExcelCell {
    data: IExcelCellActivateCellData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: ''
        }
    }
    GetError(): string {
        const error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellSelectAddressData {
    address: string
}

class ExcelCellSelectAddress extends ExcelCell {
    data: IExcelCellSelectAddressData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: ''
        }
    }
    GetError(): string {
        const error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellSelectAllCellsData {}

class ExcelCellSelectAllCells extends ExcelCell {
    data: IExcelCellSelectAllCellsData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.needAction = 'Excel'
        this.data = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelCellSetCellValueData {
    address: string,
    value: string
}

class ExcelCellSetCellValue extends ExcelCell {
    data: IExcelCellSetCellValueData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: '',
            value: ''
        }
    }
    GetError(): string {
        const error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellGetCellValueData {
    address: string,
    variableType: string,
    variableName: string
}

class ExcelCellGetCellValue extends ExcelCell {
    data: IExcelCellGetCellValueData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: '',
            variableType: 'User',
            variableName: ''
        }
    }
    GetError(): string {
        const error1 = this.data.address ? ''
            : `The 'Address' field must be filled.`
        const error2 = this.data.variableName ? ''
            : `The 'VariableName' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellClearCellData {
    address: string
}

class ExcelCellClearCell extends ExcelCell {
    data: IExcelCellClearCellData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: ''
        }
    }
    GetError(): string {
        const error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellDeleteCellData {
    address: string
}

class ExcelCellDeleteCell extends ExcelCell {
    data: IExcelCellDeleteCellData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: ''
        }
    }
    GetError(): string {
        const error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellInsertCellData {
    address: string
}

class ExcelCellInsertCell extends ExcelCell {
    data: IExcelCellInsertCellData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: ''
        }
    }
    GetError(): string {
        const error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellCopyCellData {
    sourceAddress: string,
    destAddress: string
}

class ExcelCellCopyCell extends ExcelCell {
    data: IExcelCellCopyCellData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceAddress: '',
            destAddress: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceAddress ? ''
            : `The 'SourceAddress' field must be filled.`
        const error2 = this.data.destAddress ? ''
            : `The 'DestinationAddress' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellCutCellData {
    sourceAddress: string,
    destAddress: string
}

class ExcelCellCutCell extends ExcelCell {
    data: IExcelCellCutCellData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceAddress: '',
            destAddress: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceAddress ? ''
            : `The 'SourceAddress' field must be filled.`
        const error2 = this.data.destAddress ? ''
            : `The 'DestinationAddress' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellMergeCellsData {
    sourceAddress: string,
    destAddress: string
}

class ExcelCellMergeCells extends ExcelCell {
    data: IExcelCellMergeCellsData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            sourceAddress: '',
            destAddress: ''
        }
    }
    GetError(): string {
        const error1 = this.data.sourceAddress ? ''
            : `The 'SourceAddress' field must be filled.`
        const error2 = this.data.destAddress ? ''
            : `The 'DestinationAddress' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellUnmergeCellsData {
    source: string
}

class ExcelCellUnmergeCells extends ExcelCell {
    data: IExcelCellUnmergeCellsData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            source: ''
        }
    }
    GetError(): string {
        const error = this.data.source ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


interface IExcelCellPasteToCellData {
    address: string
}

class ExcelCellPasteToCell extends ExcelCell {
    data: IExcelCellPasteToCellData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            address: ''
        }
    }
    GetError(): string {
        const error = this.data.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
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