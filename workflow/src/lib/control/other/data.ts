import IconAssign from '../../../assets/icons/controls/other/assign.png'
import IconSequence from '../../../assets/icons/controls/other/sequence.png'
import IconWait from '../../../assets/icons/controls/other/wait.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    OtherAssign: {
        icon: IconAssign,
        title: 'Assign',
        tooltip: 'Sets System.Activities.Argument values from within a workflow.'
    },
    OtherSequence: {
        icon: IconSequence,
        title: 'Sequence',
        tooltip: 'Executes a set of child activities according to a single, defined ordering.'
    },
    OtherWait: {
        icon: IconWait,
        title: 'Wait',
        tooltip: 'Waits for the specified time.'
    }
}

export default Data