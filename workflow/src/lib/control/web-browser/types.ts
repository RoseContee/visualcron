import { Base } from '../index'
import Data from './data'

class WebBrowser extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class NewTab extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ChangeTab extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CloseTab extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class NavigateToURL extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ClickElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class CheckElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class PopulateField extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class DownloadFile extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExtractData extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class TakeScreenshot extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class FocusElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ElementExists extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ExtractTable extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SelectElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SavePageSource extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class PrintPage extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SetProxy extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WaitElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WaitAttributeChange extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class GoBack extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class GoForward extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ReloadPage extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class SelectText extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class Copy extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class Cut extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class Paste extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    NewTab, ChangeTab, CloseTab, NavigateToURL, ClickElement, CheckElement,
    PopulateField, DownloadFile, ExtractData, TakeScreenshot, FocusElement,
    ElementExists, ExtractTable, SelectElement, SavePageSource, PrintPage,
    SetProxy, WaitElement, WaitAttributeChange, GoBack, GoForward, ReloadPage,
    SelectText, Copy, Cut, Paste
}