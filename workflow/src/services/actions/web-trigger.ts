import Action from './_action'
import { IWebTriggerElementAttributeChangedProps } from '../../types'


class WebMacro extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class WebTriggerElementAttributeChanged extends WebMacro {
    props: IWebTriggerElementAttributeChangedProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

export { WebTriggerElementAttributeChanged }