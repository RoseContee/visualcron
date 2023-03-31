import { Base } from '../base'
import Data from './data'

class WebBrowser extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IWebBrowserNewTabData {}

class WebBrowserNewTab extends WebBrowser {
    data: IWebBrowserNewTabData
    constructor(index: number) {
        super(index)
        this.title = 'Open New Tab'
        this.data = {}
    }
}


interface IWebBrowserChangeTabData {}

class WebBrowserChangeTab extends WebBrowser {
    data: IWebBrowserChangeTabData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'TabName' property must be filled.`
    }
}


interface IWebBrowserCloseTabData {}

class WebBrowserCloseTab extends WebBrowser {
    data: IWebBrowserCloseTabData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


interface IWebBrowserNavigateToURLData {}

class WebBrowserNavigateToURL extends WebBrowser {
    data: IWebBrowserNavigateToURLData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'URL' property must be filled.`
    }
}


interface IWebBrowserClickElementData {}

class WebBrowserClickElement extends WebBrowser {
    data: IWebBrowserClickElementData
    constructor(index: number) {
        super(index)
        this.title = 'Click to Element'
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}


interface IWebBrowserCheckElementData {}

class WebBrowserCheckElement extends WebBrowser {
    data: IWebBrowserCheckElementData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}


interface IWebBrowserPopulateFieldData {}

class WebBrowserPopulateField extends WebBrowser {
    data: IWebBrowserPopulateFieldData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.`
    }
}


interface IWebBrowserDownloadFileData {}

class WebBrowserDownloadFile extends WebBrowser {
    data: IWebBrowserDownloadFileData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'URL' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserExtractDataData {}

class WebBrowserExtractData extends WebBrowser {
    data: IWebBrowserExtractDataData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'Attribute' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserTakeScreenshotData {}

class WebBrowserTakeScreenshot extends WebBrowser {
    data: IWebBrowserTakeScreenshotData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserFocusElementData {}

class WebBrowserFocusElement extends WebBrowser {
    data: IWebBrowserFocusElementData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}


interface IWebBrowserElementExistsData {}

class WebBrowserElementExists extends WebBrowser {
    data: IWebBrowserElementExistsData
    constructor(index: number) {
        super(index)
        this.title = 'Is element exists'
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserExtractTableData {}

class WebBrowserExtractTable extends WebBrowser {
    data: IWebBrowserExtractTableData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserSelectElementData {}

class WebBrowserSelectElement extends WebBrowser {
    data: IWebBrowserSelectElementData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}


interface IWebBrowserSavePageSourceData {}

class WebBrowserSavePageSource extends WebBrowser {
    data: IWebBrowserSavePageSourceData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserPrintPageData {}

class WebBrowserPrintPage extends WebBrowser {
    data: IWebBrowserPrintPageData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.data = {}
    }
}


interface IWebBrowserSetProxyData {}

class WebBrowserSetProxy extends WebBrowser {
    data: IWebBrowserSetProxyData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'Schema' property must be filled.\n` +
                `The 'Host' property must be filled.` +
                `The 'Port' property must be filled.`
    }
}


interface IWebBrowserWaitElementData {}

class WebBrowserWaitElement extends WebBrowser {
    data: IWebBrowserWaitElementData
    constructor(index: number) {
        super(index)
        this.title = 'Wait for element'
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n`
    }
}


interface IWebBrowserWaitAttributeChangeData {}

class WebBrowserWaitAttributeChange extends WebBrowser {
    data: IWebBrowserWaitAttributeChangeData
    constructor(index: number) {
        super(index)
        this.title = 'Wait attribute to change'
        this.data = {}
    }
    GetError(): string {
        return `The 'Selector' property must be filled.\n` +
                `The 'Attribute' property must be filled.\n` +
                `The 'FolderPath' property must be filled.\n` +
                `The 'FileName' property must be filled.`
    }
}


interface IWebBrowserGoBackData {}

class WebBrowserGoBack extends WebBrowser {
    data: IWebBrowserGoBackData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.data = {}
    }
}


interface IWebBrowserGoForwardData {}

class WebBrowserGoForward extends WebBrowser {
    data: IWebBrowserGoForwardData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.data = {}
    }
}


interface IWebBrowserReloadPageData {}

class WebBrowserReloadPage extends WebBrowser {
    data: IWebBrowserReloadPageData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.data = {}
    }
}


interface IWebBrowserSelectTextData {}

class WebBrowserSelectText extends WebBrowser {
    data: IWebBrowserSelectTextData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'StartElementSelector' property must be filled.\n`
    }
}


interface IWebBrowserCopyData {}

class WebBrowserCopy extends WebBrowser {
    data: IWebBrowserCopyData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.data = {}
    }
}


interface IWebBrowserCutData {}

class WebBrowserCut extends WebBrowser {
    data: IWebBrowserCutData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.data = {}
    }
}


interface IWebBrowserPasteData {}

class WebBrowserPaste extends WebBrowser {
    data: IWebBrowserPasteData
    constructor(index: number) {
        super(index)
        this.width = undefined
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
export {
    type IWebBrowserNewTabData, type IWebBrowserChangeTabData,
    type IWebBrowserCloseTabData, type IWebBrowserNavigateToURLData,
    type IWebBrowserClickElementData, type IWebBrowserCheckElementData,
    type IWebBrowserPopulateFieldData, type IWebBrowserDownloadFileData,
    type IWebBrowserExtractDataData, type IWebBrowserTakeScreenshotData,
    type IWebBrowserFocusElementData, type IWebBrowserElementExistsData,
    type IWebBrowserExtractTableData, type IWebBrowserSelectElementData,
    type IWebBrowserSavePageSourceData, type IWebBrowserPrintPageData,
    type IWebBrowserSetProxyData, type IWebBrowserWaitElementData,
    type IWebBrowserWaitAttributeChangeData, type IWebBrowserGoBackData,
    type IWebBrowserGoForwardData, type IWebBrowserReloadPageData,
    type IWebBrowserSelectTextData, type IWebBrowserCopyData,
    type IWebBrowserCutData, type IWebBrowserPasteData
}