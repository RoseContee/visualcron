import store from '../store'
import {
    IActionType, IPropertyType, IPropertyTypes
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