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

class Base {
    constructor() {
        this.collapsed = this.error = false
    }
    toggleCollapse() {
        this.collapsed = !this.collapsed
    }
    setError(error) {
        this.error = error
    }
}
class If extends Base {
    constructor() {
        super()
        this.title = 'If (simple)'
        this.icon = IconIf
        this.leftOp = this.operator =
        this.rightOp = this.type =
        this.then = this.else = null
    }
    updateValue(which, op) {
        this[which] = op
    }
    AddActivity(which, control) {
        this[which] = control
    }
}
class Switch extends Base {
    constructor() {
        super()
        this.title = 'Switch'
        this.icon = IconSwitch
        this.width = 450
        this.expression = null
        this.default = null
        this.cases = []
    }
    AddNewCase(value) {
        this.cases.push({
            value: value,
            activity: null
        })
    }
    UpdateCaseValue(index, value) {
        this.cases[index].value = value
    }
}
class TryCatch extends Base {
    constructor() {
        super()
        this.title = 'Try Catch'
        this.icon = IconTryCatch
        this.width = 400
        this.try = null
        this.catches = []
        this.finally = null
    }
    AddNewCatch(exception) {
        this.catches.push({
            exception: exception,
            name: 'exception',
            activity: new Sequence()
        })
    }
    UpdateCatchName(index, name) {
        this.catches[index].name = name
    }
}
class Rethrow extends Base {
    constructor() {
        super()
        this.title = 'Rethrow'
        this.icon = IconRethrow
        this.width = 200
    }
}
class Throw extends Base {
    constructor() {
        super()
        this.title = 'Throw'
        this.icon = IconThrow
        this.width = 200
    }
}
class While extends Base {
    constructor() {
        super()
        this.title = 'While'
        this.icon = IconWhile
        this.leftOp = this.operator = this.rightOp = null
        this.type = null
        this.body = new Sequence()
    }
}
class DoWhile extends Base {
    constructor() {
        super()
        this.title = 'Do While'
        this.icon = IconDoWhile
        this.leftOp = this.operator = this.rightOp = null
        this.type = null
        this.body = new Sequence()
    }
}
class For extends Base {
    constructor() {
        super()
        this.title = 'For'
        this.icon = IconFor
        this.width = 360
        this.init = this.to = this.step = null
        this.body = new Sequence()
    }
}
class ForEach extends Base {
    constructor() {
        super()
        this.title = 'For Each'
        this.icon = IconForEach
        this.width = 340
        this.x = null
        this.column = 0
        this.fieldSeparator = 'Tab'
        this.textQualifier = null
        this.lineBreak = 'CrLf'
        this.startRow = 1
        this.body = new Sequence()
    }
}
class Flow extends Base {
    constructor() {
        super()
        this.title = 'Flow'
        this.icon = IconFlow
        this.width = 320
        this.activities = []
    }
}
class Label extends Base {
    constructor(name = null) {
        super()
        this.title = 'Label'
        this.icon = IconLabel
        this.width = 200
        this.name = name
    }
}
class GoTo extends Base {
    constructor() {
        super()
        this.title = 'Go To'
        this.icon = IconGoTo
        this.width = 200
        this.label = null
    }
}
class EndLoop extends Base {
    constructor() {
        super()
        this.title = 'End Loop'
        this.icon = IconEndLoop
        this.width = 200
    }
}
class ContinueLoop extends Base {
    constructor() {
        super()
        this.title = 'Continue Loop'
        this.icon = IconContinueLoop
        this.width = 200
    }
}
class Assign extends Base {
    constructor() {
        super()
        this.title = 'Assign'
        this.icon = IconAssign
        this.width = 240
        this.var = null
        this.value = null
    }
}
class Sequence extends Base {
    constructor() {
        super()
        this.title = 'Sequence'
        this.icon = IconSequence
        this.width = 200
        this.activities = []
    }
    AddActivity(index, control) {
        this.activities.splice(index, 0, control)
    }
}
class Wait extends Base {
    constructor() {
        super()
        this.title = 'Wait'
        this.icon = IconWait
        this.width = 200
        this.hours = this.minutes = this.seconds = this.milliseconds = 0
    }
}

const ControlTypes = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
}
export default ControlTypes