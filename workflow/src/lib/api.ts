import store, {
    resetActionsFlow, resetIndex
} from '../store'
import {
    newAction,
    IActionType, IPropertyType, IPropertyTypes, IFlowType
} from './actions'
import { ITheme } from './utils'

window['setTheme'] = (theme: ITheme) => {
    store.dispatch({
        type: 'settings/setTheme',
        payload: theme
    })
}

interface IProperties {
    activities: Array<{
        type: IActionType,
        properties: Array<IPropertyType>
    }>
}
window['loadProperties'] = ({ activities }: IProperties) => {
    const properties = {} as IPropertyTypes
    activities.forEach(activity => {
        properties[activity.type] = activity.properties
    })
    store.dispatch({
        type: 'actions/LoadProperties',
        payload: properties
    })
}

window['exportFlow'] = (): IFlowType => {
    return window.root.ToJSON()
    //return JSON.stringify(window.root.ToJSON())
}

window['importFlow'] = ({ type, properties}: IFlowType) => {
    resetIndex()
    const root = newAction(type)
    root.SetProps(properties)
    window.root = root
    resetActionsFlow(true)
}