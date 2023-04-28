import store from '../store'
import {
    IActionType, IActionProperty, IActionProperties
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
        properties: Array<IActionProperty>
    }>
}
window['loadProperties'] = ({ activities }: IProperties) => {
    const properties = {} as IActionProperties
    activities.forEach(activity => {
        properties[activity.type] = activity.properties
    })
    store.dispatch({
        type: 'actions/LoadProperties',
        payload: properties
    })
}