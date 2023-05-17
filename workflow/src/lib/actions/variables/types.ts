import { Base } from '../base'

class Variables extends Base {
    constructor(guid: string) {
        super(guid)
        this.width = 320
    }
}


interface IVariablesSetVariableProps {
    displayName?: string
    variable?: string
    value?: string
    [key: string]: any
}

class VariablesSetVariable extends Variables {
    props: IVariablesSetVariableProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


export { VariablesSetVariable }
export { type IVariablesSetVariableProps }