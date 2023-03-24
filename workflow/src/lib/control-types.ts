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
import IconStartProcess from '../assets/images/icons/controls/start-process.png'
import IconCloseProcess from '../assets/images/icons/controls/close-process.png'
import IconAttachWindow from '../assets/images/icons/controls/attach-window.png'
import IconGetActiveWindow from '../assets/images/icons/controls/get-active-window.png'
import IconCloseWindow from '../assets/images/icons/controls/close-window.png'
import IconHideWindow from '../assets/images/icons/controls/hide-window.png'
import IconShowWindow from '../assets/images/icons/controls/show-window.png'
import IconMaximizeWindow from '../assets/images/icons/controls/maximize-window.png'
import IconMinimizeWindow from '../assets/images/icons/controls/minimize-window.png'
import IconRestoreWindow from '../assets/images/icons/controls/restore-window.png'
import IconResizeWindow from '../assets/images/icons/controls/resize-window.png'
import IconMoveWindow from '../assets/images/icons/controls/move-window.png'
import IconSendText from '../assets/images/icons/controls/send-text.png'

export class Base {
    [key: string]: any,
    constructor(index: number) {
        this.data = this.parent = null
        this.index = index || 0
        this.collapsed = this.error = false
        this.errorChild = 0
    }
    GetRoot(): Base {
        if (!this.parent) return this
        return this.parent.GetRoot()
    }
    UpdateTitle(title: string) {
        this.title = title
    }
    ToggleCollapse() {
        this.collapsed = !this.collapsed
    }
    UpdateValue(which: string, value: string, needCheck?: boolean) {
        this.data[which] = value
        if (needCheck) {
            this.CheckError()
            forceRendering()
        }
    }
    AddNewActivity(which: string | number | null, control: Base, where?: number, oldActivity?: Base | null) {
        //Old Parent
        control.Remove(false)
        //Old Parent

        const type = this.constructor.name
        let newActivity = control
        if (oldActivity) {
            newActivity = newControl('Sequence')
            if (where) newActivity.data.activities.push(oldActivity, control)
            else newActivity.data.activities.push(control, oldActivity)
            newActivity.errorChild = oldActivity.errorChild + (oldActivity.error ? 1 : 0)
            control.parent = oldActivity.parent = newActivity
        } else if (type === 'Sequence' && ['Label', 'GoTo'].includes(control.constructor.name)) {
            newActivity = newControl('Flow')
            newActivity.data.activities.push(control)
            control.parent = newActivity
        }
        newActivity.parent = this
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
        } else if (['AttachWindow', 'GetActiveWindow'].includes(type)) {
            this.data.activity = newActivity
        }

        //New Parent
        control.AdjustParentError(control.errorChild)
        control.parent.CheckError()
        control.CheckError()
        //New Parent

        forceRendering()
    }
    Remove(needRendering: boolean = true) {
        const {parent, index} = this
        if (!parent) return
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
        } else if (['AttachWindow', 'GetActiveWindow'].includes(type)) {
            data.activity = null
        }

        this.AdjustParentError(-(this.errorChild + (this.error ? 1 : 0)))
        parent.CheckError()

        if (needRendering) forceRendering()
    }
    Search(index: number) {
        if (this.index === index) return this
        return null
    }
    CheckError() {
        const type = this.constructor.name, {error: oldError, data} = this
        if (type === 'TryCatch') {
            this.error = data.finally || data.catches.length ? false
                    : `Catch or Finally excepted for TryCatch activity '${this.title}'.`
        } else if (type === 'Rethrow') {
            let node = this.parent, error = true
            while (node && node.constructor.name !== 'TryCatch') {
                node = node.parent
            }
            if (node) {
                for (let i = 0; i < node.data.catches.length; i++) {
                    if (node.data.catches[i].activity && node.data.catches[i].activity.SearchActivity(this.index)) {
                        error = false
                        break
                    }
                }
            }
            this.error = !error ? false
                    : `Rethrow activity '${this.title}' must be the child of a Catch handler of a TryCatch activity.`
        } else if (type === 'Throw') {
            this.error = `Value for a required activity argument 'Exception' was not supplied.`
        } else if (['Label', 'GoTo'].includes(type)) {
            let node = this.parent
            while (node && node.constructor.name !== 'Flow') {
                node = node.parent
            }
            this.error = node ? false
                    : `${type === 'Label' ? 'GotoLabel' : 'GoTo'} has to be inside a Flow action.`
        } else if (['EndLoop', 'ContinueLoop'].includes(type)) {
            let node = this.parent
            while (node && !['While', 'DoWhile', 'For', 'ForEach', 'GetFiles'].includes(node.constructor.name)) {
                node = node.parent
            }
            this.error = node ? false
                    : `${type} has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.`
        } else if (type === 'StartProcess') {
            this.error = data.filename ? false
                    : `The 'FileName' field must be filled.`
        } else if (type === 'CloseProcess') {
            this.error = data.processName ? false
                    : `The 'ProcessName' field must be filled.`
        }
        this.AdjustParentError(this.error && !oldError ? 1 : (!this.error && oldError ? -1 : 0))
    }
    AdjustParentError(number: number) {
        if (!number) return
        let node = this.parent
        while (node) {
            node.errorChild += number
            node = node.parent
        }
    }
    GetMinWidth(): number | undefined {
        const type = this.constructor.name
        return ['Switch', 'TryCatch'].includes(type) ? 400 //450
            : type === 'Flow' ? 320
            : [
                'AttachWindow', 'GetActiveWindow', 'CloseWindow', 'HideWindow', 'ShowWindow',
                'MaximizeWindow', 'MinimizeWindow', 'RestoreWindow', 'ResizeWindow', 'MoveWindow',
                'SendText'
            ].includes(type) ? 300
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
    AddActivity(which: string, where: number, control: Base) {
        this.AddNewActivity(which, control, where, this.data[which])
    }
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.then && (control = data.then.Search(index))) return control
        if (data.else && (control = data.else.Search(index))) return control
        return null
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
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.default && (control = data.default.Search(index))) return control
        for (let i = 0; i < data.cases[i]; i++) {
            control = data.cases[i].activity
            if (control && (control = control.Search(index))) return control
        }
        return null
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
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.try && (control = data.try.Search(index))) return control
        if (data.finally && (control = data.finally.Search(index))) return control
        for (let i = 0; i < data.catches[i].activity; i++) {
            control = data.catches[i].activity
            if (control && (control = control.Search(index))) return control
        }
        return null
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
    AddActivity(where: number, control: Base) {
        this.AddNewActivity(null, control, where, this.data.body)
    }
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.body && (control = data.body.Search(index))) return control
        return null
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
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.body && (control = data.body.Search(index))) return control
        return null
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
    AddActivity(where: number, control: Base) {
        this.AddNewActivity(null, control, where, this.data.body)
    }
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.body && (control = data.body.Search(index))) return control
        return null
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
    AddActivity(where: number, control: Base) {
        this.AddNewActivity(null, control, where, this.data.body)
    }
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.body && (control = data.body.Search(index))) return control
        return null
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
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        for (let i = 0; i < data.activities.length; i++) {
            if ((control = data.activities[i].Search(index))) return control
        }
        return null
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
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        for (let i = 0; i < data.activities.length; i++) {
            if ((control = data.activities[i].Search(index))) return control
        }
        return null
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
}
class StartProcess extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconStartProcess
        this.title = 'Start Process'
        this.tooltip = 'Starts the process that is sepcified by the parameter containing process start information (for example, the file name, arguments the process to start) and associates the resource with a new System.Diagnostics.Process component.'
        this.data = {
            filename: '',
            argument: ''
        }
    }
}
class CloseProcess extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconCloseProcess
        this.title = 'Close Process'
        this.tooltip = 'Closes the process.'
        this.data = {
            processName: ''
        }
    }
}
class AttachWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconAttachWindow
        this.title = 'Attach Window'
        this.tooltip = 'Find the specified window, and provide it to the body of action. For example, in action body we can use other window actions, and in the case not need search a window, will be used the window of provided by parent. Specify the search properties to override and search specific window. If the specified window is not found, the action will throw an exception.'

        const activity = newControl('Sequence')
        activity.UpdateTitle('Do')
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(control: Base) {
        this.AddNewActivity(null, control)
    }
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.activity && (control = data.activity.Search(index))) return control
        return null
    }
}
class GetActiveWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconGetActiveWindow
        this.title = 'Get Active Window'
        this.tooltip = 'Gets the active window and provide it to the body of action. For example, in action body we can use other window actions, and in this case not need search a window, will be used the window of provided by parent. If the specified window is not found, the action will throw an exception.'

        const activity = newControl('Sequence')
        activity.UpdateTitle('Do')
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(control: Base) {
        this.AddNewActivity(null, control)
    }
    Search(index: number) {
        if (this.index === index) return this
        const data = this.data
        let control
        if (data.activity && (control = data.activity.Search(index))) return control
        return null
    }
}
class CloseWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconCloseWindow
        this.title = 'Close Window'
        this.tooltip = 'Find the specifed window, and close it. If the specified window is not found, the action will throw an exception.'
        this.data = {}
    }
}
class HideWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconHideWindow
        this.title = 'Hide Window'
        this.tooltip = 'Find the specifed window, and hide it. If the specified window is not found, the action will throw an exception.'
        this.data = {}
    }
}
class ShowWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconShowWindow
        this.title = 'Show Window'
        this.tooltip = 'Find the specifed window, and show it. If the specified window is not found, the action will throw an exception.'
        this.data = {}
    }
}
class MaximizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconMaximizeWindow
        this.title = 'Maximize Window'
        this.tooltip = 'Find the specifed window, and maximize it. If the specified window is not found, the action will throw an exception.'
        this.data = {}
    }
}
class MinimizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconMinimizeWindow
        this.title = 'Minimize Window'
        this.tooltip = 'Find the specifed window, and minimize it. If the specified window is not found, the action will throw an exception.'
        this.data = {}
    }
}
class RestoreWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconRestoreWindow
        this.title = 'Restore Window'
        this.tooltip = 'Find the specifed window, and restore it. If the specified window is not found, the action will throw an exception.'
        this.data = {}
    }
}
class ResizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconResizeWindow
        this.title = 'Resize Window'
        this.tooltip = 'Find the specifed window, and resize it to the specified size. If the specified window is not found, the action will throw an exception.'
        this.data = {
            width: 0,
            height: 0
        }
    }
}
class MoveWindow extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconMoveWindow
        this.title = 'Move Window'
        this.tooltip = 'Find the specifed window, and move it to the specified position. If the specified window is not found, the action will throw an exception.'
        this.data = {
            x: 0,
            y: 0
        }
    }
}
class SendText extends Base {
    constructor(index: number) {
        super(index)
        this.icon = IconSendText
        this.title = 'Send Text'
        this.tooltip = 'Find the process or window or element if specified, set focus, and simulate a text typing. If nothing is specified, the action will simulate a text typing to active window. If the process name or window or element is specified and not found, the action will throw an exception.'
        this.data = {
            text: ''
        }
    }
}

const ControlTypes = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
    StartProcess, CloseProcess,
    AttachWindow, GetActiveWindow, CloseWindow, HideWindow, ShowWindow, MaximizeWindow, MinimizeWindow, RestoreWindow, ResizeWindow, MoveWindow,
    SendText,
}
export default ControlTypes