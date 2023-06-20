import { IActionGroup } from '../index'

import IconWhile from '../../../assets/icons/actions/loops/while.png'
import IconDoWhile from '../../../assets/icons/actions/loops/do-while.png'
import IconFor from '../../../assets/icons/actions/loops/for.png'
import IconForEach from '../../../assets/icons/actions/loops/for-each.png'
import IconFlow from '../../../assets/icons/actions/loops/flow.png'
import IconLabel from '../../../assets/icons/actions/loops/label.png'
import IconGoTo from '../../../assets/icons/actions/loops/go-to.png'
import IconEndLoop from '../../../assets/icons/actions/loops/end-loop.png'
import IconContinueLoop from '../../../assets/icons/actions/loops/continue-loop.png'

const Menu: IActionGroup = {
    title: 'Loops',
    actions: {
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
}

export default Menu