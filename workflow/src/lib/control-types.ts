import { forceRendering } from '../store'
import { newControl } from './utils'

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

export class Base {
    [key: string]: any,
    constructor(index: number) {
        this.data = this.parent = null
        this.index = index || 0
        this.collapsed = this.error = false
        this.errorChild = 0
    }
    GetRoot() {
        if (!this.parent) return this
        return this.parent.GetRoot()
    }
    UpdateTitle(title: string) {
        this.title = title
    }
    ToggleCollapse() {
        this.collapsed = !this.collapsed
    }
    AddNewActivity(which: string | number | null, control: Base, where?: number, oldActivity?: Base | null) {
        //Old Parent
        this.RemoveActivity(control, false)
        //Old Parent

        let newActivity = control
        if (oldActivity) {
            newActivity = newControl('Sequence')
            oldActivity.parent = newActivity
            control.parent = newActivity
            if (where) newActivity.data.activities.push(oldActivity, control)
            else newActivity.data.activities.push(control, oldActivity)
            newActivity.errorChild = oldActivity.errorChild + (oldActivity.error ? 1 : 0)
        } else if (this.constructor.name === 'Sequence'
            && ['Label', 'GoTo'].includes(control.constructor.name)
        ) {
            newActivity = newControl('Flow')
            control.parent = newActivity
            newActivity.data.activities.push(control)
        }
        newActivity.parent = this
        const type = this.constructor.name
        if (type === 'If' && typeof which === 'string') {
            this.data[which] = newActivity
        } else if (type === 'Switch' && typeof which === 'number') {
            if (!which) this.data.default = newActivity
            else {
                this.data.cases = this.data.cases.map((el: {value: string, activity: Base | null}, index: number) => {
                    if (index === which - 1) el.activity = newActivity
                    return el
                })
            }
        } else if (type === 'TryCatch' && typeof which === 'number') {
            if (!which) this.data.try = newActivity
            else if (which === this.data.catches.length + 1) this.data.finally = newActivity
            else {
                this.data.catches = this.data.catches.map((el: {exception: string, name: string, activity: Base | null}, index: number) => {
                    if (index === which - 1) el.activity = newActivity
                    return el
                })
            }
        } else if (['While', 'DoWhile', 'For', 'ForEach'].includes(type)) {
            this.data.body = newActivity
        } else if (['Flow', 'Sequence'].includes(type)) {
            this.data.activities.splice(which, 0, newActivity)
            this.data.activities = Array.from(this.data.activities)
        }

        //New Parent
        this.AdjustParentError(control.parent, control.errorChild)
        this.CheckError(control.parent)
        this.CheckError(control)
        //New Parent

        forceRendering()
    }
    RemoveActivity(control: Base, needRendering: boolean = true) {
        const {parent, index} = control
        if (!parent) return

        this.AdjustParentError(parent, -(control.errorChild + (control.error ? 1 : 0)))
        this.CheckError(parent)

        const type = parent.constructor.name, data = parent.data
        if (type === 'If') {
            if (data.then && data.then.index === index) data.then = null
            else if (data.else && data.else.index === index) data.else = null
        } else if (type === 'Switch') {
            if (data.default && data.default.index === index) data.default = null
            else {
                data.cases = data.cases.map((el: {value: string, activity: Base | null}) => {
                    if (el.activity && el.activity.index === index) el.activity = null
                    return el
                })
            }
        } else if (type === 'TryCatch') {
            if (data.try && data.try.index === index) data.try = null
            else if (data.finally && data.finally.index === index) data.finally = null
            else {
                data.catches = data.catches.map((el: {exception: string, name: string, activity: Base | null}) => {
                    if (el.activity && el.activity.index === index) el.activity = null
                    return el
                })
            }
        } else if (['While', 'DoWhile', 'For', 'ForEach'].includes(type)) {
            if (data.body && data.body.index === index) data.body = null
        } else if (['Flow', 'Sequence'].includes(type)) {
            data.activities = data.activities.filter((el: Base) => el.index !== index)
        } else if (
            [
                'Throw', 'Rethrow', 'Label', 'GoTo', 'EndLoop', 'ContinueLoop', 'Assign', 'Wait'
            ].includes(type)
        ) {
        }

        if (needRendering) forceRendering()
    }
    SearchActivity(index: number) {
        if (this.index === index) return this
        const type = this.constructor.name, data = this.data
        let control, i
        if (type === 'If') {
            if (data.then && (control = data.then.SearchActivity(index))) return control
            else if (data.else && (control = data.else.SearchActivity(index))) return control
        } else if (type === 'Switch') {
            if (data.default && (control = data.default.SearchActivity(index))) return control
            else {
                for (i = 0; i < data.cases.length; i++) {
                    control = data.cases[i].activity
                    if (control && (control = control.SearchActivity(index))) {
                        return control
                    }
                }
            }
        } else if (type === 'TryCatch') {
            if (data.try && (control = data.try.SearchActivity(index))) return control
            else if (data.finally && (control = data.finally.SearchActivity(index))) return control
            else {
                for (i = 0; i < data.catches.length; i++) {
                    control = data.catches[i].activity
                    if (control && (control = control.SearchActivity(index))) {
                        return control
                    }
                }
            }
        } else if (['While', 'DoWhile', 'For', 'ForEach'].includes(type)) {
            if (data.body && (control = data.body.SearchActivity(index))) return control
        } else if (['Flow', 'Sequence'].includes(type)) {
            for (i = 0; i < data.activities.length; i++) {
                if ((control = data.activities[i].SearchActivity(index))) {
                    return control
                }
            }
        } else if (
            [
                'Throw', 'Rethrow', 'Label', 'GoTo', 'EndLoop', 'ContinueLoop', 'Assign', 'Wait'
            ].includes(type)
        ) {
        }
        return null
    }
    CheckError(control: Base) {
        if (!control) return
        const type = control.constructor.name, oldError = control.error
        let node = control.parent
        if (type === 'TryCatch') {
            control.error = (control.data.finally || control.data.catches.length) ? false
                    : `Catch or Finally excepted for TryCatch activity '${control.title}'.`
        } else if (type === 'Rethrow') {
            let error = true
            while (node && node.constructor.name !== 'TryCatch') {
                node = node.parent
            }
            if (node) {
                for (let i = 0; i < node.data.catches.length; i++) {
                    if (node.data.catches[i].activity
                        && node.data.catches[i].activity.SearchActivity(control.index)
                    ) {
                        error = false
                        break
                    }
                }
            }
            control.error = !error ? false
                    : `Rethrow activity '${control.title}' must be the child of a Catch handler of a TryCatch activity.`
        } else if (type === 'Throw') {
            control.error = `Value for a required activity argument 'Exception' was not supplied.`
        } else if (type === 'Label') {
            while (node && node.constructor.name !== 'Flow') {
                node = node.parent
            }
            control.error = node ? false
                    : 'GotoLabel has to be inside a Flow action.'
        } else if (type === 'GoTo') {
            while (node && node.constructor.name !== 'Flow') {
                node = node.parent
            }
            control.error = node ? false
                    : 'GoTo has to be inside a Flow action.'
        } else if (type === 'EndLoop') {
            while (node && !['While', 'DoWhile', 'For', 'ForEach', 'GetFiles'].includes(node.constructor.name)) {
                node = node.parent
            }
            control.error = node ? false
                    : 'EndLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.'
        } else if (type === 'ContinueLoop') {
            while (node && !['While', 'DoWhile', 'For', 'ForEach', 'GetFiles'].includes(node.constructor.name)) {
                node = node.parent
            }
            control.error = node ? false
                    : 'ContinueLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.'
        }
        this.AdjustParentError(
            control.parent,
            control.error && !oldError ? 1
            : !control.error && oldError ? -1
            : 0
        )
    }
    AdjustParentError(node: Base, number: number) {
        while (node) {
            node.errorChild += number
            node = node.parent
        }
    }
    GetMinWidth() {
        const type = this.constructor.name
        return type === 'Switch' ? 400 //450
            : type === 'TryCatch' ? 400
            : type === 'Flow' ? 320
            : undefined
    }
}
class If extends Base {
    constructor(index: number) {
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
            else: null
        }
    }
    UpdateValue(which: string, value: string) {
        this.data[which] = value
    }
    AddActivity(which: string, where: number, control: Base) {
        this.AddNewActivity(which, control, where, this.data[which])
    }
}
class Switch extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconSwitch
        this.title = 'Switch'
        this.tooltip = 'Selects one choice from a number of activities to execute, based on the value.'
        this.data = {
            expression: '"value"',
            default: null,
            cases: []
        }
    }
    UpdateExpression(value: string) {
        this.data.expression = value
    }
    AddNewCase(value: string) {
        this.data.cases.push({value: value, activity: null})
        this.data.cases = Array.from(this.data.cases)
    }
    UpdateCaseValue(index: number, value: string) {
        this.data.cases[index].value = value
    }
    AddActivity(which: number, where: number, control: Base) {
        const activity = !which ? this.data.default
                    : this.data.cases[which - 1].activity
        this.AddNewActivity(which, control, where, activity)
    }
}
class TryCatch extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconTryCatch
        this.title = 'Try Catch'
        this.tooltip = 'Contains activities to be executed by the workflow runtime in an execution handling block.'
        this.data = {
            try: null,
            catches: [],
            finally: null
        }
    }
    AddNewCatch(exception: string) {
        this.data.catches.push({exception: exception, name: 'exception', activity: null})
        this.data.catches = Array.from(this.data.catches)
    }
    UpdateExceptionName(index: number, name: string) {
        this.data.catches[index].name = name
    }
    AddActivity(which: number, where: number, control: Base) {
        const activity = !which ? this.data.try
                    : which === this.data.catches.length + 1 ? this.data.finally
                    : this.data.catches[which - 1].activity
        this.AddNewActivity(which, control, where, activity)
    }
}
class Rethrow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconRethrow
        this.title = 'Rethrow'
        this.tooltip = 'Throws a previously thrown exception from within a System.Activities.Statements.Catch activity.'
        this.data = false
    }
}
class Throw extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconThrow
        this.title = 'Throw'
        this.tooltip = 'Throws an exception.'
        this.data = {
            exception: ''
        }
    }
    UpdateException(exception: string) {
        this.data.exception = exception
    }
}
class While extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconWhile
        this.title = 'While'
        this.tooltip = 'Executes the body while the specified condition is true.'
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            body: null
        }
    }
    UpdateValue(which: string, value: string) {
        this.data[which] = value
    }
    AddActivity(where: number, control: Base) {
        this.AddNewActivity(null, control, where, this.data.body)
    }
}
class DoWhile extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconDoWhile
        this.title = 'Do While'
        this.tooltip = 'Executes the body while the specified condition is true. The body will be executed at least once.'
        this.data = {
            body: null,
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String'
        }
    }
    AddActivity(where: number, control: Base) {
        this.AddNewActivity(null, control, where, this.data.body)
    }
    UpdateValue(which: string, value: string) {
        this.data[which] = value
    }
}
class For extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconFor
        this.title = 'For'
        this.tooltip = 'Executes the body for the specified number of times.'
        this.data = {
            x: 1,
            y: 3,
            step: 1,
            body: null
        }
    }
    UpdateValue(which: string, value: string) {
        this.data[which] = value
    }
    AddActivity(where: number, control: Base) {
        this.AddNewActivity(null, control, where, this.data.body)
    }
}
class ForEach extends Base {
    constructor(index: number) {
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
            body: null
        }
    }
    UpdateValue(which: string, value: string) {
        this.data[which] = value
    }
    AddActivity(where: number, control: Base) {
        this.AddNewActivity(null, control, where, this.data.body)
    }
}
class Flow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconFlow
        this.title = 'Flow'
        this.tooltip = 'Executes the specified action sequece with support goto features.'
        this.data = {
            activities: []
        }
    }
    AddActivity(index: number, control: Base) {
        this.AddNewActivity(index, control)
    }
}
class Label extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconLabel
        this.title = 'Label'
        this.tooltip = 'Label for Goto action.'
    }
}
class GoTo extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconGoTo
        this.title = 'Go To'
        this.tooltip = 'Goto the specified label.'
        this.data = {
            label: null
        }
    }
    UpdateLabel(label: string) {
        this.data.label = label
    }
}
class EndLoop extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconEndLoop
        this.title = 'End Loop'
        this.tooltip = 'Break the loop.'
    }
}
class ContinueLoop extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconContinueLoop
        this.title = 'Continue Loop'
        this.tooltip = 'Continue the loop.'
    }
}
class Assign extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconAssign
        this.title = 'Assign'
        this.tooltip = 'Sets System.Activities.Argument values from within a workflow.'
        this.data = {
            to: '',
            expression: ''
        }
    }
    UpdateValue(which: string, value: string) {
        this.data[which] = value
    }
}
class Sequence extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconSequence
        this.title = 'Sequence'
        this.tooltip = 'Executes a set of child activities according to a single, defined ordering.'
        this.data = {
            activities: []
        }
    }
    AddActivity(index: number, control: Base) {
        this.AddNewActivity(index, control)
    }
}
class Wait extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconWait
        this.title = 'Wait'
        this.tooltip = 'Waits for the specified time.'
        this.data = {
            hours: 0,
            minutes: 0,
            seconds: 0,
            milliseconds: 0
        }
    }
    UpdateValue(which: number, value: string) {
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