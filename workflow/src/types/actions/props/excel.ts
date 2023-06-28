import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface IExcelNewExcelProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IPropertyValue;
}

interface IExcelAttachToExcelProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IPropertyValue;
}

interface IExcelQuitExcelProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IExcelSetExcelVisibilityProps {
  displayName?: string;
  isVisible?: boolean;
  [key: string]: IPropertyValue;
}

interface IExcelSetExcelInteractivityProps {
  displayName?: string;
  isInteractive?: boolean;
  [key: string]: IPropertyValue;
}

interface IExcelSetDisplayAlertsProps {
  displayName?: string;
  displayAlerts?: boolean;
  [key: string]: IPropertyValue;
}

interface IExcelSetFullScreenModeProps {
  displayName?: string;
  fullScreen?: boolean;
  [key: string]: IPropertyValue;
}

export {
  type IExcelNewExcelProps,
  type IExcelAttachToExcelProps,
  type IExcelQuitExcelProps,
  type IExcelSetExcelVisibilityProps,
  type IExcelSetExcelInteractivityProps,
  type IExcelSetDisplayAlertsProps,
  type IExcelSetFullScreenModeProps,
};
