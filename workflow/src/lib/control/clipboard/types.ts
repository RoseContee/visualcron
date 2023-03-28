import { Base } from '../base'
import Data from './data'

class Clipboard extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}
class ClipboardSetClipboard extends Clipboard {
    constructor(index: number) {
        super(index)
        this.data = {
            value: ''
        }
    }
}
class ClipboardGetClipboard extends Clipboard {
    constructor(index: number) {
        super(index)
        this.data = {
            variableType: 'User',
            variable: ''
        }
    }
}
class ClipboardClearClipboard extends Clipboard {
}

export { ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard }