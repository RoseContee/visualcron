import { Base } from '../base'

class Mouse extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IMouseClickProps {
    displayName?: string
    [key: string]: any
}

class MouseClick extends Mouse {
    props: IMouseClickProps
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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