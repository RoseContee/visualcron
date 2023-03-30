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


interface IControlsInvokeData {}

class ControlsInvoke extends Controls {
    data: IControlsInvokeData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IControlsSetValueData {
    value: string
}
type IControlsSetValueValueField = 'value'

class ControlsSetValue extends Controls {
    data: IControlsSetValueData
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


interface IControlsGetValueData {
    variableType: string,
    variable: string
}
type IControlsGetValueValueField = 'variableType' | 'variable'

class ControlsGetValue extends Controls {
    data: IControlsGetValueData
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


interface IControlsSelectionStateData {}

class ControlsSelectionState extends Controls {
    data: IControlsSelectionStateData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IControlsExpandCollapseData {}

class ControlsExpandCollapse extends Controls {
    data: IControlsExpandCollapseData
    constructor(index: number) {
        super(index)
        this.title = 'Set Expand or Collpase'
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


type IControlsSetFocusData = null

class ControlsSetFocus extends Controls {
    data: IControlsSetFocusData
    constructor(index: number) {
        super(index)
        this.width = undefined
        this.data = null
    }
}


export {
    ControlsInvoke, ControlsSetValue, ControlsGetValue,
    ControlsSelectionState, ControlsExpandCollapse,
    ControlsSetFocus
}
export {
    type IControlsInvokeData, type IControlsSetValueData,
    type IControlsGetValueData, type IControlsSelectionStateData,
    type IControlsExpandCollapseData, type IControlsSetFocusData
}
export {
    type IControlsSetValueValueField, type IControlsGetValueValueField
}