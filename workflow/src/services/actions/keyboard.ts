import Action from './_action'
import {
    IKeyboardKeyEventProps, IKeyboardPressKeyProps
} from '../../types'



class Keyboard extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class KeyboardKeyEvent extends Keyboard {
    props: IKeyboardKeyEventProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class KeyboardPressKey extends Keyboard {
    props: IKeyboardPressKeyProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

export { KeyboardKeyEvent, KeyboardPressKey }