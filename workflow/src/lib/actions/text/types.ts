import { Base } from '../base'

class Text extends Base {
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


export { TextSendText }
export { type ITextSendTextProps }