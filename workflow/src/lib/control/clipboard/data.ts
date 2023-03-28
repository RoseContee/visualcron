import IconSetClipboard from '../../../assets/icons/controls/clipboard/set-clipboard.png'
import IconGetClipboard from '../../../assets/icons/controls/clipboard/get-clipboard.png'
import IconClearClipboard from '../../../assets/icons/controls/clipboard/clear-clipboard.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    ClipboardSetClipboard: {
        icon: IconSetClipboard,
        title: 'Set Clipboard',
        tooltip: 'Clears the Clipboard and then adds text data to it.'
    },
    ClipboardGetClipboard: {
        icon: IconGetClipboard,
        title: 'Get Clipboard',
        tooltip: 'Retrieves text data from the Clipboard, and save the result to the specific Variable.'
    },
    ClipboardClearClipboard: {
        icon: IconClearClipboard,
        title: 'Clear Clipboard',
        tooltip: 'Removes all data from the Clipboard.'
    }
}

export default Data