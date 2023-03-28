import IconIf from '../../../assets/icons/controls/conditions/if.png'
import IconSwitch from '../../../assets/icons/controls/conditions/switch.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    ConditionsIf: {
        icon: IconIf,
        title: 'If (simple)',
        tooltip: 'Check the condition and perform certain actions based on the result of the condition. If the specified condition is true, then executes the left action sequence. Otherwise, executes the right action sequence.'
    },
    ConditionsSwitch: {
        icon: IconSwitch,
        title: 'Switch',
        tooltip: 'Selects one choice from a number of activities to execute, based on the value.'
    }
}

export default Data