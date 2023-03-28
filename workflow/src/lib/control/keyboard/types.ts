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
class KeyboardKeyEvent extends Keyboard {
    constructor(index: number) {
        super(index)
        this.data = {
            key: 'None',
            status: 'Down'
        }
    }
}
class KeyboardPressKey extends Keyboard {
    constructor(index: number) {
        super(index)
        this.data = {
            keys: '',
            conbination: false
        }
    }
}

export { KeyboardKeyEvent, KeyboardPressKey }