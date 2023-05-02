import { IActionGroup } from '../index'

import IconOpenBrowser from '../../../assets/icons/actions/web-macro/open-browser.png'
import IconLaunchNewInstance from '../../../assets/icons/actions/web-macro/launch-new-instance.png'
import IconCheckedElement from '../../../assets/icons/actions/web-macro/checked-element.png'
import IconClickElement from '../../../assets/icons/actions/web-macro/click-element.png'
import IconCopyLink from '../../../assets/icons/actions/web-macro/copy-link.png'
import IconCopyValue from '../../../assets/icons/actions/web-macro/copy-value.png'
import IconDownloadFile from '../../../assets/icons/actions/web-macro/download-file.png'
import IconExtractProperties from '../../../assets/icons/actions/web-macro/extract-data.png'
import IconInjectJSScript from '../../../assets/icons/actions/web-macro/inject-js-script.png'
import IconRespondToJSDialog from '../../../assets/icons/actions/web-macro/respond-to-js-dialog.png'
import IconPopulateField from '../../../assets/icons/actions/web-macro/populate-field.png'
import IconPrintPage from '../../../assets/icons/actions/web-macro/print-page.png'
import IconSavePageSource from '../../../assets/icons/actions/web-macro/save-page-source.png'
import IconNavigateToURL from '../../../assets/icons/actions/web-macro/navigate-to-url.png'
import IconCreateTab from '../../../assets/icons/actions/web-macro/create-tab.png'
import IconTakeScreenshot from '../../../assets/icons/actions/web-macro/take-screenshot.png'
import IconUploadFile from '../../../assets/icons/actions/web-macro/upload-file.png'
import IconSetProxy from '../../../assets/icons/actions/web-macro/set-proxy.png'

const Menu: IActionGroup = {
    title: 'Web Macro',
    actions: {
        WebMacroOpenBrowser: {
            icon: IconOpenBrowser,
            title: 'Open Browser',
            tooltip: 'Open the browser window.'
        },
        WebMacroLaunchNewInstance: {
            icon: IconLaunchNewInstance,
            title: 'Launch New Instance',
            tooltip: 'Launch new web instance.'
        },
        WebMacroCheckedElement: {
            icon: IconCheckedElement,
            title: 'Checked Element',
            tooltip: 'Check or Uncheck the specified web element.'
        },
        WebMacroClickElement: {
            icon: IconClickElement,
            title: 'Click Element',
            tooltip: 'Click to the specified web element.'
        },
        WebMacroCopyLink: {
            icon: IconCopyLink,
            title: 'Copy Link',
            tooltip: 'Copy the link of specified web element to the clipboard.'
        },
        WebMacroCopyValue: {
            icon: IconCopyValue,
            title: 'Copy Value',
            tooltip: 'Copy the value of specified web element to the clipboard.'
        },
        WebMacroDownloadFile: {
            icon: IconDownloadFile,
            title: 'Download File',
            tooltip: 'Force download at the specified URL address or click on the specified web element to start downloading.'
        },
        WebMacroExtractData: {
            icon: IconExtractProperties,
            title: 'Extract Properties',
            tooltip: 'Extract data from the specified web element.'
        },
        WebMacroInjectJSScript: {
            icon: IconInjectJSScript,
            title: 'Inject JS Script',
            tooltip: 'Inject and execute Javascript code.'
        },
        WebMacroRespondToJSDialog: {
            icon: IconRespondToJSDialog,
            title: 'Respond To JS Dialog',
            tooltip: 'Response to Javascript dialog box.'
        },
        WebMacroPopulateField: {
            icon: IconPopulateField,
            title: 'Populate Field',
            tooltip: 'Populate the specified web element with the specified value.'
        },
        WebMacroPrintPage: {
            icon: IconPrintPage,
            title: 'Print Page',
            tooltip: 'Print the web page.'
        },
        WebMacroSavePageSource: {
            icon: IconSavePageSource,
            title: 'Save Page Source',
            tooltip: 'Save the source code of the web page.'
        },
        WebMacroNavigateToURL: {
            icon: IconNavigateToURL,
            title: 'Navigate To URL',
            tooltip: 'Navigate to the specified URL address.'
        },
        WebMacroCreateTab: {
            icon: IconCreateTab,
            title: 'Create Tab',
            tooltip: 'Create a new Tab'
        },
        WebMacroTakeScreenshot: {
            icon: IconTakeScreenshot,
            title: 'Take Screenshot',
            tooltip: 'Take a screenshot of a web page and save it to a specified file.'
        },
        WebMacroUploadFile: {
            icon: IconUploadFile,
            title: 'Upload File',
            tooltip: 'Click to the specified web element, and upload a file.'
        },
        WebMacroSetProxy: {
            icon: IconSetProxy,
            title: 'Set Proxy',
            tooltip: 'Clear or Use the specified proxy server to access the web page.'
        }
    }
}

export default Menu