import { Base } from '../base'
import {
    OtherSequence, newAction, IActionType
} from '../index'

class WebMacro extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IWebMacroOpenBrowserProps {
    displayName?: string
    activity: Base | null
    [key: string]: any
}

class WebMacroOpenBrowser extends WebMacro {
    props: IWebMacroOpenBrowserProps
    constructor(activityId: string) {
        super(activityId)

        const activity = newAction(OtherSequence.name as IActionType)
        activity.props.displayName = 'Do'
        activity.parent = this
        this.props = {
            activity: activity
        }
    }
    SetProps(props: IWebMacroOpenBrowserProps) {
        for (const key in props) {
            if (['activity'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(action: Base) {
        this.props.activity = super.GetNewActivity(action)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.activity?.activityId === activityId) this.props.activity = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.activity?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}


interface IWebMacroLaunchNewInstanceProps {
    displayName?: string
    activity: Base | null
    [key: string]: any
}

class WebMacroLaunchNewInstance extends WebMacro {
    props: IWebMacroLaunchNewInstanceProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.needAction = 'Browser'

        const activity = newAction(OtherSequence.name as IActionType)
        activity.props.displayName = 'Actions'
        activity.parent = this
        this.props = {
            activity: activity
        }
    }
    SetProps(props: IWebMacroLaunchNewInstanceProps) {
        for (const key in props) {
            if (['activity'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(action: Base) {
        this.props.activity = super.GetNewActivity(action)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.activity?.activityId === activityId) this.props.activity = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.activity?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}


interface IWebMacroCheckedElementProps {
    displayName?: string
    [key: string]: any
}

class WebMacroCheckedElement extends WebMacro {
    props: IWebMacroCheckedElementProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroClickElementProps {
    displayName?: string
    [key: string]: any
}

class WebMacroClickElement extends WebMacro {
    props: IWebMacroClickElementProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroCopyLinkProps {
    displayName?: string
    [key: string]: any
}

class WebMacroCopyLink extends WebMacro {
    props: IWebMacroCopyLinkProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroCopyValueProps {
    displayName?: string
    [key: string]: any
}

class WebMacroCopyValue extends WebMacro {
    props: IWebMacroCopyValueProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroDownloadFileProps {
    displayName?: string
    [key: string]: any
}

class WebMacroDownloadFile extends WebMacro {
    props: IWebMacroDownloadFileProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroExtractDataProps {
    displayName?: string
    [key: string]: any
}

class WebMacroExtractData extends WebMacro {
    props: IWebMacroExtractDataProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroInjectJSScriptProps {
    displayName?: string
    [key: string]: any
}

class WebMacroInjectJSScript extends WebMacro {
    props: IWebMacroInjectJSScriptProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroRespondToJSDialogProps {
    displayName?: string
    [key: string]: any
}

class WebMacroRespondToJSDialog extends WebMacro {
    props: IWebMacroRespondToJSDialogProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroPopulateFieldProps {
    displayName?: string
    [key: string]: any
}

class WebMacroPopulateField extends WebMacro {
    props: IWebMacroPopulateFieldProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroPrintPageProps {
    displayName?: string
    [key: string]: any
}

class WebMacroPrintPage extends WebMacro {
    props: IWebMacroPrintPageProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroSavePageSourceProps {
    displayName?: string
    [key: string]: any
}

class WebMacroSavePageSource extends WebMacro {
    props: IWebMacroSavePageSourceProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroNavigateToURLProps {
    displayName?: string
    [key: string]: any
}

class WebMacroNavigateToURL extends WebMacro {
    props: IWebMacroNavigateToURLProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroCreateTabProps {
    displayName?: string
    [key: string]: any
}

class WebMacroCreateTab extends WebMacro {
    props: IWebMacroCreateTabProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroTakeScreenshotProps {
    displayName?: string
    [key: string]: any
}

class WebMacroTakeScreenshot extends WebMacro {
    props: IWebMacroTakeScreenshotProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroUploadFileProps {
    displayName?: string
    [key: string]: any
}

class WebMacroUploadFile extends WebMacro {
    props: IWebMacroUploadFileProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


interface IWebMacroSetProxyProps {
    displayName?: string
    [key: string]: any
}

class WebMacroSetProxy extends WebMacro {
    props: IWebMacroSetProxyProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Instance'
        this.props = {}
    }
}


export {
    WebMacroOpenBrowser, WebMacroLaunchNewInstance,
    WebMacroCheckedElement, WebMacroClickElement,
    WebMacroCopyLink, WebMacroCopyValue,
    WebMacroDownloadFile, WebMacroExtractData,
    WebMacroInjectJSScript, WebMacroRespondToJSDialog,
    WebMacroPopulateField, WebMacroPrintPage,
    WebMacroSavePageSource, WebMacroNavigateToURL,
    WebMacroCreateTab, WebMacroTakeScreenshot,
    WebMacroUploadFile, WebMacroSetProxy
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