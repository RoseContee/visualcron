import { Base } from '../base'
import Data from './data'

class WebMacro extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IWebMacroOpenBrowserData {}

class WebMacroOpenBrowser extends WebMacro {
    data: IWebMacroOpenBrowserData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroLaunchNewInstanceData {}

class WebMacroLaunchNewInstance extends WebMacro {
    data: IWebMacroLaunchNewInstanceData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroCheckedElementData {}

class WebMacroCheckedElement extends WebMacro {
    data: IWebMacroCheckedElementData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroClickElementData {}

class WebMacroClickElement extends WebMacro {
    data: IWebMacroClickElementData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroCopyLinkData {}

class WebMacroCopyLink extends WebMacro {
    data: IWebMacroCopyLinkData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroCopyValueData {}

class WebMacroCopyValue extends WebMacro {
    data: IWebMacroCopyValueData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroDownloadFileData {}

class WebMacroDownloadFile extends WebMacro {
    data: IWebMacroDownloadFileData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroExtractDataData {}

class WebMacroExtractData extends WebMacro {
    data: IWebMacroExtractDataData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroInjectJSScriptData {}

class WebMacroInjectJSScript extends WebMacro {
    data: IWebMacroInjectJSScriptData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroRespondToJSDialogData {}

class WebMacroRespondToJSDialog extends WebMacro {
    data: IWebMacroRespondToJSDialogData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroPopulateFieldData {}

class WebMacroPopulateField extends WebMacro {
    data: IWebMacroPopulateFieldData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroPrintPageData {}

class WebMacroPrintPage extends WebMacro {
    data: IWebMacroPrintPageData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroSavePageSourceData {}

class WebMacroSavePageSource extends WebMacro {
    data: IWebMacroSavePageSourceData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroNavigateToURLData {}

class WebMacroNavigateToURL extends WebMacro {
    data: IWebMacroNavigateToURLData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroCreateTabData {}

class WebMacroCreateTab extends WebMacro {
    data: IWebMacroCreateTabData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroTakeScreenshotData {}

class WebMacroTakeScreenshot extends WebMacro {
    data: IWebMacroTakeScreenshotData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroUploadFileData {}

class WebMacroUploadFile extends WebMacro {
    data: IWebMacroUploadFileData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebMacroSetProxyData {}

class WebMacroSetProxy extends WebMacro {
    data: IWebMacroSetProxyData
    constructor(index: number) {
        super(index)
        this.data = {}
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
    type IWebMacroOpenBrowserData, type IWebMacroLaunchNewInstanceData,
    type IWebMacroCheckedElementData, type IWebMacroClickElementData,
    type IWebMacroCopyLinkData, type IWebMacroCopyValueData,
    type IWebMacroDownloadFileData, type IWebMacroExtractDataData,
    type IWebMacroInjectJSScriptData, type IWebMacroRespondToJSDialogData,
    type IWebMacroPopulateFieldData, type IWebMacroPrintPageData,
    type IWebMacroSavePageSourceData, type IWebMacroNavigateToURLData,
    type IWebMacroCreateTabData, type IWebMacroTakeScreenshotData,
    type IWebMacroUploadFileData, type IWebMacroSetProxyData
}