import IconWhile from '../../../assets/icons/controls/loops/while.png'
import IconDoWhile from '../../../assets/icons/controls/loops/do-while.png'
import IconFor from '../../../assets/icons/controls/loops/for.png'
import IconForEach from '../../../assets/icons/controls/loops/for-each.png'
import IconFlow from '../../../assets/icons/controls/loops/flow.png'
import IconLabel from '../../../assets/icons/controls/loops/label.png'
import IconGoTo from '../../../assets/icons/controls/loops/go-to.png'
import IconEndLoop from '../../../assets/icons/controls/loops/end-loop.png'
import IconContinueLoop from '../../../assets/icons/controls/loops/continue-loop.png'

const Data = {
    While: {
        icon: IconWhile,
        title: 'While',
        tooltip: 'Executes the body while the specified condition is true.'
    },
    DoWhile: {
        icon: IconDoWhile,
        title: 'Do While',
        tooltip: 'Executes the body while the specified condition is true. The body will be executed at least once.'
    },
    For: {
        icon: IconFor,
        title: 'For',
        tooltip: 'Executes the body for the specified number of times.'
    },
    ForEach: {
        icon: IconForEach,
        title: 'For Each',
        tooltip: 'Executes the body for each line in the specified lines of string.'
    },
    Flow: {
        icon: IconFlow,
        title: 'Flow',
        tooltip: 'Executes the specified action sequece with support goto features.'
    },
    Label: {
        icon: IconLabel,
        title: 'Label',
        tooltip: 'Label for Goto action.'
    },
    GoTo: {
        icon: IconGoTo,
        title: 'Go To',
        tooltip: 'Goto the specified label.'
    },
    EndLoop: {
        icon: IconEndLoop,
        title: 'End Loop',
        tooltip: 'Break the loop.'
    },
    ContinueLoop: {
        icon: IconContinueLoop,
        title: 'Continue Loop',
        tooltip: 'Continue the loop.'
    }
}

export default Data