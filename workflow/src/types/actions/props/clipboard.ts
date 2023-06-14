interface IClipboardSetClipboardProps {
    displayName?: string
    value?: string
    [key: string]: any
}

interface IClipboardGetClipboardProps {
    displayName?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}

interface IClipboardClearClipboardProps {
    displayName?: string
    [key: string]: any
}


export {
    type IClipboardSetClipboardProps, type IClipboardGetClipboardProps,
    type IClipboardClearClipboardProps
}