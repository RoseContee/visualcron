import Action from './_action'
import {
    IExcelCellActivateCellProps, IExcelCellSelectAddressProps,
    IExcelCellSelectAllCellsProps, IExcelCellSetCellValueProps,
    IExcelCellGetCellValueProps, IExcelCellClearCellProps,
    IExcelCellDeleteCellProps, IExcelCellInsertCellProps,
    IExcelCellCopyCellProps, IExcelCellCutCellProps,
    IExcelCellMergeCellsProps, IExcelCellUnmergeCellsProps,
    IExcelCellPasteToCellProps
} from '../../types'


class ExcelCell extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
    GetError(): string {
        const error = this.props.address ? ''
            : `The 'Address' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
    GetSourceDestinationError(): string {
        const error1 = this.props.sourceAddress ? ''
            : `The 'SourceAddress' field must be filled.`
        const error2 = this.props.destAddress ? ''
            : `The 'DestinationAddress' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


class ExcelCellActivateCell extends ExcelCell {
    props: IExcelCellActivateCellProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelCellSelectAddress extends ExcelCell {
    props: IExcelCellSelectAddressProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelCellSelectAllCells extends ExcelCell {
    props: IExcelCellSelectAllCellsProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}

class ExcelCellSetCellValue extends ExcelCell {
    props: IExcelCellSetCellValueProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelCellGetCellValue extends ExcelCell {
    props: IExcelCellGetCellValueProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        const error1 = this.props.address ? ''
            : `The 'Address' field must be filled.`
        const error2 = this.props.variableName ? ''
            : `The 'VariableName' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}

class ExcelCellClearCell extends ExcelCell {
    props: IExcelCellClearCellProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelCellDeleteCell extends ExcelCell {
    props: IExcelCellDeleteCellProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelCellInsertCell extends ExcelCell {
    props: IExcelCellInsertCellProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelCellCopyCell extends ExcelCell {
    props: IExcelCellCopyCellProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelCellCutCell extends ExcelCell {
    props: IExcelCellCutCellProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelCellMergeCells extends ExcelCell {
    props: IExcelCellMergeCellsProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {
            sourceAddress: '',
            destAddress: ''
        }
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelCellUnmergeCells extends ExcelCell {
    props: IExcelCellUnmergeCellsProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelCellPasteToCell extends ExcelCell {
    props: IExcelCellPasteToCellProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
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