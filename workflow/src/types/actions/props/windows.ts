import { Action } from '../../../services';
import { IValueType } from '../..';

interface IWindowsAttachWindowProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IValueType;
}

interface IWindowsGetActiveWindowProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IValueType;
}

interface IWindowsCloseWindowProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWindowsHideWindowProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWindowsShowWindowProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWindowsMaximizeWindowProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWindowsMinimizeWindowProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWindowsRestoreWindowProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWindowsResizeWindowProps {
  displayName?: string;
  width?: string;
  height?: string;
  [key: string]: IValueType;
}

interface IWindowsMoveWindowProps {
  displayName?: string;
  x?: string;
  y?: string;
  [key: string]: IValueType;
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
