import { Action } from '../../../services';
import { IValueType } from '../..';

interface IOtherAssignProps {
  displayName?: string;
  assignTo?: string;
  assignValue?: string;
  [key: string]: IValueType;
}

interface IOtherSequenceProps {
  displayName?: string;
  activities: Array<Action>;
  [key: string]: IValueType;
}

interface IOtherWaitProps {
  displayName?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  milliseconds?: string;
  [key: string]: IValueType;
}

export { type IOtherAssignProps, type IOtherSequenceProps, type IOtherWaitProps };
