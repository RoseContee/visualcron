import { Action } from '../../../services';
import { IValueType } from '../..';

interface IErrorHandlingTryCatchItem {
  exception: string;
  name: string;
  activity: Action | null;
}
interface IErrorHandlingTryCatchProps {
  displayName?: string;
  try: Action | null;
  catches: Array<IErrorHandlingTryCatchItem>;
  finally: Action | null;
  [key: string]: IValueType;
}

interface IErrorHandlingRethrowProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IErrorHandlingThrowProps {
  displayName?: string;
  [key: string]: IValueType;
}

export { type IErrorHandlingTryCatchProps, type IErrorHandlingRethrowProps, type IErrorHandlingThrowProps };
export { type IErrorHandlingTryCatchItem };
