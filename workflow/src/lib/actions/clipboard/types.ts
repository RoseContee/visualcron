import { Base } from '../base'
import Data from './data'

class Clipboard extends Base {
    constructor(index: number) {
        super(index)
    }
}


interface IClipboardSetClipboardProperties {
    displayName: string,
    value: string
}

class ClipboardSetClipboard extends Clipboard {
    properties: IClipboardSetClipboardProperties
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.properties = {
            displayName: data!.title,
            value: ''
        }
    }
}


interface IClipboardGetClipboardProperties {
    displayName: string,
    variableType: string,
    variableName: string
}

class ClipboardGetClipboard extends Clipboard {
    properties: IClipboardGetClipboardProperties
    constructor(index: number) {
        super(index)
        this.properties = {
            displayName: '',
            variableType: 'User',
            variableName: ''
        }
    }
}


type IClipboardClearClipboardProperties = {
    displayName: string
}

class ClipboardClearClipboard extends Clipboard {
    properties: IClipboardClearClipboardProperties
    constructor(index: number) {
        super(index)
        this.properties = {
            displayName: ''
        }
    }
}


export { ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard }
export {
    type IClipboardSetClipboardProperties, type IClipboardGetClipboardProperties,
    type IClipboardClearClipboardProperties
}