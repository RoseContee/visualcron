import {
    AppService, ActionService
} from '.'
import {
    IActionType, ITheme,
    IPropertyType, IPropertiesType,
    IFlowType
} from '../types'


window['setTheme'] = (theme: ITheme) => {
    AppService.setTheme(theme)
}

interface IProperties {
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
    AppService.loadProperites(properties)
}

window['exportFlow'] = (): IFlowType => {
    return window.rootAction.ToJSON()
    //return JSON.stringify(window.rootAction.ToJSON())
}

window['importFlow'] = (flow: IFlowType) => {
    window.rootAction = ActionService.newActionFromJSON(flow)
    AppService.resetRootAction()
}

window['playbackActions'] = (flow: IFlowType) => {
    window.rootAction = ActionService.newActionFromJSON(flow)
    AppService.playback()
}

window['stopPlaybackActions'] = () => {
    AppService.stopPlayback()
}

window['highlightAction'] = (guid: string) => {
    ActionService.selectAction(guid)
}