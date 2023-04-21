import { Base } from '../base'
import { OtherSequence, IActionType, newAction } from '../index'
import Data from './data'

class Excel extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IExcelNewExcelData {
    activity: Base | null
}

class ExcelNewExcel extends Excel {
    data: IExcelNewExcelData
    constructor(index: number) {
        super(index)

        const activity = newAction(OtherSequence.name as IActionType)
        activity.title = 'Do'
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(action: Base) {
        this.data.activity = super.GetNewActivity(action)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.activity?.CheckError()
    }
}


interface IExcelAttachToExcelData {
    activity: Base | null
}

class ExcelAttachToExcel extends Excel {
    data: IExcelAttachToExcelData
    constructor(index: number) {
        super(index)

        const activity = newAction(OtherSequence.name as IActionType)
        activity.title = 'Do'
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(action: Base) {
        this.data.activity = super.GetNewActivity(action)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.activity?.CheckError()
    }
}


type IExcelQuitExcelData = null

class ExcelQuitExcel extends Excel {
    data: IExcelQuitExcelData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.needAction = 'Excel'
        this.data = null
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetExcelVisibilityData {
    isVisible: boolean
}

class ExcelSetExcelVisibility extends Excel {
    data: IExcelSetExcelVisibilityData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            isVisible: false
        }
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetExcelInteractivityData {
    isInteractive: boolean
}

class ExcelSetExcelInteractivity extends Excel {
    data: IExcelSetExcelInteractivityData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            isInteractive: false
        }
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetDisplayAlertsData {
    displayAlerts: boolean
}

class ExcelSetDisplayAlerts extends Excel {
    data: IExcelSetDisplayAlertsData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            displayAlerts: false
        }
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetFullScreenModeData {
    fullScreen: boolean
}

class ExcelSetFullScreenMode extends Excel {
    data: IExcelSetFullScreenModeData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            fullScreen: false
        }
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
    type IExcelNewExcelData, type IExcelAttachToExcelData,
    type IExcelQuitExcelData, type IExcelSetExcelVisibilityData,
    type IExcelSetExcelInteractivityData, type IExcelSetDisplayAlertsData,
    type IExcelSetFullScreenModeData
}