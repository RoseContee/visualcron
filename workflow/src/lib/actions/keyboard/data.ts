import IconKeyEvent from '../../../assets/icons/actions/keyboard/key-event.png'
import IconPressKey from '../../../assets/icons/actions/keyboard/press-key.png'

import { IActionMenu } from '../index'

const Data: IActionMenu = {
    KeyboardKeyEvent: {
        icon: IconKeyEvent,
        title: 'Key Event',
        tooltip: 'Send a single key event.'
    },
    KeyboardPressKey: {
        icon: IconPressKey,
        title: 'Press Key',
        tooltip: 'Simulate a single or multiple key pressing.'
    }
}

export default Data