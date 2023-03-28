import { Base } from '../index'
import Data from './data'

class WebMacro extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class OpenBrowser extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class LaunchNewInstance extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CheckedElement extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ClickElement extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CopyLink extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CopyValue extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class DownloadFile extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExtractData extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class InjectJSScript extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class RespondToJSDialog extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class PopulateField extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class PrintPage extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SavePageSource extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class NavigateToURL extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CreateTab extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class TakeScreenshot extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class UploadFile extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SetProxy extends WebMacro {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    OpenBrowser, LaunchNewInstance, CheckedElement, ClickElement, CopyLink, CopyValue,
    DownloadFile, ExtractData, InjectJSScript, RespondToJSDialog, PopulateField,
    PrintPage, SavePageSource, NavigateToURL, CreateTab, TakeScreenshot, UploadFile,
    SetProxy
}