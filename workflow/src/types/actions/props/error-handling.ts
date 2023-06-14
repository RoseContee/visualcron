import { Action } from '../../../services'


interface IErrorHandlingTryCatchItem {
    exception: string
    name: string
    activity: Action | null
}
interface IErrorHandlingTryCatchProps {
    displayName?: string
    try: Action | null
    catches: Array<IErrorHandlingTryCatchItem>
    finally: Action | null
    [key: string]: any
}

interface IErrorHandlingRethrowProps {
    displayName?: string
    [key: string]: any
}

interface IErrorHandlingThrowProps {
    displayName?: string
    [key: string]: any
}


export {
    type IErrorHandlingTryCatchProps, type IErrorHandlingRethrowProps,
    type IErrorHandlingThrowProps
}
export {
    type IErrorHandlingTryCatchItem
}