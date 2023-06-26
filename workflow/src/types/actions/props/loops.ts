import { Action } from '../../../services';
import { IValueType } from '../..';

interface ILoopsWhileProps {
  displayName?: string;
  leftOperand?: string;
  operatorType?: string;
  rightOperand?: string;
  valueType?: string;
  body: Action | null;
  [key: string]: IValueType;
}

interface ILoopsDoWhileProps {
  displayName?: string;
  body: Action | null;
  leftOperand?: string;
  operatorType?: string;
  rightOperand?: string;
  valueType?: string;
  [key: string]: IValueType;
}

interface ILoopsForProps {
  displayName?: string;
  from?: string;
  to?: string;
  step?: string;
  body: Action | null;
  [key: string]: IValueType;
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
  [key: string]: IValueType;
}

interface ILoopsFlowProps {
  displayName?: string;
  activities: Array<Action>;
  [key: string]: IValueType;
}

interface ILoopsLabelProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface ILoopsGoToProps {
  displayName?: string;
  labelName?: string;
  [key: string]: IValueType;
}

interface ILoopsEndLoopProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface ILoopsContinueLoopProps {
  displayName?: string;
  [key: string]: IValueType;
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
