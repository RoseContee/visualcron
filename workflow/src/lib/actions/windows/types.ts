import { Base } from '../base'
import { OtherSequence, IActionType } from '../index'
import { newAction } from '../../utils'

class Windows extends Base {
    constructor(guid: string) {
        super(guid)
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
    constructor(guid: string) {
        super(guid)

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


interface IWindowsGetActiveWindowProps {
    displayName?: string
    activity: Base | null
    [key: string]: any
}

class WindowsGetActiveWindow extends Windows {
    props: IWindowsGetActiveWindowProps
    constructor(guid: string) {
        super(guid)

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


interface IWindowsCloseWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsCloseWindow extends Windows {
    props: IWindowsCloseWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IWindowsHideWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsHideWindow extends Windows {
    props: IWindowsHideWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IWindowsShowWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsShowWindow extends Windows {
    props: IWindowsShowWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IWindowsMaximizeWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsMaximizeWindow extends Windows {
    props: IWindowsMaximizeWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IWindowsMinimizeWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsMinimizeWindow extends Windows {
    props: IWindowsMinimizeWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IWindowsRestoreWindowProps {
    displayName?: string
    [key: string]: any
}

class WindowsRestoreWindow extends Windows {
    props: IWindowsRestoreWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IWindowsResizeWindowProps {
    displayName?: string
    width?: string
    height?: string
    [key: string]: any
}

class WindowsResizeWindow extends Windows {
    props: IWindowsResizeWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IWindowsMoveWindowProps {
    displayName?: string
    x?: string
    y?: string
    [key: string]: any
}

class WindowsMoveWindow extends Windows {
    props: IWindowsMoveWindowProps
    constructor(guid: string) {
        super(guid)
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