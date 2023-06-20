import Action from './_action'
import {
    IExcelRowSelectRowProps, IExcelRowSetRowValueProps,
    IExcelRowClearRowProps, IExcelRowDeleteRowProps,
    IExcelRowInsertRowProps, IExcelRowCopyRowProps,
    IExcelRowCutRowProps, IExcelRowMergeRowsProps,
    IExcelRowUnmergeRowsProps
} from '../../types'


class ExcelRow extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
    GetError(): string {
        const error = this.props.row ? ''
            : `The 'Row' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
    GetSourceDestinationError(): string {
        const error1 = this.props.sourceRow ? ''
            : `The 'SourceRow' field must be filled.`
        const error2 = this.props.destRow ? ''
            : `The 'DestinationRow' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


class ExcelRowSelectRow extends ExcelRow {
    props: IExcelRowSelectRowProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelRowSetRowValue extends ExcelRow {
    props: IExcelRowSetRowValueProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelRowClearRow extends ExcelRow {
    props: IExcelRowClearRowProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelRowDeleteRow extends ExcelRow {
    props: IExcelRowDeleteRowProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelRowInsertRow extends ExcelRow {
    props: IExcelRowInsertRowProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelRowCopyRow extends ExcelRow {
    props: IExcelRowCopyRowProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {
            sourceRow: '',
            destRow: ''
        }
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelRowCutRow extends ExcelRow {
    props: IExcelRowCutRowProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelRowMergeRows extends ExcelRow {
    props: IExcelRowMergeRowsProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelRowUnmergeRows extends ExcelRow {
    props: IExcelRowUnmergeRowsProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

export {
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow,
    ExcelRowDeleteRow, ExcelRowInsertRow, ExcelRowCopyRow,
    ExcelRowCutRow, ExcelRowMergeRows, ExcelRowUnmergeRows
}