import IconStartProcess from '../../../assets/icons/actions/processes/start-process.png'
import IconCloseProcess from '../../../assets/icons/actions/processes/close-process.png'

import { IActionMenu } from '../index'

const Data: IActionMenu = {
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