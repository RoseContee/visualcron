import { Base } from '../base'
import { OtherSequence, IActionType } from '../index'
import { newAction } from '../../utils'

class Excel extends Base {
    constructor(guid: string) {
        super(guid)
        this.width = 320
    }
}


interface IExcelNewExcelProps {
    displayName?: string
    activity: Base | null
    [key: string]: any
}

class ExcelNewExcel extends Excel {
    props: IExcelNewExcelProps
    constructor(guid: string) {
        super(guid)

        const activity = newAction(OtherSequence.name as IActionType)
        activity.props.displayName = 'Do'
        activity.parent = this
        this.props = {
            activity: activity
        }
    }
    SetProps(props: IExcelNewExcelProps) {
        for (const key in props) {
            if (['activity'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(action: Base) {
        this.props.activity = super.GetNewActivity(action)
    }
    RemoveChild(guid: string) {
        if (this.props.activity?.guid === guid) this.props.activity = null
    }
    Search(guid: string): Base | undefined {
        return super.Search(guid) ?? this.props.activity?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}


interface IExcelAttachToExcelProps {
    displayName?: string
    activity: Base | null
    [key: string]: any
}

class ExcelAttachToExcel extends Excel {
    props: IExcelAttachToExcelProps
    constructor(guid: string) {
        super(guid)

        const activity = newAction(OtherSequence.name as IActionType)
        activity.props.displayName = 'Do'
        activity.parent = this
        this.props = {
            activity: activity
        }
    }
    SetProps(props: IExcelAttachToExcelProps) {
        for (const key in props) {
            if (['activity'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(action: Base) {
        this.props.activity = super.GetNewActivity(action)
    }
    RemoveChild(guid: string) {
        if (this.props.activity?.guid === guid) this.props.activity = null
    }
    Search(guid: string): Base | undefined {
        return super.Search(guid) ?? this.props.activity?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}


interface IExcelQuitExcelProps {
    displayName?: string
    [key: string]: any
}

class ExcelQuitExcel extends Excel {
    props: IExcelQuitExcelProps
    constructor(guid: string) {
        super(guid)
        delete this.width
        this.emptyBody = true
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetExcelVisibilityProps {
    displayName?: string
    isVisible?: boolean
    [key: string]: any
}

class ExcelSetExcelVisibility extends Excel {
    props: IExcelSetExcelVisibilityProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetExcelInteractivityProps {
    displayName?: string
    isInteractive?: boolean
    [key: string]: any
}

class ExcelSetExcelInteractivity extends Excel {
    props: IExcelSetExcelInteractivityProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetDisplayAlertsProps {
    displayName?: string
    displayAlerts?: boolean
    [key: string]: any
}

class ExcelSetDisplayAlerts extends Excel {
    props: IExcelSetDisplayAlertsProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetFullScreenModeProps {
    displayName?: string
    fullScreen?: boolean
    [key: string]: any
}

class ExcelSetFullScreenMode extends Excel {
    props: IExcelSetFullScreenModeProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


export {
    ExcelNewExcel, ExcelAttachToExcel, ExcelQuitExcel,
    ExcelSetExcelVisibility, ExcelSetExcelInteractivity,
    ExcelSetDisplayAlerts, ExcelSetFullScreenMode
}
export {
    type IExcelNewExcelProps, type IExcelAttachToExcelProps,
    type IExcelQuitExcelProps, type IExcelSetExcelVisibilityProps,
    type IExcelSetExcelInteractivityProps, type IExcelSetDisplayAlertsProps,
    type IExcelSetFullScreenModeProps
}