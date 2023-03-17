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
        this.data = null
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
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            then: null,
            else: null,
            UpdateValue: this.UpdateValue,
            AddActivity: this.AddActivity
        }
    }
    UpdateValue(which, value) {
        const data = this.data || this
        data[which] = value
    }
    AddActivity(which, control) {
        const data = this.data || this
        data[which] = control
    }
}
class Switch extends Base {
    constructor() {
        super()
        this.title = 'Switch'
        this.icon = IconSwitch
        this.data = {
            expression: '"value"',
            default: null,
            cases: [],
            UpdateExpression: this.UpdateExpression,
            AddNewCase: this.AddNewCase,
            UpdateCaseValue: this.UpdateCaseValue,
            AddActivity: this.AddActivity
        }
    }
    UpdateExpression(value) {
        const data = this.data || this
        data.expression = value
    }
    AddNewCase(value) {
        const data = this.data || this
        data.cases.push({
            value: value,
            activity: null
        })
    }
    UpdateCaseValue(index, value) {
        const data = this.data || this
        data.cases[index].value = value
    }
    AddActivity(which, control) {
        const data = this.data || this
        if (!which) data.default = control
        else  data.cases[which - 1].activity = control
    }
}
class TryCatch extends Base {
    constructor() {
        super()
        this.title = 'Try Catch'
        this.icon = IconTryCatch
        this.data = {
            try: null,
            catches: [],
            finally: null,
            AddNewCatch: this.AddNewCatch,
            UpdateExceptionName: this.UpdateExceptionName,
            AddActivity: this.AddActivity
        }
    }
    AddNewCatch(exception) {
        const data = this.data || this
        data.catches.push({
            exception: exception,
            name: 'exception',
            activity: null
        })
    }
    UpdateExceptionName(index, name) {
        const data = this.data || this
        data.catches[index].name = name
    }
    AddActivity(which, control) {
        const data = this.data || this
        if (!which) data.try = control
        else if (which === data.catches.length + 1) data.finally = control
        else  data.catches[which - 1].activity = control
    }
}
class Rethrow extends Base {
    constructor() {
        super()
        this.title = 'Rethrow'
        this.icon = IconRethrow
        this.data = false
        this.error = `Rethrow activity 'Rethrow' must be the child of a Catch handler of a TryCatch activity.`
    }
}
class Throw extends Base {
    constructor() {
        super()
        this.title = 'Throw'
        this.icon = IconThrow
        this.data = false
        this.error = `Value for a required activity argument 'Exception' was not supplied.`
    }
}
class While extends Base {
    constructor() {
        super()
        this.title = 'While'
        this.icon = IconWhile
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            body: null,
            UpdateValue: this.UpdateValue,
            AddActivity: this.AddActivity
        }
    }
    UpdateValue(which, value) {
        const data = this.data || this
        data[which] = value
    }
    AddActivity(control) {
        const data = this.data || this
        data.body = control
    }
}
class DoWhile extends Base {
    constructor() {
        super()
        this.title = 'Do While'
        this.icon = IconDoWhile
        this.data = {
            body: null,
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            AddActivity: this.AddActivity,
            UpdateValue: this.UpdateValue
        }
    }
    AddActivity(control) {
        const data = this.data || this
        data.body = control
    }
    UpdateValue(which, value) {
        const data = this.data || this
        data[which] = value
    }
}
class For extends Base {
    constructor() {
        super()
        this.title = 'For'
        this.icon = IconFor
        this.data = {
            x: 1,
            y: 3,
            step: 1,
            body: null,
            UpdateValue: this.UpdateValue,
            AddActivity: this.AddActivity
        }
    }
    UpdateValue(which, value) {
        const data = this.data || this
        data[which] = value
    }
    AddActivity(control) {
        const data = this.data || this
        data.body = control
    }
}
class ForEach extends Base {
    constructor() {
        super()
        this.title = 'For Each'
        this.icon = IconForEach
        this.data = {
            x: '',
            column: 0,
            fieldSeparator: 'Tab',
            textQualifier: '',
            lineBreak: 'CrLf',
            startRow: 1,
            body: null,
            UpdateValue: this.UpdateValue,
            AddActivity: this.AddActivity
        }
    }
    UpdateValue(which, value) {
        const data = this.data || this
        data[which] = value
    }
    AddActivity(control) {
        const data = this.data || this
        data.body = control
    }
}
class Flow extends Base {
    constructor() {
        super()
        this.title = 'Flow'
        this.icon = IconFlow
        this.data = {
            activities: [],
            AddActivity: this.AddActivity
        }
    }
    AddActivity(index, control) {
        const data = this.data || this
        data.activities.splice(index, 0, control)
    }
}
class Label extends Base {
    constructor() {
        super()
        this.title = 'Label'
        this.icon = IconLabel
        this.error = 'GotoLabel has to be inside a Flow action.'
    }
}
class GoTo extends Base {
    constructor() {
        super()
        this.title = 'Go To'
        this.icon = IconGoTo
        this.data = {
            label: null
        }
        this.error = 'GoTo has to be inside a Flow action.'
    }
}
class EndLoop extends Base {
    constructor() {
        super()
        this.title = 'End Loop'
        this.icon = IconEndLoop
    }
}
class ContinueLoop extends Base {
    constructor() {
        super()
        this.title = 'Continue Loop'
        this.icon = IconContinueLoop
    }
}
class Assign extends Base {
    constructor() {
        super()
        this.title = 'Assign'
        this.icon = IconAssign
        this.data = {
            to: '',
            expression: '',
            UpdateValue: this.UpdateValue
        }
    }
    UpdateValue(which, value) {
        const data = this.data || this
        data[which] = value
    }
}
class Sequence extends Base {
    constructor() {
        super()
        this.title = 'Sequence'
        this.icon = IconSequence
        this.data = {
            activities: [],
            AddActivity: this.AddActivity
        }
    }
    AddActivity(index, control) {
        const data = this.data || this
        data.activities.splice(index, 0, control)
    }
}
class Wait extends Base {
    constructor() {
        super()
        this.title = 'Wait'
        this.icon = IconWait
        this.data = {
            hours: 0,
            minutes: 0,
            seconds: 0,
            milliseconds: 0,
            UpdateValue: this.UpdateValue
        }
    }
    UpdateValue(which, value) {
        const data = this.data || this
        data[which] = value
    }
}

const ControlTypes = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
}
export default ControlTypes