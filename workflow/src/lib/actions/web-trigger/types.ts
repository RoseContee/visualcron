import { Base } from '../base'

class WebMacro extends Base {
    constructor(guid: string) {
        super(guid)
        this.width = 320
    }
}


interface IWebTriggerElementAttributeChangedProps {
    displayName?: string
    [key: string]: any
}

class WebTriggerElementAttributeChanged extends WebMacro {
    props: IWebTriggerElementAttributeChangedProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


export { WebTriggerElementAttributeChanged }
export { type IWebTriggerElementAttributeChangedProps }