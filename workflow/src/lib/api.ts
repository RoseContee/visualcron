import store, {
    resetActionsFlow, selectAction, setPlayback, showActions
} from '../store'
import {
    IActionType, IPropertyType, IPropertiesType, IFlowType
} from './actions'
import { ITheme, newActionFromJSON } from './utils'

window['setTheme'] = (theme: ITheme) => {
    store.dispatch({
        type: 'settings/SetTheme',
        payload: theme
    })
}

export interface IProperties {
    activities: Array<{
        type: IActionType,
        properties: Array<IPropertyType>
    }>
}
window['loadProperties'] = ({ activities }: IProperties) => {
    const properties = {} as IPropertiesType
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

window['importFlow'] = (flow: IFlowType) => {
    window.root = newActionFromJSON(flow)
    resetActionsFlow(true)
}

window['playbackActions'] = (flow: IFlowType) => {
    window.root = newActionFromJSON(flow)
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