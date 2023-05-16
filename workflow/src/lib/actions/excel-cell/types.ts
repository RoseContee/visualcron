import { Base } from '../base'

class ExcelCell extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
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


interface IExcelCellActivateCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

class ExcelCellActivateCell extends ExcelCell {
    props: IExcelCellActivateCellProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelCellSelectAddressProps {
    displayName?: string
    address?: string
    [key: string]: any
}

class ExcelCellSelectAddress extends ExcelCell {
    props: IExcelCellSelectAddressProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelCellSelectAllCellsProps {
    displayName?: string
    [key: string]: any
}

class ExcelCellSelectAllCells extends ExcelCell {
    props: IExcelCellSelectAllCellsProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelCellSetCellValueProps {
    displayName?: string
    address?: string
    value?: string
    [key: string]: any
}

class ExcelCellSetCellValue extends ExcelCell {
    props: IExcelCellSetCellValueProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelCellGetCellValueProps {
    displayName?: string
    address?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}

class ExcelCellGetCellValue extends ExcelCell {
    props: IExcelCellGetCellValueProps
    constructor(activityId: string) {
        super(activityId)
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


interface IExcelCellClearCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

class ExcelCellClearCell extends ExcelCell {
    props: IExcelCellClearCellProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelCellDeleteCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

class ExcelCellDeleteCell extends ExcelCell {
    props: IExcelCellDeleteCellProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelCellInsertCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

class ExcelCellInsertCell extends ExcelCell {
    props: IExcelCellInsertCellProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelCellCopyCellProps {
    displayName?: string
    sourceAddress?: string
    destAddress?: string
    [key: string]: any
}

class ExcelCellCopyCell extends ExcelCell {
    props: IExcelCellCopyCellProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}


interface IExcelCellCutCellProps {
    displayName?: string
    sourceAddress?: string
    destAddress?: string
    [key: string]: any
}

class ExcelCellCutCell extends ExcelCell {
    props: IExcelCellCutCellProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}


interface IExcelCellMergeCellsProps {
    displayName?: string
    sourceAddress: string
    destAddress: string
    [key: string]: any
}

class ExcelCellMergeCells extends ExcelCell {
    props: IExcelCellMergeCellsProps
    constructor(activityId: string) {
        super(activityId)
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


interface IExcelCellUnmergeCellsProps {
    displayName?: string
    address?: string
    [key: string]: any
}

class ExcelCellUnmergeCells extends ExcelCell {
    props: IExcelCellUnmergeCellsProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelCellPasteToCellProps {
    displayName?: string
    address?: string
    [key: string]: any
}

class ExcelCellPasteToCell extends ExcelCell {
    props: IExcelCellPasteToCellProps
    constructor(activityId: string) {
        super(activityId)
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
export {
    type IExcelCellActivateCellProps, type IExcelCellSelectAddressProps,
    type IExcelCellSelectAllCellsProps, type IExcelCellSetCellValueProps,
    type IExcelCellGetCellValueProps, type IExcelCellClearCellProps,
    type IExcelCellDeleteCellProps, type IExcelCellInsertCellProps,
    type IExcelCellCopyCellProps, type IExcelCellCutCellProps,
    type IExcelCellMergeCellsProps, type IExcelCellUnmergeCellsProps,
    type IExcelCellPasteToCellProps
}