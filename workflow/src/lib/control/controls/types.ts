import { Base } from '../base'
import Data from './data'

class Controls extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class ControlsInvoke extends Controls {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class ControlsSetValue extends Controls {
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
class ControlsGetValue extends Controls {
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
class ControlsSelectionState extends Controls {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class ControlsExpandCollapse extends Controls {
    constructor(index: number) {
        super(index)
        this.title = 'Set Expand or Collpase'
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class ControlsSetFocus extends Controls {
    constructor(index: number) {
        super(index)
        this.width = undefined
    }
}

export {
    ControlsInvoke, ControlsSetValue, ControlsGetValue, ControlsSelectionState, ControlsExpandCollapse, ControlsSetFocus
}