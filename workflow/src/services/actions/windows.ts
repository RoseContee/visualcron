import Action from './_action'
import {
    OtherSequence,
    ActionService
} from '..'
import {
    IWindowsAttachWindowProps, IWindowsGetActiveWindowProps,
    IWindowsCloseWindowProps, IWindowsHideWindowProps,
    IWindowsShowWindowProps, IWindowsMaximizeWindowProps,
    IWindowsMinimizeWindowProps, IWindowsRestoreWindowProps,
    IWindowsResizeWindowProps, IWindowsMoveWindowProps,
    IActionType
} from '../../types'


class Windows extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class WindowsAttachWindow extends Windows {
    props: IWindowsAttachWindowProps
    constructor(guid: string) {
        super(guid)

        const activity = ActionService.newAction(OtherSequence.name as IActionType)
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

class WindowsGetActiveWindow extends Windows {
    props: IWindowsGetActiveWindowProps
    constructor(guid: string) {
        super(guid)

        const activity = ActionService.newAction(OtherSequence.name as IActionType)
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

class WindowsCloseWindow extends Windows {
    props: IWindowsCloseWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WindowsHideWindow extends Windows {
    props: IWindowsHideWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WindowsShowWindow extends Windows {
    props: IWindowsShowWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WindowsMaximizeWindow extends Windows {
    props: IWindowsMaximizeWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WindowsMinimizeWindow extends Windows {
    props: IWindowsMinimizeWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WindowsRestoreWindow extends Windows {
    props: IWindowsRestoreWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WindowsResizeWindow extends Windows {
    props: IWindowsResizeWindowProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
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