import store from '../store'
import {
    IActionType, IActionPropertyGroups, IActionPropertyBox
} from './actions'
import { ITheme } from './utils'

window['setTheme'] = (theme: ITheme) => {
    store.dispatch({
        type: 'settings/setTheme',
        payload: theme
    })
}

interface IProperty {
    type: IActionType,
    propertyGroups: IActionPropertyGroups
}
interface IPropertyBox {
    activities: Array<IProperty>
}

window['loadPropertyBox'] = (properties: IPropertyBox) => {
    const activities = properties.activities, propertyBox = {} as IActionPropertyBox
    activities.forEach(activity => {
        propertyBox[activity.type] = activity.propertyGroups
    })
    store.dispatch({
        type: 'actions/LoadPropertyBox',
        payload: propertyBox
    })
}