import { IActionType } from './types'

interface IActionProperty {
    name: string,
    title: string,
    type: string,
    values?: Array<{value: string, text: string}>
    default: string
}

type IActionProperties = Array<IActionProperty>

interface IActionPropertyGroup {
    name: string,
    properties: IActionProperties
}

type IActionPropertyGroups = Array<IActionPropertyGroup>

type IActionPropertyBox = {
    [type in IActionType]: IActionPropertyGroups
}

export {
    type IActionProperty, type IActionProperties,
    type IActionPropertyGroup, type IActionPropertyGroups,
    type IActionPropertyBox
}