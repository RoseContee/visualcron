import { Base } from '../base'

class Variables extends Base {
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


export { VariablesSetVariable }
export { type IVariablesSetVariableProps }