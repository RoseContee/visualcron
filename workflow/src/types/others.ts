import { Action } from '../services'
import {
    IActionType, IActionProps,
    IConditionsIfBodyField, IBlockAreaIndex
} from './actions'

type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey'

interface IDialogProps {
    action: Action
}

interface IActionMenuItem {
    type: IActionType
    icon: string
    title: string
    tooltip: string
}
interface IActionMenuGroup {
    title: string
    items: Array<IActionMenuItem>
}

interface IPropertyType {
    name: string
    groupName: string
    title: string
    type: string
    values?: Array<{value: string, text: string} | string>
    default?: string | number | boolean
}
type IPropertiesType = {
    [action in IActionType]: Array<IPropertyType>
}
interface IPropertyGroup {
    [key: string]: Array<IPropertyType>
}

interface ISelectedParent {
    guid: string
    which?: IConditionsIfBodyField | number
    where?: IBlockAreaIndex
}

interface IFlowType {
    type: IActionType
    activityId?: string
    properties: IActionProps
}

export { type ITheme }
export { type IDialogProps }
export { type IActionMenuItem, type IActionMenuGroup }
export { type IPropertyType, type IPropertiesType, type IPropertyGroup }
export { type ISelectedParent }
export { type IFlowType }