import { Base } from '../base'

class Processes extends Base {
    constructor(activityId: string) {
        super(activityId)
    }
}


interface IProcessesStartProcessProps {
    displayName?: string
    fileName?: string
    argument?: string
    [key: string]: any
}

class ProcessesStartProcess extends Processes {
    props: IProcessesStartProcessProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 260
        this.props = {}
    }
    GetError(): string {
        return this.props.fileName ? ''
                : `The 'FileName' field must be filled.`
    }
}


interface IProcessesCloseProcessProps {
    displayName?: string
    processName?: string
    [key: string]: any
}

class ProcessesCloseProcess extends Processes {
    props: IProcessesCloseProcessProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 250
        this.props = {}
    }
    GetError(): string {
        return this.props.processName ? ''
            : `The 'ProcessName' field must be filled.`
    }
}


export { ProcessesStartProcess, ProcessesCloseProcess }
export {
    type IProcessesStartProcessProps, type IProcessesCloseProcessProps
}