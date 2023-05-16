import { Base } from '../base'

class ExcelColumn extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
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


interface IExcelColumnSelectColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

class ExcelColumnSelectColumn extends ExcelColumn {
    props: IExcelColumnSelectColumnProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelColumnSetColumnValueProps {
    displayName?: string
    column?: string
    value?: string
    [key: string]: any
}

class ExcelColumnSetColumnValue extends ExcelColumn {
    props: IExcelColumnSetColumnValueProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelColumnClearColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

class ExcelColumnClearColumn extends ExcelColumn {
    props: IExcelColumnClearColumnProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelColumnDeleteColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

class ExcelColumnDeleteColumn extends ExcelColumn {
    props: IExcelColumnDeleteColumnProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelColumnInsertColumnProps {
    displayName?: string
    column?: string
    [key: string]: any
}

class ExcelColumnInsertColumn extends ExcelColumn {
    props: IExcelColumnInsertColumnProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
}


interface IExcelColumnCopyColumnProps {
    displayName?: string
    sourceColumn?: string
    destColumn?: string
    [key: string]: any
}

class ExcelColumnCopyColumn extends ExcelColumn {
    props: IExcelColumnCopyColumnProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}


interface IExcelColumnCutColumnProps {
    displayName?: string
    sourceColumn?: string
    destColumn?: string
    [key: string]: any
}

class ExcelColumnCutColumn extends ExcelColumn {
    props: IExcelColumnCutColumnProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}


interface IExcelColumnMergeColumnsProps {
    displayName?: string
    sourceColumn?: string
    destColumn?: string
    [key: string]: any
}

class ExcelColumnMergeColumns extends ExcelColumn {
    props: IExcelColumnMergeColumnsProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetSourceDestinationError()
    }
}


interface IExcelColumnUnmergeColumnsProps {
    displayName?: string
    column?: string
    [key: string]: any
}

class ExcelColumnUnmergeColumns extends ExcelColumn {
    props: IExcelColumnUnmergeColumnsProps
    constructor(activityId: string) {
        super(activityId)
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
export {
    type IExcelColumnSelectColumnProps, type IExcelColumnSetColumnValueProps,
    type IExcelColumnClearColumnProps, type IExcelColumnDeleteColumnProps,
    type IExcelColumnInsertColumnProps, type IExcelColumnCopyColumnProps,
    type IExcelColumnCutColumnProps, type IExcelColumnMergeColumnsProps,
    type IExcelColumnUnmergeColumnsProps
}