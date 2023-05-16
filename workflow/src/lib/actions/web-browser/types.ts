import { Base } from '../base'

class WebBrowser extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IWebBrowserNewTabProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserNewTab extends WebBrowser {
    props: IWebBrowserNewTabProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWebBrowserChangeTabProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserChangeTab extends WebBrowser {
    props: IWebBrowserChangeTabProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'TabName' property must be filled.`
    }
}


interface IWebBrowserCloseTabProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserCloseTab extends WebBrowser {
    props: IWebBrowserCloseTabProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IWebBrowserNavigateToURLProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserNavigateToURL extends WebBrowser {
    props: IWebBrowserNavigateToURLProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'URL' property must be filled.`
    }
}


interface IWebBrowserClickElementProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserClickElement extends WebBrowser {
    props: IWebBrowserClickElementProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}


interface IWebBrowserCheckElementProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserCheckElement extends WebBrowser {
    props: IWebBrowserCheckElementProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}


interface IWebBrowserPopulateFieldProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserPopulateField extends WebBrowser {
    props: IWebBrowserPopulateFieldProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}


interface IWebBrowserDownloadFileProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserDownloadFile extends WebBrowser {
    props: IWebBrowserDownloadFileProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'URL' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserExtractDataProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserExtractData extends WebBrowser {
    props: IWebBrowserExtractDataProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'Attribute' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserTakeScreenshotProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserTakeScreenshot extends WebBrowser {
    props: IWebBrowserTakeScreenshotProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserFocusElementProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserFocusElement extends WebBrowser {
    props: IWebBrowserFocusElementProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}


interface IWebBrowserElementExistsProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserElementExists extends WebBrowser {
    props: IWebBrowserElementExistsProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserExtractTableProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserExtractTable extends WebBrowser {
    props: IWebBrowserExtractTableProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserSelectElementProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserSelectElement extends WebBrowser {
    props: IWebBrowserSelectElementProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}


interface IWebBrowserSavePageSourceProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserSavePageSource extends WebBrowser {
    props: IWebBrowserSavePageSourceProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserPrintPageProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserPrintPage extends WebBrowser {
    props: IWebBrowserPrintPageProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.props = {}
    }
}


interface IWebBrowserSetProxyProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserSetProxy extends WebBrowser {
    props: IWebBrowserSetProxyProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Schema' property must be filled.\n` +
                `The 'Host' property must be filled.` +
                `The 'Port' property must be filled.`
    }
}


interface IWebBrowserWaitElementProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserWaitElement extends WebBrowser {
    props: IWebBrowserWaitElementProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}


interface IWebBrowserWaitAttributeChangeProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserWaitAttributeChange extends WebBrowser {
    props: IWebBrowserWaitAttributeChangeProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'Attribute' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserGoBackProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserGoBack extends WebBrowser {
    props: IWebBrowserGoBackProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.props = {}
    }
}


interface IWebBrowserGoForwardProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserGoForward extends WebBrowser {
    props: IWebBrowserGoForwardProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.props = {}
    }
}


interface IWebBrowserReloadPageProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserReloadPage extends WebBrowser {
    props: IWebBrowserReloadPageProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.props = {}
    }
}


interface IWebBrowserSelectTextProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserSelectText extends WebBrowser {
    props: IWebBrowserSelectTextProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'StartElementSelector' property must be filled.\n`
    }
}


interface IWebBrowserCopyProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserCopy extends WebBrowser {
    props: IWebBrowserCopyProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.props = {}
    }
}


interface IWebBrowserCutProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserCut extends WebBrowser {
    props: IWebBrowserCutProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.props = {}
    }
}


interface IWebBrowserPasteProps {
    displayName?: string
    [key: string]: any
}

class WebBrowserPaste extends WebBrowser {
    props: IWebBrowserPasteProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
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
export {
    type IWebBrowserNewTabProps, type IWebBrowserChangeTabProps,
    type IWebBrowserCloseTabProps, type IWebBrowserNavigateToURLProps,
    type IWebBrowserClickElementProps, type IWebBrowserCheckElementProps,
    type IWebBrowserPopulateFieldProps, type IWebBrowserDownloadFileProps,
    type IWebBrowserExtractDataProps, type IWebBrowserTakeScreenshotProps,
    type IWebBrowserFocusElementProps, type IWebBrowserElementExistsProps,
    type IWebBrowserExtractTableProps, type IWebBrowserSelectElementProps,
    type IWebBrowserSavePageSourceProps, type IWebBrowserPrintPageProps,
    type IWebBrowserSetProxyProps, type IWebBrowserWaitElementProps,
    type IWebBrowserWaitAttributeChangeProps, type IWebBrowserGoBackProps,
    type IWebBrowserGoForwardProps, type IWebBrowserReloadPageProps,
    type IWebBrowserSelectTextProps, type IWebBrowserCopyProps,
    type IWebBrowserCutProps, type IWebBrowserPasteProps
}