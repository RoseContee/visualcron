import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface ILoopsWhileProps {
  displayName?: string;
  leftOperand?: string;
  operatorType?: string;
  rightOperand?: string;
  valueType?: string;
  body: Action | null;
  [key: string]: IPropertyValue;
}

interface ILoopsDoWhileProps {
  displayName?: string;
  body: Action | null;
  leftOperand?: string;
  operatorType?: string;
  rightOperand?: string;
  valueType?: string;
  [key: string]: IPropertyValue;
}

interface ILoopsForProps {
  displayName?: string;
  from?: string;
  to?: string;
  step?: string;
  body: Action | null;
  [key: string]: IPropertyValue;
}

interface ILoopsForEachProps {
  displayName?: string;
  values?: string;
  column?: string;
  fieldSeparator?: string;
  textQualifier?: string;
  lineBreak?: string;
  startRow?: string;
  body: Action | null;
  [key: string]: IPropertyValue;
}

interface ILoopsFlowProps {
  displayName?: string;
  activities: Array<Action>;
  [key: string]: IPropertyValue;
}

interface ILoopsLabelProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface ILoopsGoToProps {
  displayName?: string;
  labelName?: string;
  [key: string]: IPropertyValue;
}

interface ILoopsEndLoopProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface ILoopsContinueLoopProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

export {
  type ILoopsWhileProps,
  type ILoopsDoWhileProps,
  type ILoopsForProps,
  type ILoopsForEachProps,
  type ILoopsFlowProps,
  type ILoopsLabelProps,
  type ILoopsGoToProps,
  type ILoopsEndLoopProps,
  type ILoopsContinueLoopProps,
};
