import { AppService, ActionService } from '.';
import { ITheme, IPropertiesType, IFlowType, IProperties } from '../types';

window['setTheme'] = (theme: ITheme) => {
  AppService.setTheme(theme);
};

window['loadProperties'] = ({ activities }: IProperties) => {
  const properties = {} as IPropertiesType;
  activities.forEach((activity) => {
    properties[activity.type] = activity.properties;
  });
  AppService.loadProperites(properties);
};

window['exportFlow'] = (): IFlowType => {
  return window.rootAction.ToJSON();
  //return JSON.stringify(window.rootAction.ToJSON())
};

window['importFlow'] = (flow: IFlowType) => {
  window.rootAction = ActionService.newActionFromJSON(flow);
  AppService.resetRootAction();
};

window['playbackActions'] = (flow: IFlowType) => {
  window.rootAction = ActionService.newActionFromJSON(flow);
  AppService.playback();
};

window['stopPlaybackActions'] = () => {
  AppService.stopPlayback();
};

window['highlightAction'] = (guid: string) => {
  ActionService.selectAction(guid);
};
