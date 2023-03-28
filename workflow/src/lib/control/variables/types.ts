import { Base } from '../base'
import Data from './data'

class Variables extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class VariablesSetVariable extends Variables {
    constructor(index: number) {
        super(index)
        this.data = {
            variable: '',
            value: ''
        }
    }
}

export { VariablesSetVariable }