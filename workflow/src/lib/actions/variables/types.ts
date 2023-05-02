import { Base } from '../base'

class Variables extends Base {
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
        this.props = {}
    }
}


export { VariablesSetVariable }
export { type IVariablesSetVariableProps }