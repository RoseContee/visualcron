import { Base } from '../base'

class Clipboard extends Base {
    constructor(activityId: string) {
        super(activityId)
    }
}


interface IClipboardSetClipboardProps {
    displayName?: string
    value?: string
    [key: string]: any
}

class ClipboardSetClipboard extends Clipboard {
    props: IClipboardSetClipboardProps
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IClipboardClearClipboardProps {
    displayName?: string
    [key: string]: any
}

class ClipboardClearClipboard extends Clipboard {
    props: IClipboardClearClipboardProps
    constructor(activityId: string) {
        super(activityId)
        this.emptyBody = true
        this.props = {}
    }
}


export { ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard }
export {
    type IClipboardSetClipboardProps, type IClipboardGetClipboardProps,
    type IClipboardClearClipboardProps
}