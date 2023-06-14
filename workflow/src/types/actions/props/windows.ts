import { Action } from '../../../services'


interface IWindowsAttachWindowProps {
    displayName?: string
    activity: Action | null
    [key: string]: any
}

interface IWindowsGetActiveWindowProps {
    displayName?: string
    activity: Action | null
    [key: string]: any
}

interface IWindowsCloseWindowProps {
    displayName?: string
    [key: string]: any
}

interface IWindowsHideWindowProps {
    displayName?: string
    [key: string]: any
}

interface IWindowsShowWindowProps {
    displayName?: string
    [key: string]: any
}

interface IWindowsMaximizeWindowProps {
    displayName?: string
    [key: string]: any
}

interface IWindowsMinimizeWindowProps {
    displayName?: string
    [key: string]: any
}

interface IWindowsRestoreWindowProps {
    displayName?: string
    [key: string]: any
}

interface IWindowsResizeWindowProps {
    displayName?: string
    width?: string
    height?: string
    [key: string]: any
}

interface IWindowsMoveWindowProps {
    displayName?: string
    x?: string
    y?: string
    [key: string]: any
}


export {
    type IWindowsAttachWindowProps, type IWindowsGetActiveWindowProps,
    type IWindowsCloseWindowProps, type IWindowsHideWindowProps,
    type IWindowsShowWindowProps, type IWindowsMaximizeWindowProps,
    type IWindowsMinimizeWindowProps, type IWindowsRestoreWindowProps,
    type IWindowsResizeWindowProps, type IWindowsMoveWindowProps
}