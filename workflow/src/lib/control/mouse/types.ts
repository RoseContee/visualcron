import { Base } from '../index'
import Data from './data'

class Mouse extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class Click extends Mouse {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class DoubleClick extends Mouse {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class MouseMove extends Mouse {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class MouseKey extends Mouse {
    constructor(index: number) {
        super(index)
        this.data = {
            key: 'Left',
            status: 'Down'
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

export { Click, DoubleClick, MouseMove, MouseKey }