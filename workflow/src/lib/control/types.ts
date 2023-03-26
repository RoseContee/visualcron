import store, { forceRendering, generateControlIndex } from '../../store'
import { BaseClass, ControlData as Controls } from './index'

export class Base {
    icon: string
    title: string
    parent: BaseClass | null
    index: number
    collapsed: boolean
    error: string
    errorChild: number
    data: any
    constructor(index: number) {
        const type = this.constructor.name,
            control = Controls[type as keyof typeof Controls]
        this.icon = control.icon
        this.title = control.title
        this.parent = null
        this.index = index
        this.collapsed = false
        this.error = ''
        this.errorChild = 0
        this.data = null
    }
    GetRoot(): BaseClass {
        return this.parent ? this.parent.GetRoot() : this
    }
    GetError(): string {
        return this.error
    }
    UpdateValue(which: string, value: string, needCheck?: boolean): void {
        this.data[which] = value
        if (needCheck) {
            this.CheckError()
            forceRendering()
        }
    }
    AddActivity(which: string | number | null, where: number | null, control: BaseClass, oldActivity?: BaseClass | null): void {
        //Old Parent
        control.Remove(false)
        //Old Parent

        let newActivity = control
        if (oldActivity) {
            newActivity = newControl(Sequence.name)
            if (where) newActivity.data.activities.push(oldActivity, control)
            else newActivity.data.activities.push(control, oldActivity)
            newActivity.errorChild = oldActivity.errorChild + (oldActivity.error ? 1 : 0)
            control.parent = oldActivity.parent = newActivity
        } else if (this instanceof Sequence && (control instanceof Label || control instanceof GoTo)) {
            newActivity = newControl(Flow.name)
            newActivity.data.activities.push(control)
            control.parent = newActivity
        }
        newActivity.parent = this;
        (this as unknown as ControlParentClass).AddNewActivity(which, newActivity)

        //New Parent
        control.AdjustParentError(control.errorChild + (control.error ? 1 : 0))
        control.parent?.CheckError()
        control.CheckError()
        //New Parent

        forceRendering()
    }
    Remove(needRendering: boolean = true): void {
        if (!this.parent) return
        (this.parent as ControlParentClass).RemoveChild(this.index)

        this.AdjustParentError(-(this.errorChild + (this.error ? 1 : 0)))
        this.parent.CheckError()

        if (needRendering) forceRendering()
    }
    Search(index: number): BaseClass | null {
        if (this.index === index) return this
        return null
    }
    CheckError(): void {
        const oldError = this.error
        this.error = this.GetError()
        this.AdjustParentError(this.error && !oldError ? 1 : (!this.error && oldError ? -1 : 0))
    }
    AdjustParentError(number: number): void {
        if (!number) return
        let node = this.parent
        while (node) {
            node.errorChild += number
            node = node.parent
        }
    }
    GetMinWidth(): number | undefined {
        return this instanceof Switch || this instanceof TryCatch ? 400
            : this instanceof Flow
                || this instanceof AttachWindow || this instanceof GetActiveWindow || this instanceof CloseWindow
                || this instanceof HideWindow || this instanceof ShowWindow || this instanceof MaximizeWindow
                || this instanceof MinimizeWindow || this instanceof RestoreWindow || this instanceof ResizeWindow
                || this instanceof MoveWindow || this instanceof SendText || this instanceof Invoke
                || this instanceof SetValue || this instanceof SelectionState || this instanceof ExpandCollapse
                || this instanceof Click || this instanceof DoubleClick || this instanceof MouseMove
                || this instanceof MouseKey
                ? 320
            : undefined
    }
}
//Conditions
export class If extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            then: null,
            else: null
        }
    }
    AddActivity(which: string, where: number, control: BaseClass) {
        super.AddActivity(which, where, control, this.data[which])
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data[which as string] = activity
    }
    RemoveChild(index: number): void {
        if (this.data.then?.index === index) this.data.then = null
        else if (this.data.else?.index === index) this.data.else = null
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.then?.Search(index)
            ?? this.data.else?.Search(index)
    }
}
export class Switch extends Base {
    constructor(index: number) {
        super(index)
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
    AddActivity(which: number, where: number, control: BaseClass) {
        const activity = !which ? this.data.default
                    : this.data.cases[which - 1].activity
        super.AddActivity(which, where, control, activity)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        if (!which) this.data.default = activity
        else {
            this.data.cases = this.data.cases.map((el: {value: string, activity: BaseClass | null}, index: number) => {
                if (index === which as number - 1) el.activity = activity
                return el
            })
        }
    }
    RemoveChild(index: number): void {
        if (this.data.default?.index === index) this.data.default = null
        else this.RemoveChildFromCases(index)
    }
    RemoveChildFromCases(index: number): void {
        this.data.cases = this.data.cases.map((el: {value: string, activity: BaseClass | null}) => {
            el.activity && el.activity.index === index && (el.activity = null)
            return el
        })
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.default?.Search(index)
            ?? this.SearchFromCases(index)
    }
    SearchFromCases(index: number) {
        for (let i = 0; i < this.data.cases.length; i++) {
            let control = this.data.cases[i].activity
            if (control && (control = control.Search(index))) return control
        }
        return null
    }
}
//Error handling
export class TryCatch extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            try: null,
            catches: [],
            finally: null
        }
    }
    GetError(): string {
        return this.data.finally || this.data.catches.length ? ''
            : `Catch or Finally excepted for TryCatch activity '${this.title}'.`
    }
    AddNewCatch(exception: string) {
        this.data.catches.push({exception: exception, name: 'exception', activity: null})
        this.data.catches = Array.from(this.data.catches)
    }
    UpdateExceptionName(index: number, name: string) {
        this.data.catches[index].name = name
    }
    AddActivity(which: number, where: number, control: BaseClass) {
        const activity = !which ? this.data.try
                    : which === this.data.catches.length + 1 ? this.data.finally
                    : this.data.catches[which - 1].activity
        super.AddActivity(which, where, control, activity)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        if (!which) this.data.try = activity
        else if (which === this.data.catches.length + 1) this.data.finally = activity
        else {
            this.data.catches = this.data.catches.map((el: {exception: string, name: string, activity: BaseClass | null}, index: number) => {
                if (index === which as number - 1) el.activity = activity
                return el
            })
        }
    }
    RemoveChild(index: number): void {
        if (this.data.try?.index === index) this.data.try = null
        else if (this.data.finally?.index === index) this.data.finally = null
        else this.RemoveChildFromCatches(index)
    }
    RemoveChildFromCatches(index: number): void {
        this.data.catches = this.data.catches.map((el: {exception: string, name: string, activity: BaseClass | null}) => {
            el.activity && el.activity.index === index && (el.activity = null)
            return el
        })
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.try?.Search(index)
            ?? this.data.finally?.Search(index) ?? this.SearchFromCatches(index)
    }
    SearchFromCatches(index: number) {
        for (let i = 0; i < this.data.catches.length; i++) {
            let control = this.data.catches[i].activity
            if (control && (control = control.Search(index))) return control
        }
        return null
    }
}
export class Rethrow extends Base {
    constructor(index: number) {
        super(index)
        this.data = false
    }
    GetError(): string {
        let node = this.parent, error = true
        while (node && !(node instanceof TryCatch)) {
            node = node.parent
        }
        if (node) {
            for (let i = 0; i < node.data.catches.length; i++) {
                if (node.data.catches[i].activity?.Search(this.index)) {
                    error = false
                    break
                }
            }
        }
        return !error ? ''
            : `Rethrow activity '${this.title}' must be the child of a Catch handler of a TryCatch activity.`
    }
}
export class Throw extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            exception: ''
        }
    }
    GetError(): string {
        return `Value for a required activity argument 'Exception' was not supplied.`
    }
}
//Loops
export class While extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            body: null
        }
    }
    AddActivity(which: null, where: number, control: BaseClass) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
}
export class DoWhile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            body: null,
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String'
        }
    }
    AddActivity(which: null, where: number, control: BaseClass) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
}
export class For extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            x: 1,
            y: 3,
            step: 1,
            body: null
        }
    }
    AddActivity(which: null, where: number, control: BaseClass) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
}
export class ForEach extends Base {
    constructor(index: number) {
        super(index)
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
    AddActivity(which: null, where: number, control: BaseClass) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
}
export class Flow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            activities: []
        }
    }
    AddActivity(which: number, where: null, control: BaseClass) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.activities.splice(which, 0, activity)
        this.data.activities = Array.from(this.data.activities)
    }
    RemoveChild(index: number): void {
        this.data.activities = this.data.activities.filter((el: BaseClass) => {
            return el.index !== index
        })
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.SearchFromActivities(index)
    }
    SearchFromActivities(index: number): BaseClass | null {
        for (let i = 0; i < this.data.activities.length; i++) {
            let control = this.data.activities[i]
            if ((control = control.Search(index))) return control
        }
        return null
    }
}
export class Label extends Base {
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof Flow)) {
            node = node.parent
        }
        return node ? ''
            : `GotoLabel has to be inside a Flow action.`
    }
}
export class GoTo extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            label: null
        }
    }
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof Flow)) {
            node = node.parent
        }
        return node ? ''
            : `GoTo has to be inside a Flow action.`
    }
}
export class EndLoop extends Base {
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof While) && !(node instanceof DoWhile) && !(node instanceof For)
            && !(node instanceof ForEach) // && !(node instanceof GetFiles)
        ) {
            node = node.parent
        }
        return node ? ''
            : `EndLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.`
    }
}
export class ContinueLoop extends Base {
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof While) && !(node instanceof DoWhile) && !(node instanceof For)
            && !(node instanceof ForEach) // && !(node instanceof GetFiles)
        ) {
            node = node.parent
        }
        return node ? ''
            : `ContinueLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.`
    }
}
//Other
export class Assign extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            to: '',
            expression: ''
        }
    }
}
export class Sequence extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            activities: []
        }
    }
    AddActivity(which: number, where: null, control: BaseClass) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.activities.splice(which, 0, activity)
        this.data.activities = Array.from(this.data.activities)
    }
    RemoveChild(index: number): void {
        this.data.activities = this.data.activities.filter((el: BaseClass) => {
            return el.index !== index
        })
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.SearchFromActivities(index)
    }
    SearchFromActivities(index: number): BaseClass | null {
        for (let i = 0; i < this.data.activities.length; i++) {
            let control = this.data.activities[i]
            if ((control = control.Search(index))) return control
        }
        return null
    }
}
export class Wait extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            hours: 0,
            minutes: 0,
            seconds: 0,
            milliseconds: 0
        }
    }
}
//Processes
export class StartProcess extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            filename: '',
            argument: ''
        }
    }
    GetError(): string {
        return this.data.filename ? ''
                : `The 'FileName' field must be filled.`
    }
}
export class CloseProcess extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            processName: ''
        }
    }
    GetError(): string {
        return this.data.processName ? ''
            : `The 'ProcessName' field must be filled.`
    }
}
//Window
export class AttachWindow extends Base {
    constructor(index: number) {
        super(index)

        const activity = newControl(Sequence.name)
        activity.title = 'Do'
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(which: null, where: null, control: BaseClass) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.activity = activity
    }
    RemoveChild(index: number): void {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
}
export class GetActiveWindow extends Base {
    constructor(index: number) {
        super(index)

        const activity = newControl(Sequence.name)
        activity.title = 'Do'
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(which: null, where: null, control: BaseClass) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: BaseClass) {
        this.data.activity = activity
    }
    RemoveChild(index: number): void {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): BaseClass | null {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
}
export class CloseWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class HideWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class ShowWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class MaximizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class MinimizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class RestoreWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class ResizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            width: 0,
            height: 0
        }
    }
}
export class MoveWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            x: 0,
            y: 0
        }
    }
}
//Text
export class SendText extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            text: ''
        }
    }
}
//Image
export class TakeScreenshot extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'FilePath' property must be filled.`
    }
}
//Controls
export class Invoke extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class SetValue extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            value: ''
        }
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class GetValue extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            variableType: 'User',
            variable: ''
        }
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class SelectionState extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class ExpandCollapse extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'Set Expand or Collpase'
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class SetFocus extends Base {
}
//Mouse
export class Click extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class DoubleClick extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class MouseMove extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class MouseKey extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            key: 'Left',
            status: 'Down'
        }
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}

const ControlTypes = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
    StartProcess, CloseProcess,
    AttachWindow, GetActiveWindow, CloseWindow, HideWindow, ShowWindow,
        MaximizeWindow, MinimizeWindow, RestoreWindow, ResizeWindow, MoveWindow,
    SendText,
    TakeScreenshot,
    Invoke, SetValue, GetValue, SelectionState, ExpandCollapse, SetFocus,
    Click, DoubleClick, MouseMove, MouseKey,
}

export type ControlClass = If | Switch
        | TryCatch | Rethrow | Throw
        | While | DoWhile | For | ForEach | Flow | Label | GoTo | EndLoop | ContinueLoop
        | Assign | Sequence | Wait
        | StartProcess | CloseProcess
        | AttachWindow | GetActiveWindow | CloseWindow | HideWindow | ShowWindow
            | MaximizeWindow | MinimizeWindow | RestoreWindow | ResizeWindow | MoveWindow
        | SendText
        | TakeScreenshot
        | Invoke | SetValue | GetValue | SelectionState | ExpandCollapse | SetFocus
        | Click | DoubleClick | MouseMove | MouseKey

export type ControlParentClass = If | Switch | TryCatch | While | DoWhile | For | ForEach | Flow
        | Sequence | AttachWindow | GetActiveWindow

export const newControl = (type: string): BaseClass => {
    generateControlIndex()
    const index = store.getState().control.index,
        control = new ControlTypes[type as keyof typeof ControlTypes](index)
    return control
}

export default ControlTypes