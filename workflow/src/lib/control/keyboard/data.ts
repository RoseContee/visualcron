import IconKeyEvent from '../../../assets/icons/controls/keyboard/key-event.png'
import IconPressKey from '../../../assets/icons/controls/keyboard/press-key.png'

import { IControlMenu } from '../index'

const Data: IControlMenu = {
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