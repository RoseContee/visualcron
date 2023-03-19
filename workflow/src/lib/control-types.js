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
    constructor(index) {
        this.data = this.parent = null
        this.index = index || 0
        this.collapsed = this.error = false
        this.errorChild = 0
    }
    UpdateTitle(title) {
        this.title = title
    }
    ToggleCollapse() {
        this.collapsed = !this.collapsed
    }
    AddActivityInBlockArea(where, control, oldActivity) {
        let newActivity = control
        if (oldActivity) {
            newActivity = new Sequence()
            if (!where) {
                newActivity.AddActivity(0, control)
                newActivity.AddActivity(1, oldActivity)
            } else {
                newActivity.AddActivity(0, oldActivity)
                newActivity.AddActivity(1, control)
            }
        }
        newActivity.parent = this
        this.CheckError(newActivity)
        return newActivity
    }
    CheckError(control) {
        const type = control.constructor.name
        if (type === 'TryCatch') {
            if (!control.data.finally && !control.data.catches.length) {
                control.SetError(`Catch or Finally excepted for TryCatch activity '${control.title}'.`)
            }
        } else if (type === 'Rethrow') {
            control.SetError(`Rethrow activity '${control.title}' must be the child of a Catch handler of a TryCatch activity.`)
        } else if (type === 'Throw') {
            control.SetError(`Value for a required activity argument 'Exception' was not supplied.`)
        } else if (type === 'Label') {
            if (control.parent.constructor.name !== 'Flow') {
                control.SetError('GotoLabel has to be inside a Flow action.')
            }
        } else if (type === 'GoTo') {
            if (control.parent.constructor.name !== 'Flow') {
                control.SetError('GoTo has to be inside a Flow action.')
            }
        } else if (type === 'EndLoop') {
            control.SetError('EndLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.')
        } else if (type === 'ContinueLoop') {
            control.SetError('ContinueLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.')
        }
    }
    SetError(error) {
        this.error = error
        let control = this
        while ((control = control.parent)) {
            if (error) control.errorChild++
            else control.errorChild--
        }
    }
}
class If extends Base {
    constructor(index) {
        super(index)
        this.icon = IconIf
        this.title = 'If (simple)'
        this.tooltip = 'Check the condition and perform certain actions based on the result of the condition. If the specified condition is true, then executes the left action sequence. Otherwise, executes the right action sequence.'
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            then: null,
            else: null,
            UpdateValue: (...args) => this.UpdateValue(...args),
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    UpdateValue(which, value) {
        this.data[which] = value
    }
    AddActivity(which, where, control) {
        this.data[which] = this.AddActivityInBlockArea(where, control, this.data[which])
    }
}
class Switch extends Base {
    constructor(index) {
        super(index)
        this.icon = IconSwitch
        this.title = 'Switch'
        this.tooltip = 'Selects one choice from a number of activities to execute, based on the value.'
        this.data = {
            expression: '"value"',
            default: null,
            cases: [],
            UpdateExpression: (...args) => this.UpdateExpression(...args),
            AddNewCase: (...args) => this.AddNewCase(...args),
            UpdateCaseValue: (...args) => this.UpdateCaseValue(...args),
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    UpdateExpression(value) {
        this.data.expression = value
    }
    AddNewCase(value) {
        this.data.cases.push({
            value: value,
            activity: null
        })
    }
    UpdateCaseValue(index, value) {
        this.data.cases[index].value = value
    }
    AddActivity(which, where, control) {
        const activity = !which ? this.data.default
                        : this.data.cases[which - 1].activity,
            newActivity = this.AddActivityInBlockArea(where, control, activity)
        if (!which) this.data.default = newActivity
        else this.data.cases[which - 1].activity = newActivity
    }
}
class TryCatch extends Base {
    constructor(index) {
        super(index)
        this.icon = IconTryCatch
        this.title = 'Try Catch'
        this.tooltip = 'Contains activities to be executed by the workflow runtime in an execution handling block.'
        this.data = {
            try: null,
            catches: [],
            finally: null,
            AddNewCatch: (...args) => this.AddNewCatch(...args),
            UpdateExceptionName: (...args) => this.UpdateExceptionName(...args),
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    AddNewCatch(exception) {
        this.data.catches.push({
            exception: exception,
            name: 'exception',
            activity: null
        })
    }
    UpdateExceptionName(index, name) {
        this.data.catches[index].name = name
    }
    AddActivity(which, where, control) {
        const activity = !which ? this.data.try
                        : which === this.data.catches.length + 1 ? this.data.finally
                        : this.data.catches[which - 1].activity,
            newActivity = this.AddActivityInBlockArea(where, control, activity)
        if (which && !this.data.finally && !this.data.catches.length) {
            this.SetError(false)
        }
        if (!which) this.data.try = newActivity
        else if (which === this.data.catches.length + 1) this.data.finally = newActivity
        else this.data.catches[which - 1].activity = newActivity
    }
}
class Rethrow extends Base {
    constructor(index) {
        super(index)
        this.icon = IconRethrow
        this.title = 'Rethrow'
        this.tooltip = 'Throws a previously thrown exception from within a System.Activities.Statements.Catch activity.'
        this.data = false
    }
}
class Throw extends Base {
    constructor(index) {
        super(index)
        this.icon = IconThrow
        this.title = 'Throw'
        this.tooltip = 'Throws an exception.'
        this.data = false
    }
}
class While extends Base {
    constructor(index) {
        super(index)
        this.icon = IconWhile
        this.title = 'While'
        this.tooltip = 'Executes the body while the specified condition is true.'
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            body: null,
            UpdateValue: (...args) => this.UpdateValue(...args),
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    UpdateValue(which, value) {
        this.data[which] = value
    }
    AddActivity(where, control) {
        this.data.body = this.AddActivityInBlockArea(where, control, this.data.body)
    }
}
class DoWhile extends Base {
    constructor(index) {
        super(index)
        this.icon = IconDoWhile
        this.title = 'Do While'
        this.tooltip = 'Executes the body while the specified condition is true. The body will be executed at least once.'
        this.data = {
            body: null,
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            AddActivity: (...args) => this.AddActivity(...args),
            UpdateValue: (...args) => this.UpdateValue(...args)
        }
    }
    AddActivity(where, control) {
        this.data.body = this.AddActivityInBlockArea(where, control, this.data.body)
    }
    UpdateValue(which, value) {
        this.data[which] = value
    }
}
class For extends Base {
    constructor(index) {
        super(index)
        this.icon = IconFor
        this.title = 'For'
        this.tooltip = 'Executes the body for the specified number of times.'
        this.data = {
            x: 1,
            y: 3,
            step: 1,
            body: null,
            UpdateValue: (...args) => this.UpdateValue(...args),
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    UpdateValue(which, value) {
        this.data[which] = value
    }
    AddActivity(where, control) {
        this.data.body = this.AddActivityInBlockArea(where, control, this.data.body)
    }
}
class ForEach extends Base {
    constructor(index) {
        super(index)
        this.icon = IconForEach
        this.title = 'For Each'
        this.tooltip = 'Executes the body for each line in the specified lines of string.'
        this.data = {
            x: '',
            column: 0,
            fieldSeparator: 'Tab',
            textQualifier: '',
            lineBreak: 'CrLf',
            startRow: 1,
            body: null,
            UpdateValue: (...args) => this.UpdateValue(...args),
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    UpdateValue(which, value) {
        this.data[which] = value
    }
    AddActivity(where, control) {
        this.data.body = this.AddActivityInBlockArea(where, control, this.data.body)
    }
}
class Flow extends Base {
    constructor(index) {
        super(index)
        this.icon = IconFlow
        this.title = 'Flow'
        this.tooltip = 'Executes the specified action sequece with support goto features.'
        this.data = {
            activities: [],
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    AddActivity(index, control) {
        control.parent = this
        this.CheckError(control)
        this.data.activities.splice(index, 0, control)
    }
}
class Label extends Base {
    constructor(index) {
        super(index)
        this.icon = IconLabel
        this.title = 'Label'
        this.tooltip = 'Label for Goto action.'
    }
}
class GoTo extends Base {
    constructor(index) {
        super(index)
        this.icon = IconGoTo
        this.title = 'Go To'
        this.tooltip = 'Goto the specified label.'
        this.data = {
            label: null
        }
    }
}
class EndLoop extends Base {
    constructor(index) {
        super(index)
        this.icon = IconEndLoop
        this.title = 'End Loop'
        this.tooltip = 'Break the loop.'
    }
}
class ContinueLoop extends Base {
    constructor(index) {
        super(index)
        this.icon = IconContinueLoop
        this.title = 'Continue Loop'
        this.tooltip = 'Continue the loop.'
    }
}
class Assign extends Base {
    constructor(index) {
        super(index)
        this.icon = IconAssign
        this.title = 'Assign'
        this.tooltip = 'Sets System.Activities.Argument values from within a workflow.'
        this.data = {
            to: '',
            expression: '',
            UpdateValue: (...args) => this.UpdateValue(...args)
        }
    }
    UpdateValue(which, value) {
        this.data[which] = value
    }
}
class Sequence extends Base {
    constructor(index) {
        super(index)
        this.icon = IconSequence
        this.title = 'Sequence'
        this.tooltip = 'Executes a set of child activities according to a single, defined ordering.'
        this.data = {
            activities: [],
            AddActivity: (...args) => this.AddActivity(...args)
        }
    }
    AddActivity(index, control) {
        let activity = control
        if (['Label', 'GoTo'].includes(control.constructor.name)) {
            activity = new Flow()
            activity.AddActivity(0, control)
        }
        activity.parent = this
        this.CheckError(activity)
        this.data.activities.splice(index, 0, activity)
    }
}
class Wait extends Base {
    constructor(index) {
        super(index)
        this.icon = IconWait
        this.title = 'Wait'
        this.tooltip = 'Waits for the specified time.'
        this.data = {
            hours: 0,
            minutes: 0,
            seconds: 0,
            milliseconds: 0,
            UpdateValue: (...args) => this.UpdateValue(...args)
        }
    }
    UpdateValue(which, value) {
        this.data[which] = value
    }
}

const ControlTypes = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
}
export default ControlTypes