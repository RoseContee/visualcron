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


interface IMouseClickData {}

class MouseClick extends Mouse {
    data: IMouseClickData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IMouseDoubleClickData {}

class MouseDoubleClick extends Mouse {
    data: IMouseDoubleClickData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IMouseMouseMoveData {}

class MouseMouseMove extends Mouse {
    data: IMouseMouseMoveData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IMouseMouseKeyData {
    key: string,
    status: string
}
type IMouseMouseKeyValueField = 'key' | 'status'

class MouseMouseKey extends Mouse {
    data: IMouseMouseKeyData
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
export {
    type IMouseClickData, type IMouseDoubleClickData, type IMouseMouseMoveData,
    type IMouseMouseKeyData
}
export {
    type IMouseMouseKeyValueField
}