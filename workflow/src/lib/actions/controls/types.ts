import { Base } from '../base'

class Controls extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IControlsInvokeProps {
    displayName?: string
    [key: string]: any
}

class ControlsInvoke extends Controls {
    props: IControlsInvokeProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IControlsSetValueProps {
    displayName?: string
    value?: string
    [key: string]: any
}

class ControlsSetValue extends Controls {
    props: IControlsSetValueProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IControlsGetValueProps {
    displayName?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}

class ControlsGetValue extends Controls {
    props: IControlsGetValueProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IControlsSelectionStateProps {
    displayName?: string
    [key: string]: any
}

class ControlsSelectionState extends Controls {
    props: IControlsSelectionStateProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IControlsExpandCollapseProps {
    displayName?: string
    [key: string]: any
}

class ControlsExpandCollapse extends Controls {
    props: IControlsExpandCollapseProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IControlsSetFocusProps {
    displayName?: string
    [key: string]: any
}

class ControlsSetFocus extends Controls {
    props: IControlsSetFocusProps
    constructor(activityId: string) {
        super(activityId)
        delete this.width
        this.emptyBody = true
        this.props = {}
    }
}


export {
    ControlsInvoke, ControlsSetValue, ControlsGetValue,
    ControlsSelectionState, ControlsExpandCollapse,
    ControlsSetFocus
}
export {
    type IControlsInvokeProps, type IControlsSetValueProps,
    type IControlsGetValueProps, type IControlsSelectionStateProps,
    type IControlsExpandCollapseProps, type IControlsSetFocusProps
}