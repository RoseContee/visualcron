import Action from './_action'
import {
    IControlsInvokeProps, IControlsSetValueProps,
    IControlsGetValueProps, IControlsSelectionStateProps,
    IControlsExpandCollapseProps, IControlsSetFocusProps
} from '../../types'


class Controls extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class ControlsInvoke extends Controls {
    props: IControlsInvokeProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class ControlsSetValue extends Controls {
    props: IControlsSetValueProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class ControlsGetValue extends Controls {
    props: IControlsGetValueProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class ControlsSelectionState extends Controls {
    props: IControlsSelectionStateProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class ControlsExpandCollapse extends Controls {
    props: IControlsExpandCollapseProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

class ControlsSetFocus extends Controls {
    props: IControlsSetFocusProps
    constructor(guid: string) {
        super(guid)
        delete this.minWidth
        this.emptyBody = true
        this.props = {}
    }
}

export {
    ControlsInvoke, ControlsSetValue, ControlsGetValue,
    ControlsSelectionState, ControlsExpandCollapse,
    ControlsSetFocus
}