import IconStartProcess from '../../../assets/icons/controls/processes/start-process.png'
import IconCloseProcess from '../../../assets/icons/controls/processes/close-process.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    ProcessesStartProcess: {
        icon: IconStartProcess,
        title: 'Start Process',
        tooltip: 'Starts the process that is sepcified by the parameter containing process start information (for example, the file name, arguments the process to start) and associates the resource with a new System.Diagnostics.Process component.'
    },
    ProcessesCloseProcess: {
        icon: IconCloseProcess,
        title: 'Close Process',
        tooltip: 'Closes the process.'
    }
}

export default Data