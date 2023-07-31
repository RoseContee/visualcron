import { Action } from '../../services/actions';
import { IFlowType, IProperties, ITheme } from '..';

declare global {
  interface Window {
    rootAction: Action;
    setTheme: (theme: ITheme) => void;
    loadProperties: (properties: IProperties) => void;
    exportFlow: () => IFlowType;
    importFlow: (flow: IFlowType) => void;
    playbackActions: (flow: IFlowType) => void;
    stopPlaybackActions: () => void;
    highlightAction: (guid: string) => void;
  }
}

export {};
