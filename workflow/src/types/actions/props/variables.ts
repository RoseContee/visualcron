import { IValueType } from '../..';

interface IVariablesSetVariableProps {
  displayName?: string;
  variable?: string;
  value?: string;
  [key: string]: IValueType;
}

export { type IVariablesSetVariableProps };
