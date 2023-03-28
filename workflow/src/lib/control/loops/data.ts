import IconWhile from '../../../assets/icons/controls/loops/while.png'
import IconDoWhile from '../../../assets/icons/controls/loops/do-while.png'
import IconFor from '../../../assets/icons/controls/loops/for.png'
import IconForEach from '../../../assets/icons/controls/loops/for-each.png'
import IconFlow from '../../../assets/icons/controls/loops/flow.png'
import IconLabel from '../../../assets/icons/controls/loops/label.png'
import IconGoTo from '../../../assets/icons/controls/loops/go-to.png'
import IconEndLoop from '../../../assets/icons/controls/loops/end-loop.png'
import IconContinueLoop from '../../../assets/icons/controls/loops/continue-loop.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    LoopsWhile: {
        icon: IconWhile,
        title: 'While',
        tooltip: 'Executes the body while the specified condition is true.'
    },
    LoopsDoWhile: {
        icon: IconDoWhile,
        title: 'Do While',
        tooltip: 'Executes the body while the specified condition is true. The body will be executed at least once.'
    },
    LoopsFor: {
        icon: IconFor,
        title: 'For',
        tooltip: 'Executes the body for the specified number of times.'
    },
    LoopsForEach: {
        icon: IconForEach,
        title: 'For Each',
        tooltip: 'Executes the body for each line in the specified lines of string.'
    },
    LoopsFlow: {
        icon: IconFlow,
        title: 'Flow',
        tooltip: 'Executes the specified action sequece with support goto features.'
    },
    LoopsLabel: {
        icon: IconLabel,
        title: 'Label',
        tooltip: 'Label for Goto action.'
    },
    LoopsGoTo: {
        icon: IconGoTo,
        title: 'Go To',
        tooltip: 'Goto the specified label.'
    },
    LoopsEndLoop: {
        icon: IconEndLoop,
        title: 'End Loop',
        tooltip: 'Break the loop.'
    },
    LoopsContinueLoop: {
        icon: IconContinueLoop,
        title: 'Continue Loop',
        tooltip: 'Continue the loop.'
    }
}

export default Data