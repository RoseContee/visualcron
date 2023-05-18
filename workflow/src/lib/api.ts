import store, {
    resetActionsFlow, selectAction, setPlayback, showActions
} from '../store'
import {
    IActionType, IPropertyType, IPropertyTypes, IFlowType
} from './actions'
import { ITheme, newAction } from './utils'

window['setTheme'] = (theme: ITheme) => {
    store.dispatch({
        type: 'settings/SetTheme',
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

window['importFlow'] = ({ type, activityId, properties}: IFlowType) => {
    const root = newAction(type)
    root.guid = activityId
    root.SetProps(properties)
    window.root = root
    resetActionsFlow(true)
}

window['playbackActions'] = ({ type, activityId, properties}: IFlowType) => {
    const root = newAction(type)
    root.guid = activityId
    root.SetProps(properties)
    window.root = root
    resetActionsFlow(true)
    setPlayback(true)
    showActions(false)
}

window['stopPlaybackActions'] = () => {
    setPlayback(false)
    showActions(true)
}

window['highlightAction'] = (guid: string) => {
    selectAction(guid)
}