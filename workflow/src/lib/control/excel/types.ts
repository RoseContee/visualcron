import { Base } from '../base'
import { OtherSequence, IControlType, newControl } from '../index'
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
        const activity = newControl(OtherSequence.name as IControlType)
        activity.title = 'Do'
        activity.parent = this as Base
        this.data = {
            activity: activity
        }
    }
    AddActivity(which: null, where: null, control: Base) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.activity = activity
    }
    RemoveChild(index: number): void {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError(): void {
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
        const activity = newControl(OtherSequence.name as IControlType)
        activity.title = 'Do'
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(which: null, where: null, control: Base) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.activity = activity
    }
    RemoveChild(index: number): void {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError(): void {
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
        this.data = null
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetExcelVisibilityData {
    visible: boolean
}
type IExcelSetExcelVisibilityValueField = 'visible'

class ExcelSetExcelVisibility extends Excel {
    data: IExcelSetExcelVisibilityData
    constructor(index: number) {
        super(index)
        this.data = {
            visible: false
        }
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetExcelInteractivityData {
    interactive: boolean
}
type IExcelSetExcelInteractivityValueField = 'interactive'

class ExcelSetExcelInteractivity extends Excel {
    data: IExcelSetExcelInteractivityData
    constructor(index: number) {
        super(index)
        this.data = {
            interactive: false
        }
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetDisplayAlertsData {
    displayAlerts: boolean
}
type IExcelSetDisplayAlertsValueField = 'displayAlerts'

class ExcelSetDisplayAlerts extends Excel {
    data: IExcelSetDisplayAlertsData
    constructor(index: number) {
        super(index)
        this.data = {
            displayAlerts: false
        }
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}


interface IExcelSetFullScreenModeData {
    fullscreen: boolean
}
type IExcelSetFullScreenModeValueField = 'fullscreen'

class ExcelSetFullScreenMode extends Excel {
    data: IExcelSetFullScreenModeData
    constructor(index: number) {
        super(index)
        this.data = {
            fullscreen: false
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
export {
    type IExcelSetExcelVisibilityValueField, type IExcelSetExcelInteractivityValueField,
    type IExcelSetDisplayAlertsValueField, type IExcelSetFullScreenModeValueField
}