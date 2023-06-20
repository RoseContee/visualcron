import Action from './_action'
import {
    IExcelColumnSelectColumnProps, IExcelColumnSetColumnValueProps,
    IExcelColumnClearColumnProps, IExcelColumnDeleteColumnProps,
    IExcelColumnInsertColumnProps, IExcelColumnCopyColumnProps,
    IExcelColumnCutColumnProps, IExcelColumnMergeColumnsProps,
    IExcelColumnUnmergeColumnsProps
} from '../../types'


class ExcelColumn extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
    GetError(): string {
        const error = this.props.column ? ''
            : `The 'Column' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
    GetSourceDestinationError(): string {
        const error1 = this.props.sourceColumn ? ''
            : `The 'SourceColumn' field must be filled.`
        const error2 = this.props.destColumn ? ''
            : `The 'DestinationColumn' field must be filled.`
        return `${error1 ? `${error1}\n` : ''}${error2 ? `${error2}\n` : ''}${this.GetExcelActionsError()}`
    }
}


class ExcelColumnSelectColumn extends ExcelColumn {
    props: IExcelColumnSelectColumnProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelColumnSetColumnValue extends ExcelColumn {
    props: IExcelColumnSetColumnValueProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelColumnClearColumn extends ExcelColumn {
    props: IExcelColumnClearColumnProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelColumnDeleteColumn extends ExcelColumn {
    props: IExcelColumnDeleteColumnProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelColumnInsertColumn extends ExcelColumn {
    props: IExcelColumnInsertColumnProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

class ExcelColumnCopyColumn extends ExcelColumn {
    props: IExcelColumnCopyColumnProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelColumnCutColumn extends ExcelColumn {
    props: IExcelColumnCutColumnProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelColumnMergeColumns extends ExcelColumn {
    props: IExcelColumnMergeColumnsProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}

class ExcelColumnUnmergeColumns extends ExcelColumn {
    props: IExcelColumnUnmergeColumnsProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
}

export {
    ExcelColumnSelectColumn, ExcelColumnSetColumnValue,
    ExcelColumnClearColumn, ExcelColumnDeleteColumn,
    ExcelColumnInsertColumn, ExcelColumnCopyColumn,
    ExcelColumnCutColumn, ExcelColumnMergeColumns,
    ExcelColumnUnmergeColumns
}