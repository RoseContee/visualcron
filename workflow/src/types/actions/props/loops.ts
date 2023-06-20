import { Action } from '../../../services'


interface ILoopsWhileProps {
    displayName?: string
    leftOperand?: string
    operatorType?: string
    rightOperand?: string
    valueType?: string
    body: Action | null
    [key: string]: any
}

interface ILoopsDoWhileProps {
    displayName?: string
    body: Action | null
    leftOperand?: string
    operatorType?: string
    rightOperand?: string
    valueType?: string
    [key: string]: any
}

interface ILoopsForProps {
    displayName?: string
    from?: string
    to?: string
    step?: string
    body: Action | null
    [key: string]: any
}

interface ILoopsForEachProps {
    displayName?: string
    values?: string
    column?: string
    fieldSeparator?: string
    textQualifier?: string
    lineBreak?: string
    startRow?: string
    body: Action | null
    [key: string]: any
}

interface ILoopsFlowProps {
    displayName?: string
    activities: Array<Action>
    [key: string]: any
}

interface ILoopsLabelProps {
    displayName?: string
    [key: string]: any
}

interface ILoopsGoToProps {
    displayName?: string
    labelName?: string
    [key: string]: any
}

interface ILoopsEndLoopProps {
    displayName?: string
    [key: string]: any
}

interface ILoopsContinueLoopProps {
    displayName?: string
    [key: string]: any
}


export {
    type ILoopsWhileProps, type ILoopsDoWhileProps, type ILoopsForProps,
    type ILoopsForEachProps, type ILoopsFlowProps, type ILoopsLabelProps,
    type ILoopsGoToProps, type ILoopsEndLoopProps, type ILoopsContinueLoopProps
}