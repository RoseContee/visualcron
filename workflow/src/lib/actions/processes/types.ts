import { Base } from '../base'

class Processes extends Base {
    constructor(guid: string) {
        super(guid)
    }
}


interface IProcessesStartProcessProps {
    displayName?: string
    fileName?: string
    arguments?: string
    [key: string]: any
}

class ProcessesStartProcess extends Processes {
    props: IProcessesStartProcessProps
    constructor(guid: string) {
        super(guid)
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
    constructor(guid: string) {
        super(guid)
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