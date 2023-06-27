import { IPropertyValue } from '../..';

interface IVariablesSetVariableProps {
  displayName?: string;
  variable?: string;
  value?: string;
  [key: string]: IPropertyValue;
}

export { type IVariablesSetVariableProps };
