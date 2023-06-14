import Action from './_action'
import {
    IMouseClickProps, IMouseDoubleClickProps, IMouseMouseMoveProps,
    IMouseMouseKeyProps
} from '../../types'


class Mouse extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class MouseClick extends Mouse {
    props: IMouseClickProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class MouseDoubleClick extends Mouse {
    props: IMouseDoubleClickProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class MouseMouseMove extends Mouse {
    props: IMouseMouseMoveProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class MouseMouseKey extends Mouse {
    props: IMouseMouseKeyProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

export {
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey
}