import { Action } from '../../../services'


interface IOtherAssignProps {
    displayName?: string
    assignTo?: string,
    assignValue?: string
    [key: string]: any
}

interface IOtherSequenceProps {
    displayName?: string
    activities: Array<Action>
    [key: string]: any
}

interface IOtherWaitProps {
    displayName?: string
    hours?: string
    minutes?: string
    seconds?: string
    milliseconds?: string
    [key: string]: any
}


export {
    type IOtherAssignProps, type IOtherSequenceProps, type IOtherWaitProps
}