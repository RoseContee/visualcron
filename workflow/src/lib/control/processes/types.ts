import { Base } from '../index'
import Data from './data'
import { forceRendering } from '../../../store'

class Processes extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class StartProcess extends Processes {
    constructor(index: number) {
        super(index)
        this.data = {
            filename: '',
            argument: ''
        }
    }
    UpdateValue(which: string, value: string): void {
        super.UpdateValue(which, value)
        this.CheckError()
        forceRendering()
    }
    GetError(): string {
        return this.data.filename ? ''
                : `The 'FileName' field must be filled.`
    }
}
class CloseProcess extends Processes {
    constructor(index: number) {
        super(index)
        this.data = {
            processName: ''
        }
    }
    GetError(): string {
        return this.data.processName ? ''
            : `The 'ProcessName' field must be filled.`
    }
}

export { StartProcess, CloseProcess }