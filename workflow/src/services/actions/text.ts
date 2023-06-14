import Action from './_action'
import { ITextSendTextProps } from '../../types'


class Text extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class TextSendText extends Text {
    props: ITextSendTextProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

export { TextSendText }