import { Base } from '../base'
import Data from './data'

class Keyboard extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IKeyboardKeyEventData {
    key: string,
    status: string
}
type IKeyboardKeyEventValueField = 'key' | 'status'

class KeyboardKeyEvent extends Keyboard {
    data: IKeyboardKeyEventData
    constructor(index: number) {
        super(index)
        this.data = {
            key: 'None',
            status: 'Down'
        }
    }
}


interface IKeyboardPressKeyData {
    keys: string,
    conbination: boolean
}
type IKeyboardPressKeyValueField = 'keys' | 'conbination'

class KeyboardPressKey extends Keyboard {
    data: IKeyboardPressKeyData
    constructor(index: number) {
        super(index)
        this.data = {
            keys: '',
            conbination: false
        }
    }
}


export { KeyboardKeyEvent, KeyboardPressKey }
export {
    type IKeyboardKeyEventData, type IKeyboardPressKeyData
}
export {
    type IKeyboardKeyEventValueField, type IKeyboardPressKeyValueField
}