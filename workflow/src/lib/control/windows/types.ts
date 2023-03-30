import { Base } from '../base'
import { OtherSequence, IControlType, newControl } from '../index'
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


interface IWindowsAttachWindowData {
    activity: Base | null
}

class WindowsAttachWindow extends Windows {
    data: IWindowsAttachWindowData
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


interface IWindowsGetActiveWindowData {
    activity: Base | null
}

class WindowsGetActiveWindow extends Windows {
    data: IWindowsGetActiveWindowData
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


interface IWindowsCloseWindowData {}

class WindowsCloseWindow extends Windows {
    data: IWindowsCloseWindowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWindowsHideWindowData {}

class WindowsHideWindow extends Windows {
    data: IWindowsHideWindowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWindowsShowWindowData {}

class WindowsShowWindow extends Windows {
    data: IWindowsShowWindowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWindowsMaximizeWindowData {}

class WindowsMaximizeWindow extends Windows {
    data: IWindowsMaximizeWindowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWindowsMinimizeWindowData {}

class WindowsMinimizeWindow extends Windows {
    data: IWindowsMinimizeWindowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWindowsRestoreWindowData {}

class WindowsRestoreWindow extends Windows {
    data: IWindowsRestoreWindowData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWindowsResizeWindowData {
    width: number,
    height: number
}
type IWindowsResizeWindowValueField = 'width' | 'height'

class WindowsResizeWindow extends Windows {
    data: IWindowsResizeWindowData
    constructor(index: number) {
        super(index)
        this.data = {
            width: 0,
            height: 0
        }
    }
}


interface IWindowsMoveWindowData {
    x: number,
    y: number
}
type IWindowsMoveWindowValueField = 'x' | 'y'

class WindowsMoveWindow extends Windows {
    data: IWindowsMoveWindowData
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
export {
    type IWindowsAttachWindowData, type IWindowsGetActiveWindowData,
    type IWindowsCloseWindowData, type IWindowsHideWindowData,
    type IWindowsShowWindowData, type IWindowsMaximizeWindowData,
    type IWindowsMinimizeWindowData, type IWindowsRestoreWindowData,
    type IWindowsResizeWindowData, type IWindowsMoveWindowData
}
export {
    type IWindowsResizeWindowValueField, type IWindowsMoveWindowValueField
}