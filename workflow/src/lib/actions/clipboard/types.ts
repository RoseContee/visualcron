import { Base } from '../base'

class Clipboard extends Base {
    constructor(index: number) {
        super(index)
    }
}


interface IClipboardSetClipboardProps {
    displayName?: string
    value?: string
    [key: string]: any
}

class ClipboardSetClipboard extends Clipboard {
    props: IClipboardSetClipboardProps
    constructor(index: number) {
        super(index)
        this.props = {}
    }
}


interface IClipboardGetClipboardProps {
    displayName?: string
    variableType?: string
    variableName?: string
    [key: string]: any
}

class ClipboardGetClipboard extends Clipboard {
    props: IClipboardGetClipboardProps
    constructor(index: number) {
        super(index)
        this.props = {}
    }
}


interface IClipboardClearClipboardProps {
    displayName?: string
    [key: string]: any
}

class ClipboardClearClipboard extends Clipboard {
    props: IClipboardClearClipboardProps
    constructor(index: number) {
        super(index)
        this.emptyBody = true
        this.props = {}
    }
}


export { ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard }
export {
    type IClipboardSetClipboardProps, type IClipboardGetClipboardProps,
    type IClipboardClearClipboardProps
}