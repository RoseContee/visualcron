import { IActionGroup } from '../index'

import IconAssign from '../../../assets/icons/actions/other/assign.png'
import IconSequence from '../../../assets/icons/actions/other/sequence.png'
import IconWait from '../../../assets/icons/actions/other/wait.png'

const Menu: IActionGroup = {
    title: 'Other',
    actions: {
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
}

export default Menu