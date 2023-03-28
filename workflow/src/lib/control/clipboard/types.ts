import { Base } from '../index'
import Data from './data'

class Clipboard extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class SetClipboard extends Clipboard {
    constructor(index: number) {
        super(index)
        this.data = {
            value: ''
        }
    }
}
class GetClipboard extends Clipboard {
    constructor(index: number) {
        super(index)
        this.data = {
            variableType: 'User',
            variable: ''
        }
    }
}
class ClearClipboard extends Clipboard {
}

export { SetClipboard, GetClipboard, ClearClipboard }