import IconSendText from '../../../assets/icons/controls/text/send-text.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    TextSendText: {
        icon: IconSendText,
        title: 'Send Text',
        tooltip: 'Find the process or window or element if specified, set focus, and simulate a text typing. If nothing is specified, the action will simulate a text typing to active window. If the process name or window or element is specified and not found, the action will throw an exception.'
    }
}

export default Data