import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface IWebMacroOpenBrowserProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IPropertyValue;
}

interface IWebMacroLaunchNewInstanceProps {
  displayName?: string;
  activity: Action | null;
  [key: string]: IPropertyValue;
}

interface IWebMacroCheckedElementProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroClickElementProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroCopyLinkProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroCopyValueProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroDownloadFileProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroExtractDataProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroInjectJSScriptProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroRespondToJSDialogProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroPopulateFieldProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroPrintPageProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroSavePageSourceProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroNavigateToURLProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroCreateTabProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroTakeScreenshotProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroUploadFileProps {
  displayName?: string;
  [key: string]: IPropertyValue;
}

interface IWebMacroSetProxyProps {
  displayName?: string;
  [key: string]: IPropertyValue;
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
