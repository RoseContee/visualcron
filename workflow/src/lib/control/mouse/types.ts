import { Base } from '../base'
import Data from './data'

class Mouse extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class MouseClick extends Mouse {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class MouseDoubleClick extends Mouse {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class MouseMouseMove extends Mouse {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class MouseMouseKey extends Mouse {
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

export {
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey
}