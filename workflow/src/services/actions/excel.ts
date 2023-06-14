import Action from './_action'
import {
    OtherSequence,
    ActionService
} from '..'
import {
    IExcelNewExcelProps, IExcelAttachToExcelProps,
    IExcelQuitExcelProps, IExcelSetExcelVisibilityProps,
    IExcelSetExcelInteractivityProps, IExcelSetDisplayAlertsProps,
    IExcelSetFullScreenModeProps,
    IActionType
} from '../../types'


class Excel extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class ExcelNewExcel extends Excel {
    props: IExcelNewExcelProps
    constructor(guid: string) {
        super(guid)

        const activity = ActionService.newAction(OtherSequence.name as IActionType)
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
    AddActivity(action: Action) {
        this.props.activity = super.GetNewActivity(action)
    }
    RemoveChild(guid: string) {
        if (this.props.activity?.guid === guid) this.props.activity = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.activity?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}

class ExcelAttachToExcel extends Excel {
    props: IExcelAttachToExcelProps
    constructor(guid: string) {
        super(guid)

        const activity = ActionService.newAction(OtherSequence.name as IActionType)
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
    AddActivity(action: Action) {
        this.props.activity = super.GetNewActivity(action)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.activity?.guid === guid) this.props.activity = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.activity?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}

class ExcelQuitExcel extends Excel {
    props: IExcelQuitExcelProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.emptyBody = true
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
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