import { Action } from '../../../services';
import { IValueType } from '../..';

interface IWebMacroOpenBrowserProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IValueType;
}

interface IWebMacroLaunchNewInstanceProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IValueType;
}

interface IWebMacroCheckedElementProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroClickElementProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroCopyLinkProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroCopyValueProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroDownloadFileProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroExtractDataProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroInjectJSScriptProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroRespondToJSDialogProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroPopulateFieldProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroPrintPageProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroSavePageSourceProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroNavigateToURLProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroCreateTabProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroTakeScreenshotProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroUploadFileProps {
  displayName?: string;
  [key: string]: IValueType;
}

interface IWebMacroSetProxyProps {
  displayName?: string;
  [key: string]: IValueType;
}

export {
  type IWebMacroOpenBrowserProps,
  type IWebMacroLaunchNewInstanceProps,
  type IWebMacroCheckedElementProps,
  type IWebMacroClickElementProps,
  type IWebMacroCopyLinkProps,
  type IWebMacroCopyValueProps,
  type IWebMacroDownloadFileProps,
  type IWebMacroExtractDataProps,
  type IWebMacroInjectJSScriptProps,
  type IWebMacroRespondToJSDialogProps,
  type IWebMacroPopulateFieldProps,
  type IWebMacroPrintPageProps,
  type IWebMacroSavePageSourceProps,
  type IWebMacroNavigateToURLProps,
  type IWebMacroCreateTabProps,
  type IWebMacroTakeScreenshotProps,
  type IWebMacroUploadFileProps,
  type IWebMacroSetProxyProps,
};
