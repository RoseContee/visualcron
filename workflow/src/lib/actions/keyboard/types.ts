import { Base } from '../base'

class Keyboard extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IKeyboardKeyEventProps {
    displayName?: string
    key?: string
    status?: string
    [key: string]: any
}

class KeyboardKeyEvent extends Keyboard {
    props: IKeyboardKeyEventProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IKeyboardPressKeyProps {
    displayName?: string
    keys?: string
    isCombination?: boolean
    [key: string]: any
}

class KeyboardPressKey extends Keyboard {
    props: IKeyboardPressKeyProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


export { KeyboardKeyEvent, KeyboardPressKey }
export {
    type IKeyboardKeyEventProps, type IKeyboardPressKeyProps
}