import { IActionGroup } from '../index'

import IconNewTab from '../../../assets/icons/actions/web-browser/new-tab.png'
import IconChangeTab from '../../../assets/icons/actions/web-browser/change-tab.png'
import IconCloseTab from '../../../assets/icons/actions/web-browser/close-tab.png'
import IconNavigateToURL from '../../../assets/icons/actions/web-browser/navigate-to-url.png'
import IconClickElement from '../../../assets/icons/actions/web-browser/click-element.png'
import IconCheckElement from '../../../assets/icons/actions/web-browser/check-element.png'
import IconPopulateField from '../../../assets/icons/actions/web-browser/populate-field.png'
import IconDownloadFile from '../../../assets/icons/actions/web-browser/download-file.png'
import IconExtractProperties from '../../../assets/icons/actions/web-browser/extract-data.png'
import IconTakeScreenshot from '../../../assets/icons/actions/web-browser/take-screenshot.png'
import IconFocusElement from '../../../assets/icons/actions/web-browser/focus-element.png'
import IconElementExists from '../../../assets/icons/actions/web-browser/element-exists.png'
import IconExtractTable from '../../../assets/icons/actions/web-browser/extract-table.png'
import IconSelectElement from '../../../assets/icons/actions/web-browser/select-element.png'
import IconSavePageSource from '../../../assets/icons/actions/web-browser/save-page-source.png'
import IconPrintPage from '../../../assets/icons/actions/web-browser/print-page.png'
import IconSetProxy from '../../../assets/icons/actions/web-browser/set-proxy.png'
import IconWaitElement from '../../../assets/icons/actions/web-browser/wait-element.png'
import IconWaitAttributeChange from '../../../assets/icons/actions/web-browser/wait-attribute-change.png'
import IconGoBack from '../../../assets/icons/actions/web-browser/go-back.png'
import IconGoForward from '../../../assets/icons/actions/web-browser/go-forward.png'
import IconReloadPage from '../../../assets/icons/actions/web-browser/reload-page.png'
import IconSelectText from '../../../assets/icons/actions/web-browser/select-text.png'
import IconCopy from '../../../assets/icons/actions/web-browser/copy.png'
import IconCut from '../../../assets/icons/actions/web-browser/cut.png'
import IconPaste from '../../../assets/icons/actions/web-browser/paste.png'

const Menu: IActionGroup = {
    title: 'Web Browser',
    actions: {
        WebBrowserNewTab: {
            icon: IconNewTab,
            title: 'New Tab',
            tooltip: 'Create a new tab.'
        },
        WebBrowserChangeTab: {
            icon: IconChangeTab,
            title: 'Change Tab',
            tooltip: 'Change to the specified tab.'
        },
        WebBrowserCloseTab: {
            icon: IconCloseTab,
            title: 'Close Tab',
            tooltip: 'Close the specified tab.'
        },
        WebBrowserNavigateToURL: {
            icon: IconNavigateToURL,
            title: 'Navigate To URL',
            tooltip: 'Navigate to the specified URL address.'
        },
        WebBrowserClickElement: {
            icon: IconClickElement,
            title: 'Click Element',
            tooltip: 'Click to the specified web element.'
        },
        WebBrowserCheckElement: {
            icon: IconCheckElement,
            title: 'Check Element',
            tooltip: 'Check or Uncheck the specified web element.'
        },
        WebBrowserPopulateField: {
            icon: IconPopulateField,
            title: 'Populate Field',
            tooltip: 'Populate the specified web element with the specified value.'
        },
        WebBrowserDownloadFile: {
            icon: IconDownloadFile,
            title: 'Download File',
            tooltip: 'Force download at the specified URL address or click on the specified web element to start downloading.'
        },
        WebBrowserExtractData: {
            icon: IconExtractProperties,
            title: 'Extract Properties',
            tooltip: 'Extract data from the specified web element.'
        },
        WebBrowserTakeScreenshot: {
            icon: IconTakeScreenshot,
            title: 'Take Screenshot',
            tooltip: 'Take a screenshot of a web page and save it to a specified file.'
        },
        WebBrowserFocusElement: {
            icon: IconFocusElement,
            title: 'Focus Element',
            tooltip: 'Set focus to the specified web element.'
        },
        WebBrowserElementExists: {
            icon: IconElementExists,
            title: 'Element Exists',
            tooltip: 'Check if the specified web element exists, and save the action result.'
        },
        WebBrowserExtractTable: {
            icon: IconExtractTable,
            title: 'Extract Table',
            tooltip: 'Extract table from the specified web element.'
        },
        WebBrowserSelectElement: {
            icon: IconSelectElement,
            title: 'Select Element',
            tooltip: 'Select with rectangle the specified web element.'
        },
        WebBrowserSavePageSource: {
            icon: IconSavePageSource,
            title: 'Save Page Source',
            tooltip: 'Save the source code of the web page.'
        },
        WebBrowserPrintPage: {
            icon: IconPrintPage,
            title: 'Print Page',
            tooltip: 'Print the web page.'
        },
        WebBrowserSetProxy: {
            icon: IconSetProxy,
            title: 'Set Proxy',
            tooltip: 'Clear or Use the specified proxy server to access the web page.'
        },
        WebBrowserWaitElement: {
            icon: IconWaitElement,
            title: 'Wait Element',
            tooltip: 'Wait for the specified web element to appear.'
        },
        WebBrowserWaitAttributeChange: {
            icon: IconWaitAttributeChange,
            title: 'Wait Attribute Change',
            tooltip: `Wait for the specified web element's attribute change`
        },
        WebBrowserGoBack: {
            icon: IconGoBack,
            title: 'Go Back',
            tooltip: 'Unknown description'
        },
        WebBrowserGoForward: {
            icon: IconGoForward,
            title: 'Go Forward',
            tooltip: 'Unknown description'
        },
        WebBrowserReloadPage: {
            icon: IconReloadPage,
            title: 'Reload Page',
            tooltip: 'Unknown description'
        },
        WebBrowserSelectText: {
            icon: IconSelectText,
            title: 'Select Text',
            tooltip: 'Unknown description'
        },
        WebBrowserCopy: {
            icon: IconCopy,
            title: 'Copy',
            tooltip: 'Unknown description'
        },
        WebBrowserCut: {
            icon: IconCut,
            title: 'Cut',
            tooltip: 'Unknown description'
        },
        WebBrowserPaste: {
            icon: IconPaste,
            title: 'Paste',
            tooltip: 'Unknown description'
        }
    }
}

export default Menu