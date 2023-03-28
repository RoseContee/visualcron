import { Base } from '../index'
import Data from './data'

class ExcelMacros extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class RunMacro extends ExcelMacros {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}

export { RunMacro }