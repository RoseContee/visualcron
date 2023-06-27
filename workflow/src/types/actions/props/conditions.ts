import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface IConditionsIfProps {
  displayName?: string;
  leftOperand?: string;
  operatorType?: string;
  rightOperand?: string;
  valueType?: string;
  then: Action | null;
  else: Action | null;
  [key: string]: IPropertyValue;
}
type IConditionsIfBodyField = 'then' | 'else';

interface IConditionsSwitchCaseItem {
  value: string;
  activity: Action | null;
}
interface IConditionsSwitchProps {
  displayName?: string;
  value?: string;
  default: Action | null;
  cases: Array<IConditionsSwitchCaseItem>;
  [key: string]: IPropertyValue;
}

export { type IConditionsIfProps, type IConditionsSwitchProps };
export { type IConditionsIfBodyField, type IConditionsSwitchCaseItem };
