import { Base } from '../base'
import Data from './data'

class WebBrowser extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}
class WebBrowserNewTab extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserChangeTab extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserCloseTab extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserNavigateToURL extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserClickElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserCheckElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserPopulateField extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserDownloadFile extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserExtractData extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserTakeScreenshot extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserFocusElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserElementExists extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserExtractTable extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserSelectElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserSavePageSource extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserPrintPage extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserSetProxy extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserWaitElement extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserWaitAttributeChange extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserGoBack extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserGoForward extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserReloadPage extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserSelectText extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserCopy extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserCut extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class WebBrowserPaste extends WebBrowser {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export {
    WebBrowserNewTab, WebBrowserChangeTab, WebBrowserCloseTab,
    WebBrowserNavigateToURL, WebBrowserClickElement,
    WebBrowserCheckElement, WebBrowserPopulateField,
    WebBrowserDownloadFile, WebBrowserExtractData,
    WebBrowserTakeScreenshot, WebBrowserFocusElement,
    WebBrowserElementExists, WebBrowserExtractTable,
    WebBrowserSelectElement, WebBrowserSavePageSource,
    WebBrowserPrintPage, WebBrowserSetProxy,
    WebBrowserWaitElement, WebBrowserWaitAttributeChange,
    WebBrowserGoBack, WebBrowserGoForward, WebBrowserReloadPage,
    WebBrowserSelectText, WebBrowserCopy, WebBrowserCut,
    WebBrowserPaste
}