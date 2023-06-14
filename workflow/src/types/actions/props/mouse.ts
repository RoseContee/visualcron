interface IMouseClickProps {
    displayName?: string
    [key: string]: any
}

interface IMouseDoubleClickProps {
    displayName?: string
    [key: string]: any
}

interface IMouseMouseMoveProps {
    displayName?: string
    [key: string]: any
}

interface IMouseMouseKeyProps {
    displayName?: string
    mouseButton?: string
    status?: string
    [key: string]: any
}


export {
    type IMouseClickProps, type IMouseDoubleClickProps, type IMouseMouseMoveProps,
    type IMouseMouseKeyProps
}