import { Base } from '../base'
import Data from './data'

class Clipboard extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IClipboardSetClipboardData {
    value: string
}

class ClipboardSetClipboard extends Clipboard {
    data: IClipboardSetClipboardData
    constructor(index: number) {
        super(index)
        this.data = {
            value: ''
        }
    }
}


interface IClipboardGetClipboardData {
    variableType: string,
    variableName: string
}

class ClipboardGetClipboard extends Clipboard {
    data: IClipboardGetClipboardData
    constructor(index: number) {
        super(index)
        this.data = {
            variableType: 'User',
            variableName: ''
        }
    }
}


type IClipboardClearClipboardData = null

class ClipboardClearClipboard extends Clipboard {
    data: IClipboardClearClipboardData
    constructor(index: number) {
        super(index)
        this.data = null
    }
}


export { ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard }
export {
    type IClipboardSetClipboardData, type IClipboardGetClipboardData,
    type IClipboardClearClipboardData
}