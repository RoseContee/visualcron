import Action from './_action'
import {
    IClipboardSetClipboardProps, IClipboardGetClipboardProps,
    IClipboardClearClipboardProps
} from '../../types'


class Clipboard extends Action {
}


class ClipboardSetClipboard extends Clipboard {
    props: IClipboardSetClipboardProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class ClipboardGetClipboard extends Clipboard {
    props: IClipboardGetClipboardProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class ClipboardClearClipboard extends Clipboard {
    props: IClipboardClearClipboardProps
    constructor(guid: string) {
        super(guid)
        this.emptyBody = true
        this.props = {}
    }
}

export { ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard }