import { IActionGroup } from '../index'

import IconKeyEvent from '../../../assets/icons/actions/keyboard/key-event.png'
import IconPressKey from '../../../assets/icons/actions/keyboard/press-key.png'

const Menu: IActionGroup = {
    title: 'Keyboard',
    actions: {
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
}

export default Menu