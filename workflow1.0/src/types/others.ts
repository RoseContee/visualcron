import { Action } from '../services';
import { IActionType, IActionProps, IConditionsIfBodyField, IBlockAreaIndex } from './actions';

type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey';

interface IDialogProps {
  action: Action;
}

interface IActionMenuItem {
  type: IActionType;
  icon: string;
  title: string;
  tooltip: string;
}
interface IActionMenuGroup {
  title: string;
  items: Array<IActionMenuItem>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type IPropertyValue = any;

interface IPropertyType {
  name: string;
  groupName: string;
  title: string;
  type: string;
  values?: Array<{ value: string; text: string } | string>;
  default?: IPropertyValue;
}
type IPropertiesType = {
  [action in IActionType]: Array<IPropertyType>;
};
interface IPropertyGroup {
  [key: string]: Array<IPropertyType>;
}

interface ISelectedParent {
  guid: string;
  which?: IConditionsIfBodyField | number;
  where?: IBlockAreaIndex;
}

interface IFlowType {
  type: IActionType;
  activityId?: string;
  properties: IActionProps;
}

interface IProperties {
  activities: Array<{
    type: IActionType;
    properties: Array<IPropertyType>;
  }>;
}

export { type ITheme };
export { type IDialogProps };
export { type IActionMenuItem, type IActionMenuGroup };
export { type IPropertyValue };
export { type IPropertyType, type IPropertiesType, type IPropertyGroup };
export { type ISelectedParent };
export { type IFlowType };
export { type IProperties };
