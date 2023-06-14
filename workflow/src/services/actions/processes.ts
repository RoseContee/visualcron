import Action from './_action'
import {
    IProcessesStartProcessProps, IProcessesCloseProcessProps
} from '../../types'


class Processes extends Action {
}


class ProcessesStartProcess extends Processes {
    props: IProcessesStartProcessProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 260
        this.props = {}
    }
    GetError(): string {
        return this.props.fileName ? ''
                : `The 'FileName' field must be filled.`
    }
}

class ProcessesCloseProcess extends Processes {
    props: IProcessesCloseProcessProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 250
        this.props = {}
    }
    GetError(): string {
        return this.props.processName ? ''
            : `The 'ProcessName' field must be filled.`
    }
}

export { ProcessesStartProcess, ProcessesCloseProcess }