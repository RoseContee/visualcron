import Action from './_action'
import {
    IWebBrowserNewTabProps, IWebBrowserChangeTabProps,
    IWebBrowserCloseTabProps, IWebBrowserNavigateToURLProps,
    IWebBrowserClickElementProps, IWebBrowserCheckElementProps,
    IWebBrowserPopulateFieldProps, IWebBrowserDownloadFileProps,
    IWebBrowserExtractDataProps, IWebBrowserTakeScreenshotProps,
    IWebBrowserFocusElementProps, IWebBrowserElementExistsProps,
    IWebBrowserExtractTableProps, IWebBrowserSelectElementProps,
    IWebBrowserSavePageSourceProps, IWebBrowserPrintPageProps,
    IWebBrowserSetProxyProps, IWebBrowserWaitElementProps,
    IWebBrowserWaitAttributeChangeProps, IWebBrowserGoBackProps,
    IWebBrowserGoForwardProps, IWebBrowserReloadPageProps,
    IWebBrowserSelectTextProps, IWebBrowserCopyProps,
    IWebBrowserCutProps, IWebBrowserPasteProps
} from '../../types'


class WebBrowser extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class WebBrowserNewTab extends WebBrowser {
    props: IWebBrowserNewTabProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WebBrowserChangeTab extends WebBrowser {
    props: IWebBrowserChangeTabProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'TabName' property must be filled.`
    }
}

class WebBrowserCloseTab extends WebBrowser {
    props: IWebBrowserCloseTabProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class WebBrowserNavigateToURL extends WebBrowser {
    props: IWebBrowserNavigateToURLProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'URL' property must be filled.`
    }
}

class WebBrowserClickElement extends WebBrowser {
    props: IWebBrowserClickElementProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}

class WebBrowserCheckElement extends WebBrowser {
    props: IWebBrowserCheckElementProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}

class WebBrowserPopulateField extends WebBrowser {
    props: IWebBrowserPopulateFieldProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}

class WebBrowserDownloadFile extends WebBrowser {
    props: IWebBrowserDownloadFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'URL' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}

class WebBrowserExtractData extends WebBrowser {
    props: IWebBrowserExtractDataProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'Attribute' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}

class WebBrowserTakeScreenshot extends WebBrowser {
    props: IWebBrowserTakeScreenshotProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}

class WebBrowserFocusElement extends WebBrowser {
    props: IWebBrowserFocusElementProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}

class WebBrowserElementExists extends WebBrowser {
    props: IWebBrowserElementExistsProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}

class WebBrowserExtractTable extends WebBrowser {
    props: IWebBrowserExtractTableProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}

class WebBrowserSelectElement extends WebBrowser {
    props: IWebBrowserSelectElementProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}

class WebBrowserSavePageSource extends WebBrowser {
    props: IWebBrowserSavePageSourceProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}

class WebBrowserPrintPage extends WebBrowser {
    props: IWebBrowserPrintPageProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.props = {}
    }
}

class WebBrowserSetProxy extends WebBrowser {
    props: IWebBrowserSetProxyProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Schema' property must be filled.\n` +
                `The 'Host' property must be filled.` +
                `The 'Port' property must be filled.`
    }
}

class WebBrowserWaitElement extends WebBrowser {
    props: IWebBrowserWaitElementProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}

class WebBrowserWaitAttributeChange extends WebBrowser {
    props: IWebBrowserWaitAttributeChangeProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'Attribute' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}

class WebBrowserGoBack extends WebBrowser {
    props: IWebBrowserGoBackProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.props = {}
    }
}

class WebBrowserGoForward extends WebBrowser {
    props: IWebBrowserGoForwardProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.props = {}
    }
}

class WebBrowserReloadPage extends WebBrowser {
    props: IWebBrowserReloadPageProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.props = {}
    }
}

class WebBrowserSelectText extends WebBrowser {
    props: IWebBrowserSelectTextProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'StartElementSelector' property must be filled.\n`
    }
}

class WebBrowserCopy extends WebBrowser {
    props: IWebBrowserCopyProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.props = {}
    }
}

class WebBrowserCut extends WebBrowser {
    props: IWebBrowserCutProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.props = {}
    }
}

class WebBrowserPaste extends WebBrowser {
    props: IWebBrowserPasteProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.props = {}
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