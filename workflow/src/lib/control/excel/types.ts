import { Base } from '../base'
import { OtherSequence, ControlType, newControl } from '../index'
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
class ExcelNewExcel extends Excel {
    constructor(index: number) {
        super(index)
        const activity = newControl(OtherSequence.name as ControlType)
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
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.activity?.CheckError()
    }
}
class ExcelAttachToExcel extends Excel {
    constructor(index: number) {
        super(index)
        const activity = newControl(OtherSequence.name as ControlType)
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
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.activity?.CheckError()
    }
}
class ExcelQuitExcel extends Excel {
    constructor(index: number) {
        super(index)
        this.width = undefined
    }
    GetError(): string {
        return this.GetExcelActionsError()
    }
}
class ExcelSetExcelVisibility extends Excel {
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
class ExcelSetExcelInteractivity extends Excel {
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
class ExcelSetDisplayAlerts extends Excel {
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
class ExcelSetFullScreenMode extends Excel {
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