import { Base, OtherSequence, newControl } from '../index'
import Data from './data'

class Excel extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class NewExcel extends Excel {
    constructor(index: number) {
        super(index)
        const activity = newControl(OtherSequence.name)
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
class AttachToExcel extends Excel {
    constructor(index: number) {
        super(index)
        const activity = newControl(OtherSequence.name)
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
class QuitExcel extends Excel {
    GetError(): string {
        return this.GetExcelActionsError()
    }
}
class SetExcelVisibility extends Excel {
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
class SetExcelInteractivity extends Excel {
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
class SetDisplayAlerts extends Excel {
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
class SetFullScreenMode extends Excel {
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
    NewExcel, AttachToExcel, QuitExcel, SetExcelVisibility, SetExcelInteractivity,
    SetDisplayAlerts, SetFullScreenMode
}