import { Base } from '../base'

class ExcelRow extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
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


interface IExcelRowSelectRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

class ExcelRowSelectRow extends ExcelRow {
    props: IExcelRowSelectRowProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelRowSetRowValueProps {
    displayName?: string
    row?: string
    value?: string
    [key: string]: any
}

class ExcelRowSetRowValue extends ExcelRow {
    props: IExcelRowSetRowValueProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelRowClearRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

class ExcelRowClearRow extends ExcelRow {
    props: IExcelRowClearRowProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelRowDeleteRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

class ExcelRowDeleteRow extends ExcelRow {
    props: IExcelRowDeleteRowProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelRowInsertRowProps {
    displayName?: string
    row?: string
    [key: string]: any
}

class ExcelRowInsertRow extends ExcelRow {
    props: IExcelRowInsertRowProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelRowCopyRowProps {
    displayName?: string
    sourceRow: string
    destRow: string
    [key: string]: any
}

class ExcelRowCopyRow extends ExcelRow {
    props: IExcelRowCopyRowProps
    constructor(activityId: string) {
        super(activityId)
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


interface IExcelRowCutRowProps {
    displayName?: string
    sourceRow?: string
    destRow?: string
    [key: string]: any
}

class ExcelRowCutRow extends ExcelRow {
    props: IExcelRowCutRowProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}


interface IExcelRowMergeRowsProps {
    displayName?: string
    sourceRow?: string
    destRow?: string
    [key: string]: any
}

class ExcelRowMergeRows extends ExcelRow {
    props: IExcelRowMergeRowsProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}


interface IExcelRowUnmergeRowsProps {
    displayName?: string
    row?: string
    [key: string]: any
}

class ExcelRowUnmergeRows extends ExcelRow {
    props: IExcelRowUnmergeRowsProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


export {
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow,
    ExcelRowDeleteRow, ExcelRowInsertRow, ExcelRowCopyRow,
    ExcelRowCutRow, ExcelRowMergeRows, ExcelRowUnmergeRows
}
export {
    type IExcelRowSelectRowProps, type IExcelRowSetRowValueProps,
    type IExcelRowClearRowProps, type IExcelRowDeleteRowProps,
    type IExcelRowInsertRowProps, type IExcelRowCopyRowProps,
    type IExcelRowCutRowProps, type IExcelRowMergeRowsProps,
    type IExcelRowUnmergeRowsProps
}