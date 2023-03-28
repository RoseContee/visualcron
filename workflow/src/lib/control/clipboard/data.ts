import IconSetClipboard from '../../../assets/icons/controls/clipboard/set-clipboard.png'
import IconGetClipboard from '../../../assets/icons/controls/clipboard/get-clipboard.png'
import IconClearClipboard from '../../../assets/icons/controls/clipboard/clear-clipboard.png'

const Data = {
    SetClipboard: {
        icon: IconSetClipboard,
        title: 'Set Clipboard',
        tooltip: 'Clears the Clipboard and then adds text data to it.'
    },
    GetClipboard: {
        icon: IconGetClipboard,
        title: 'Get Clipboard',
        tooltip: 'Retrieves text data from the Clipboard, and save the result to the specific Variable.'
    },
    ClearClipboard: {
        icon: IconClearClipboard,
        title: 'Clear Clipboard',
        tooltip: 'Removes all data from the Clipboard.'
    }
}

export default Data