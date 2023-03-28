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
class WebMacroOpenBrowser extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroLaunchNewInstance extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroCheckedElement extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroClickElement extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroCopyLink extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroCopyValue extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroDownloadFile extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroExtractData extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroInjectJSScript extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroRespondToJSDialog extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroPopulateField extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroPrintPage extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroSavePageSource extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroNavigateToURL extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroCreateTab extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroTakeScreenshot extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroUploadFile extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebMacroSetProxy extends WebMacro {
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