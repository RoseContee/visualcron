import { Base } from '../index'
import Data from './data'

class Variables extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class SetVariable extends Variables {
    constructor(index: number) {
        super(index)
        this.data = {
            variable: '',
            value: ''
        }
    }
}

export { SetVariable }