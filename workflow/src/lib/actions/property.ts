import { IActionType } from './types'

interface IActionProperty {
    name: string,
    groupName: string,
    title: string,
    type: string,
    values?: Array<{value: string, text: string} | string>
    default: string | number | boolean
}

type IActionProperties = Array<IActionProperty>

interface IActionPropertyGroup {
    [name: string]: IActionProperties
}

type IActionPropertyBox = {
    [type in IActionType]: IActionProperties
}

export {
    type IActionProperty, type IActionProperties,
    type IActionPropertyGroup, type IActionPropertyBox
}