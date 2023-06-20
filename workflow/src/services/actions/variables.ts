import Action from './_action'
import { IVariablesSetVariableProps } from '../../types'


class Variables extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}

class VariablesSetVariable extends Variables {
    props: IVariablesSetVariableProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

export { VariablesSetVariable }