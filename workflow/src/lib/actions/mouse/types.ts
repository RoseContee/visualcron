import { Base } from '../base'

class Mouse extends Base {
    constructor(guid: string) {
        super(guid)
        this.width = 320
    }
}


interface IMouseClickProps {
    displayName?: string
    [key: string]: any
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


interface IMouseDoubleClickProps {
    displayName?: string
    [key: string]: any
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


interface IMouseMouseMoveProps {
    displayName?: string
    [key: string]: any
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


interface IMouseMouseKeyProps {
    displayName?: string
    mouseButton?: string
    status?: string
    [key: string]: any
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
export {
    type IMouseClickProps, type IMouseDoubleClickProps, type IMouseMouseMoveProps,
    type IMouseMouseKeyProps
}