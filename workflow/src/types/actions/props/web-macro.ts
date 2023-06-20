import { Action } from '../../../services'


interface IWebMacroOpenBrowserProps {
    displayName?: string
    activity: Action | null
    [key: string]: any
}

interface IWebMacroLaunchNewInstanceProps {
    displayName?: string
    activity: Action | null
    [key: string]: any
}

interface IWebMacroCheckedElementProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroClickElementProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroCopyLinkProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroCopyValueProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroDownloadFileProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroExtractDataProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroInjectJSScriptProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroRespondToJSDialogProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroPopulateFieldProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroPrintPageProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroSavePageSourceProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroNavigateToURLProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroCreateTabProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroTakeScreenshotProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroUploadFileProps {
    displayName?: string
    [key: string]: any
}

interface IWebMacroSetProxyProps {
    displayName?: string
    [key: string]: any
}


export {
    type IWebMacroOpenBrowserProps, type IWebMacroLaunchNewInstanceProps,
    type IWebMacroCheckedElementProps, type IWebMacroClickElementProps,
    type IWebMacroCopyLinkProps, type IWebMacroCopyValueProps,
    type IWebMacroDownloadFileProps, type IWebMacroExtractDataProps,
    type IWebMacroInjectJSScriptProps, type IWebMacroRespondToJSDialogProps,
    type IWebMacroPopulateFieldProps, type IWebMacroPrintPageProps,
    type IWebMacroSavePageSourceProps, type IWebMacroNavigateToURLProps,
    type IWebMacroCreateTabProps, type IWebMacroTakeScreenshotProps,
    type IWebMacroUploadFileProps, type IWebMacroSetProxyProps
}