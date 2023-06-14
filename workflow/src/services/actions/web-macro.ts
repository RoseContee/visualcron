import Action from './_action'
import {
    OtherSequence,
    ActionService
} from '..'
import {
    IWebMacroOpenBrowserProps, IWebMacroLaunchNewInstanceProps,
    IWebMacroCheckedElementProps, IWebMacroClickElementProps,
    IWebMacroCopyLinkProps, IWebMacroCopyValueProps,
    IWebMacroDownloadFileProps, IWebMacroExtractDataProps,
    IWebMacroInjectJSScriptProps, IWebMacroRespondToJSDialogProps,
    IWebMacroPopulateFieldProps, IWebMacroPrintPageProps,
    IWebMacroSavePageSourceProps, IWebMacroNavigateToURLProps,
    IWebMacroCreateTabProps, IWebMacroTakeScreenshotProps,
    IWebMacroUploadFileProps, IWebMacroSetProxyProps,
    IActionType
} from '../../types'


class WebMacro extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class WebMacroOpenBrowser extends WebMacro {
    props: IWebMacroOpenBrowserProps
    constructor(guid: string) {
        super(guid)

        const activity = ActionService.newAction(OtherSequence.name as IActionType)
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
    AddActivity(action: Action) {
        this.props.activity = super.GetNewActivity(action)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.activity?.guid === guid) this.props.activity = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.activity?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}

class WebMacroLaunchNewInstance extends WebMacro {
    props: IWebMacroLaunchNewInstanceProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.needAction = 'Browser'

        const activity = ActionService.newAction(OtherSequence.name as IActionType)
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
    AddActivity(action: Action) {
        this.props.activity = super.GetNewActivity(action)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.activity?.guid === guid) this.props.activity = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.activity?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.activity?.CheckError()
    }
}

class WebMacroCheckedElement extends WebMacro {
    props: IWebMacroCheckedElementProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroClickElement extends WebMacro {
    props: IWebMacroClickElementProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroCopyLink extends WebMacro {
    props: IWebMacroCopyLinkProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroCopyValue extends WebMacro {
    props: IWebMacroCopyValueProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroDownloadFile extends WebMacro {
    props: IWebMacroDownloadFileProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroExtractData extends WebMacro {
    props: IWebMacroExtractDataProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroInjectJSScript extends WebMacro {
    props: IWebMacroInjectJSScriptProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroRespondToJSDialog extends WebMacro {
    props: IWebMacroRespondToJSDialogProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroPopulateField extends WebMacro {
    props: IWebMacroPopulateFieldProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroPrintPage extends WebMacro {
    props: IWebMacroPrintPageProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroSavePageSource extends WebMacro {
    props: IWebMacroSavePageSourceProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroNavigateToURL extends WebMacro {
    props: IWebMacroNavigateToURLProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroCreateTab extends WebMacro {
    props: IWebMacroCreateTabProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroTakeScreenshot extends WebMacro {
    props: IWebMacroTakeScreenshotProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroUploadFile extends WebMacro {
    props: IWebMacroUploadFileProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Instance'
        this.props = {}
    }
}

class WebMacroSetProxy extends WebMacro {
    props: IWebMacroSetProxyProps
    constructor(guid: string) {
        super(guid)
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