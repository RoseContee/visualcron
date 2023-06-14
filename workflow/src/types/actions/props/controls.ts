interface IControlsInvokeProps {
    displayName?: string
    [key: string]: any
}

interface IControlsSetValueProps {
    displayName?: string
    value?: string
    [key: string]: any
}

interface IControlsGetValueProps {
    displayName?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}

interface IControlsSelectionStateProps {
    displayName?: string
    [key: string]: any
}

interface IControlsExpandCollapseProps {
    displayName?: string
    [key: string]: any
}

interface IControlsSetFocusProps {
    displayName?: string
    [key: string]: any
}


export {
    type IControlsInvokeProps, type IControlsSetValueProps,
    type IControlsGetValueProps, type IControlsSelectionStateProps,
    type IControlsExpandCollapseProps, type IControlsSetFocusProps
}