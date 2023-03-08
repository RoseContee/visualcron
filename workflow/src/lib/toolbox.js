import IconIf from '../assets/images/icons/controls/if.png'
import IconSwitch from '../assets/images/icons/controls/switch.png'
import IconTryCatch from '../assets/images/icons/controls/try-catch.png'
import IconRethrow from '../assets/images/icons/controls/rethrow.png'
import IconThrow from '../assets/images/icons/controls/throw.png'
import IconWhile from '../assets/images/icons/controls/while.png'
import IconDoWhile from '../assets/images/icons/controls/do-while.png'
import IconFor from '../assets/images/icons/controls/for.png'
import IconForEach from '../assets/images/icons/controls/for-each.png'
import IconFlow from '../assets/images/icons/controls/flow.png'
import IconLabel from '../assets/images/icons/controls/label.png'
import IconGoTo from '../assets/images/icons/controls/go-to.png'
import IconEndLoop from '../assets/images/icons/controls/end-loop.png'
import IconContinueLoop from '../assets/images/icons/controls/continue-loop.png'
import IconAssign from '../assets/images/icons/controls/assign.png'
import IconSequence from '../assets/images/icons/controls/sequence.png'
import IconWait from '../assets/images/icons/controls/wait.png'

export default [{
    title: 'Conditions',
    tools: [{
        title: 'If (simple)',
        icon: IconIf,
        type: 'If',
    }, {
        title: 'Switch',
        icon: IconSwitch,
        type: 'Switch'
    }]
}, {
    title: 'Error handling',
    tools: [{
        title: 'Try Catch',
        icon: IconTryCatch,
        type: 'TryCatch'
    }, {
        title: 'Rethrow',
        icon: IconRethrow,
        type: 'Rethrow'
    }, {
        title: 'Throw',
        icon: IconThrow,
        type: 'Throw'
    }]
}, {
    title: 'Loops',
    tools: [{
        title: 'While',
        icon: IconWhile,
        type: 'While'
    }, {
        title: 'Do While',
        icon: IconDoWhile,
        type: 'DoWhile'
    }, {
        title: 'For',
        icon: IconFor,
        type: 'For'
    }, {
        title: 'For Each',
        icon: IconForEach,
        type: 'ForEach'
    }, {
        title: 'Flow',
        icon: IconFlow,
        type: 'Flow'
    }, {
        title: 'Label',
        icon: IconLabel,
        type: 'Label'
    }, {
        title: 'Go To',
        icon: IconGoTo,
        type: 'GoTo'
    }, {
        title: 'End Loop',
        icon: IconEndLoop,
        type: 'EndLoop'
    }, {
        title: 'Continue Loop',
        icon: IconContinueLoop,
        type: 'ContinueLoop'
    }]
}, {
    title: 'Other',
    tools: [{
        title: 'Assign',
        icon: IconAssign,
        type: 'Assign'
    }, {
        title: 'Sequence',
        icon: IconSequence,
        type: 'Sequence'
    }, {
        title: 'Wait',
        icon: IconWait,
        type: 'Wait'
    }]
}]