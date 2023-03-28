import { forceRendering } from '../../../store'
import { Base } from '../base'
import Data from './data'

class Processes extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}
class ProcessesStartProcess extends Processes {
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
class ProcessesCloseProcess extends Processes {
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

export { ProcessesStartProcess, ProcessesCloseProcess }