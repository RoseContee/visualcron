interface IKeyboardKeyEventProps {
    displayName?: string
    key?: string
    status?: string
    [key: string]: any
}

interface IKeyboardPressKeyProps {
    displayName?: string
    keys?: string
    isCombination?: boolean
    [key: string]: any
}


export {
    type IKeyboardKeyEventProps, type IKeyboardPressKeyProps
}