import { IActionType } from './types'

interface IActionProperty {
    name: string,
    groupName: string,
    title: string,
    type: string,
    values?: Array<{value: string, text: string} | string>
    default?: string | number | boolean
}

type IActionProperties = {
    [type in IActionType]: Array<IActionProperty>
}

export {
    type IActionProperty, type IActionProperties
}