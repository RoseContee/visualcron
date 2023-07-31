import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface IOtherAssignProps {
  displayName?: string;
  assignTo?: string;
  assignValue?: string;
  [key: string]: IPropertyValue;
}

interface IOtherSequenceProps {
  displayName?: string;
  activities: Array<Action>;
  [key: string]: IPropertyValue;
}

interface IOtherWaitProps {
  displayName?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  milliseconds?: string;
  [key: string]: IPropertyValue;
}

export { type IOtherAssignProps, type IOtherSequenceProps, type IOtherWaitProps };
