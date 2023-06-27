import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface IWindowsAttachWindowProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IPropertyValue;
}

interface IWindowsGetActiveWindowProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IPropertyValue;
}

interface IWindowsCloseWindowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWindowsHideWindowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWindowsShowWindowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWindowsMaximizeWindowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWindowsMinimizeWindowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWindowsRestoreWindowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWindowsResizeWindowProps {
  displayName?: string;
  width?: string;
  height?: string;
  [key: string]: IPropertyValue;
}

interface IWindowsMoveWindowProps {
  displayName?: string;
  x?: string;
  y?: string;
  [key: string]: IPropertyValue;
}

export {
  type IWindowsAttachWindowProps,
  type IWindowsGetActiveWindowProps,
  type IWindowsCloseWindowProps,
  type IWindowsHideWindowProps,
  type IWindowsShowWindowProps,
  type IWindowsMaximizeWindowProps,
  type IWindowsMinimizeWindowProps,
  type IWindowsRestoreWindowProps,
  type IWindowsResizeWindowProps,
  type IWindowsMoveWindowProps,
};
