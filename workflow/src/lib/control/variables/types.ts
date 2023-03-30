import { Base } from '../base'
import Data from './data'

class Variables extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IVariablesSetVariableData {
    variable: string,
    value: string
}
type IVariablesSetVariableValueField = 'variable' | 'value'

class VariablesSetVariable extends Variables {
    data: IVariablesSetVariableData
    constructor(index: number) {
        super(index)
        this.data = {
            variable: '',
            value: ''
        }
    }
}


export { VariablesSetVariable }
export { type IVariablesSetVariableData }
export { type IVariablesSetVariableValueField }