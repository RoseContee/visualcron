import { Action } from '../../../services';
import { IPropertyValue } from '../..';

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
  [key: string]: IPropertyValue;
}

interface IErrorHandlingRethrowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IErrorHandlingThrowProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

export { type IErrorHandlingTryCatchProps, type IErrorHandlingRethrowProps, type IErrorHandlingThrowProps };
export { type IErrorHandlingTryCatchItem };
