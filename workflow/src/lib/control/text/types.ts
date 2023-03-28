import { Base } from '../index'
import Data from './data'

class Text extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class SendText extends Text {
    constructor(index: number) {
        super(index)
        this.data = {
            text: ''
        }
    }
}

export { SendText }