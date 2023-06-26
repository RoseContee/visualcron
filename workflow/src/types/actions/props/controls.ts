import { IValueType } from '../..';

interface IControlsInvokeProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IControlsSetValueProps {
  displayName?: string;
  value?: string;
  [key: string]: IValueType;
}

interface IControlsGetValueProps {
  displayName?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IValueType;
}

interface IControlsSelectionStateProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IControlsExpandCollapseProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IControlsSetFocusProps {
  displayName?: string;
  [key: string]: IValueType;
}

export {
  type IControlsInvokeProps,
  type IControlsSetValueProps,
  type IControlsGetValueProps,
  type IControlsSelectionStateProps,
  type IControlsExpandCollapseProps,
  type IControlsSetFocusProps,
};
