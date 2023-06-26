import { Action } from '../../../services';
import { IValueType } from '../..';

interface IExcelNewExcelProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IValueType;
}

interface IExcelAttachToExcelProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IValueType;
}

interface IExcelQuitExcelProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IExcelSetExcelVisibilityProps {
  displayName?: string;
  isVisible?: boolean;
  [key: string]: IValueType;
}

interface IExcelSetExcelInteractivityProps {
  displayName?: string;
  isInteractive?: boolean;
  [key: string]: IValueType;
}

interface IExcelSetDisplayAlertsProps {
  displayName?: string;
  displayAlerts?: boolean;
  [key: string]: IValueType;
}

interface IExcelSetFullScreenModeProps {
  displayName?: string;
  fullScreen?: boolean;
  [key: string]: IValueType;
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
