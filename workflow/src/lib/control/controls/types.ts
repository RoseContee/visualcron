import { Base } from '../index'
import Data from './data'

class Controls extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class Invoke extends Controls {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class SetValue extends Controls {
    constructor(index: number) {
        super(index)
        this.data = {
            value: ''
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class GetValue extends Controls {
    constructor(index: number) {
        super(index)
        this.data = {
            variableType: 'User',
            variable: ''
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class SelectionState extends Controls {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class ExpandCollapse extends Controls {
    constructor(index: number) {
        super(index)
        this.title = 'Set Expand or Collpase'
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class SetFocus extends Controls {
}

export {
    Invoke, SetValue, GetValue, SelectionState, ExpandCollapse, SetFocus
}