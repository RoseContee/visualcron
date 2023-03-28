import { Base } from '../base'
import Data from './data'

class Text extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class TextSendText extends Text {
    constructor(index: number) {
        super(index)
        this.data = {
            text: ''
        }
    }
}

export { TextSendText }