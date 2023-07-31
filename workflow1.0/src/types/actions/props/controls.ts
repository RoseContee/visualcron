import { IPropertyValue } from '../..';

interface IControlsInvokeProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IControlsSetValueProps {
  displayName?: string;
  value?: string;
  [key: string]: IPropertyValue;
}

interface IControlsGetValueProps {
  displayName?: string;
  variableType?: string;
  variableName?: string;
  [key: string]: IPropertyValue;
}

interface IControlsSelectionStateProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IControlsExpandCollapseProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IControlsSetFocusProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

export {
  type IControlsInvokeProps,
  type IControlsSetValueProps,
  type IControlsGetValueProps,
  type IControlsSelectionStateProps,
  type IControlsExpandCollapseProps,
  type IControlsSetFocusProps,
};
