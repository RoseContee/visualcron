import { Action } from '../../../services'


interface IExcelNewExcelProps {
    displayName?: string
    activity: Action | null
    [key: string]: any
}

interface IExcelAttachToExcelProps {
    displayName?: string
    activity: Action | null
    [key: string]: any
}

interface IExcelQuitExcelProps {
    displayName?: string
    [key: string]: any
}

interface IExcelSetExcelVisibilityProps {
    displayName?: string
    isVisible?: boolean
    [key: string]: any
}

interface IExcelSetExcelInteractivityProps {
    displayName?: string
    isInteractive?: boolean
    [key: string]: any
}

interface IExcelSetDisplayAlertsProps {
    displayName?: string
    displayAlerts?: boolean
    [key: string]: any
}

interface IExcelSetFullScreenModeProps {
    displayName?: string
    fullScreen?: boolean
    [key: string]: any
}


export {
    type IExcelNewExcelProps, type IExcelAttachToExcelProps,
    type IExcelQuitExcelProps, type IExcelSetExcelVisibilityProps,
    type IExcelSetExcelInteractivityProps, type IExcelSetDisplayAlertsProps,
    type IExcelSetFullScreenModeProps
}