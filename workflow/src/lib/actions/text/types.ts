import { Base } from '../base'

class Text extends Base {
    constructor(guid: string) {
        super(guid)
        this.width = 320
    }
}


interface ITextSendTextProps {
    displayName?: string
    inputText?: string
    [key: string]: any
}

class TextSendText extends Text {
    props: ITextSendTextProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


export { TextSendText }
export { type ITextSendTextProps }