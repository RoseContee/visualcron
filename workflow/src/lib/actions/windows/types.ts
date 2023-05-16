import { Base } from '../base'
import { OtherSequence, IActionType, newAction } from '../index'

class Windows extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IWindowsAttachWindowProps {
    displayName?: string
    activity: Base | null
    [key: string]: any
}

class WindowsAttachWindow extends Windows {
    props: IWindowsAttachWindowProps
    constructor(activityId: string) {
        super(activityId)

        const activity = newAction(OtherSequence.name as IActionType)
        activity.props.displayName = 'Do'
        activity.parent = this
        this.props = {
            activity: activity
        }
    }
    SetProps(props: IWindowsAttachWindowProps) {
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


interface IWindowsGetActiveWindowProps {
    displayName?: string
    activity: Base | null
    [key: string]: any
}

class WindowsGetActiveWindow extends Windows {
    props: IWindowsGetActiveWindowProps
    constructor(activityId: string) {
        super(activityId)

        const activity = newAction(OtherSequence.name as IActionType)
        activity.props.displayName = 'Do'
        activity.parent = this
        this.props = {
            activity: activity
        }
    }
    SetProps(props: IWindowsGetActiveWindowProps) {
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


interface IWindowsCloseWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsCloseWindow extends Windows {
    props: IWindowsCloseWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWindowsHideWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsHideWindow extends Windows {
    props: IWindowsHideWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWindowsShowWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsShowWindow extends Windows {
    props: IWindowsShowWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWindowsMaximizeWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsMaximizeWindow extends Windows {
    props: IWindowsMaximizeWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWindowsMinimizeWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsMinimizeWindow extends Windows {
    props: IWindowsMinimizeWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWindowsRestoreWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsRestoreWindow extends Windows {
    props: IWindowsRestoreWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWindowsResizeWindowProps {
    displayName?: string
    width?: number
    height?: number
    [key: string]: any
}

class WindowsResizeWindow extends Windows {
    props: IWindowsResizeWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWindowsMoveWindowProps {
    displayName?: string
    x?: number
    y?: number
    [key: string]: any
}

class WindowsMoveWindow extends Windows {
    props: IWindowsMoveWindowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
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
    type IWindowsAttachWindowProps, type IWindowsGetActiveWindowProps,
    type IWindowsCloseWindowProps, type IWindowsHideWindowProps,
    type IWindowsShowWindowProps, type IWindowsMaximizeWindowProps,
    type IWindowsMinimizeWindowProps, type IWindowsRestoreWindowProps,
    type IWindowsResizeWindowProps, type IWindowsMoveWindowProps
}