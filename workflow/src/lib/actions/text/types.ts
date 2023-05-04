import { Base } from '../base'

class Text extends Base {
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
        this.props = {}
    }
}


export { TextSendText }
export { type ITextSendTextProps }