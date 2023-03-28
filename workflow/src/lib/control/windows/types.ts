import { Base } from '../base'
import { OtherSequence, ControlType, newControl } from '../index'
import Data from './data'

class Windows extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class WindowsAttachWindow extends Windows {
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
class WindowsGetActiveWindow extends Windows {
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
class WindowsCloseWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WindowsHideWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WindowsShowWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WindowsMaximizeWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WindowsMinimizeWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WindowsRestoreWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WindowsResizeWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {
            width: 0,
            height: 0
        }
    }
}
class WindowsMoveWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {
            x: 0,
            y: 0
        }
    }
}

export {
    WindowsAttachWindow, WindowsGetActiveWindow,
    WindowsCloseWindow, WindowsHideWindow,
    WindowsShowWindow, WindowsMaximizeWindow,
    WindowsMinimizeWindow, WindowsRestoreWindow,
    WindowsResizeWindow, WindowsMoveWindow
}