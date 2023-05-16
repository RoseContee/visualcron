import { Base } from '../base'
import { OtherSequence, IActionType, newAction } from '../index'

class Excel extends Base {
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)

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
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.activity?.activityId === activityId) this.props.activity = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.activity?.Search(activityId)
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
    constructor(activityId: string) {
        super(activityId)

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
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.activity?.activityId === activityId) this.props.activity = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.activity?.Search(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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