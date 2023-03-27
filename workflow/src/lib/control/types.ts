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
    UpdateValue(which: string, value: string | number | boolean, needCheck?: boolean): void {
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
            newActivity = newControl(OtherSequence.name)
            if (where) newActivity.data.activities.push(oldActivity, control)
            else newActivity.data.activities.push(control, oldActivity)
            newActivity.errorChild = oldActivity.errorChild + (oldActivity.error ? 1 : 0)
            control.parent = oldActivity.parent = newActivity
        } else if (this instanceof OtherSequence && (control instanceof LoopsLabel || control instanceof LoopsGoTo)) {
            newActivity = newControl(LoopsFlow.name)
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
        return this instanceof ConditionsSwitch || this instanceof ErrorHandlingTryCatch ? 400
            : this instanceof LoopsFlow
                || this instanceof WindowsAttachWindow || this instanceof WindowsGetActiveWindow
                || this instanceof WindowsCloseWindow || this instanceof WindowsHideWindow
                || this instanceof WindowsShowWindow || this instanceof WindowsMaximizeWindow
                || this instanceof WindowsMinimizeWindow || this instanceof WindowsRestoreWindow
                || this instanceof WindowsResizeWindow || this instanceof WindowsMoveWindow
                || this instanceof TextSendText || this instanceof ControlsInvoke
                || this instanceof ControlsSetValue || this instanceof ControlsSelectionState
                || this instanceof ControlsExpandCollapse || this instanceof MouseClick
                || this instanceof MouseDoubleClick || this instanceof MouseMouseMove
                || this instanceof MouseMouseKey || this instanceof OCRSearchTextAndClick
                || this instanceof OCRSearchTextAndHover || this instanceof OCRRecognizeAndGetText
                || this instanceof OCRWaitForText || this instanceof VariablesSetVariable
                || this instanceof KeyboardKeyEvent || this instanceof KeyboardPressKey
                || this instanceof FileWriteFile || this instanceof FileAppendFile
                || this instanceof FileDeleteFile || this instanceof FileCopyFile
                || this instanceof FileMoveFile || this instanceof FileFileExists
                || this instanceof FileDownloadFile || this instanceof FileReadFile
                || this instanceof FileOpenFile || this instanceof FileRenameFile
                || this instanceof FileTouchFile || this instanceof FileGetFiles
                || this instanceof FileArchiveCompress || this instanceof FileArchiveExtract
                || this instanceof FileWaitForFile || this instanceof FileCreateShortcut
                || this instanceof FolderCopyFolder || this instanceof FolderCreateFolder
                || this instanceof FolderDeleteFolder || this instanceof FolderEmptyFolder
                || this instanceof FolderFolderExists || this instanceof FolderMoveFolder
                || this instanceof FolderOpenFolder || this instanceof FolderRenameFolder
                || this instanceof FolderTouchFolder || this instanceof FolderGetFolders
                || this instanceof FolderWaitForFolder || this instanceof ListCreate
                || this instanceof ListUpdate || this instanceof ListDelete
                || this instanceof ListClear || this instanceof ListSetValue
                || this instanceof ListExists || this instanceof ListDuplicate
                || this instanceof ListMerge || this instanceof ListRename
                || this instanceof ListReverse || this instanceof ListShuffle
                || this instanceof ListSort || this instanceof ListSubtract
                || this instanceof ListDistinct || this instanceof ListSave
                || this instanceof ListGetInfo || this instanceof ListColumnCreate
                || this instanceof ListColumnDelete || this instanceof ListColumnDuplicate
                || this instanceof ListColumnClear || this instanceof ListColumnExists
                || this instanceof ListColumnMove || this instanceof ListColumnRename
                || this instanceof ListRowAdd || this instanceof ListRowInsert
                || this instanceof ListRowUpdate || this instanceof ListRowDelete
                || this instanceof ListRowClear || this instanceof ListRowMove
                ? 320
            : undefined
    }
}
export class ConditionsIf extends Base {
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
export class ConditionsSwitch extends Base {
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
export class ErrorHandlingTryCatch extends Base {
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
export class ErrorHandlingRethrow extends Base {
    constructor(index: number) {
        super(index)
        this.data = false
    }
    GetError(): string {
        let node = this.parent, error = true
        while (node && !(node instanceof ErrorHandlingTryCatch)) {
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
export class ErrorHandlingThrow extends Base {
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
export class LoopsWhile extends Base {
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
export class LoopsDoWhile extends Base {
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
export class LoopsFor extends Base {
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
export class LoopsForEach extends Base {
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
export class LoopsFlow extends Base {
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
export class LoopsLabel extends Base {
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof LoopsFlow)) {
            node = node.parent
        }
        return node ? ''
            : `GotoLabel has to be inside a Flow action.`
    }
}
export class LoopsGoTo extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            label: null
        }
    }
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof LoopsFlow)) {
            node = node.parent
        }
        return node ? ''
            : `GoTo has to be inside a Flow action.`
    }
}
export class LoopsEndLoop extends Base {
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof LoopsWhile) && !(node instanceof LoopsDoWhile)
            && !(node instanceof LoopsFor) && !(node instanceof LoopsForEach)
            && !(node instanceof FileGetFiles)
        ) {
            node = node.parent
        }
        return node ? ''
            : `EndLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.`
    }
}
export class LoopsContinueLoop extends Base {
    GetError(): string {
        let node = this.parent
        while (node && !(node instanceof LoopsWhile) && !(node instanceof LoopsDoWhile)
            && !(node instanceof LoopsFor) && !(node instanceof LoopsForEach)
            && !(node instanceof FileGetFiles)
        ) {
            node = node.parent
        }
        return node ? ''
            : `ContinueLoop has to be inside a Loop (While, DoWhile, For, ForEach, GetFiles) action.`
    }
}
export class OtherAssign extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            to: '',
            expression: ''
        }
    }
}
export class OtherSequence extends Base {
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
export class OtherWait extends Base {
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
export class ProcessesStartProcess extends Base {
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
export class ProcessesCloseProcess extends Base {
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
export class WindowsAttachWindow extends Base {
    constructor(index: number) {
        super(index)

        const activity = newControl(OtherSequence.name)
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
export class WindowsGetActiveWindow extends Base {
    constructor(index: number) {
        super(index)

        const activity = newControl(OtherSequence.name)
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
export class WindowsCloseWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class WindowsHideWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class WindowsShowWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class WindowsMaximizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class WindowsMinimizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class WindowsRestoreWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
export class WindowsResizeWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            width: 0,
            height: 0
        }
    }
}
export class WindowsMoveWindow extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            x: 0,
            y: 0
        }
    }
}
export class TextSendText extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            text: ''
        }
    }
}
export class ImageTakeScreenshot extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'FilePath' property must be filled.`
    }
}
export class ControlsInvoke extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class ControlsSetValue extends Base {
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
export class ControlsGetValue extends Base {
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
export class ControlsSelectionState extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class ControlsExpandCollapse extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'Set Expand or Collpase'
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class ControlsSetFocus extends Base {
}
export class MouseClick extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class MouseDoubleClick extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class MouseMouseMove extends Base {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class MouseMouseKey extends Base {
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
export class OCRSearchTextAndClick extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class OCRSearchTextAndHover extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class OCRRecognizeAndGetText extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class OCRWaitForText extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
}
export class VariablesSetVariable extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            variable: '',
            value: ''
        }
    }
}
export class KeyboardKeyEvent extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            key: 'None',
            status: 'Down'
        }
    }
}
export class KeyboardPressKey extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            keys: '',
            conbination: false
        }
    }
}
export class ClipboardSetClipboard extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            value: ''
        }
    }
}
export class ClipboardGetClipboard extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            variableType: 'User',
            variable: ''
        }
    }
}
export class ClipboardClearClipboard extends Base {
}
export class FileWriteFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}
export class FileAppendFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}
export class FileDeleteFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FileCopyFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
export class FileMoveFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
export class FileFileExists extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FileDownloadFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            url: '',
            path: ''
        }
    }
}
export class FileReadFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FileOpenFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FileRenameFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}
export class FileTouchFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FileGetFiles extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            name: '',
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
export class FileArchiveCompress extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FileArchiveExtract extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
export class FileWaitForFile extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            wait: 10000,
            throwException: true
        }
    }
}
export class FileCreateShortcut extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
export class FileEmptyRecycleBin extends Base {
}
export class FolderCopyFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
export class FolderCreateFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FolderDeleteFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            recursive: true
        }
    }
}
export class FolderEmptyFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FolderFolderExists extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FolderMoveFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
export class FolderOpenFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FolderRenameFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}
export class FolderTouchFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
export class FolderGetFolders extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            name: '',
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
export class FolderWaitForFolder extends Base {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            wait: 10000,
            throwException: true
        }
    }
}
export class ListCreate extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListUpdate extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListDelete extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListClear extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListSetValue extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Set Value'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListExists extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Exists'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListDuplicate extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListMerge extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Merge'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListRename extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListReverse extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Reverse'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListShuffle extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Shuffle'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListSort extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Sort'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListSubtract extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Subtract'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListDistinct extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Distinct'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListSave extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Save'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListGetInfo extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Get Info'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListColumnCreate extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create Column'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListColumnDelete extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Column'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListColumnDuplicate extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate Column'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListColumnClear extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Column'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListColumnExists extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Column Exists'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListColumnMove extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Move Column'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListColumnRename extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename Column'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListRowAdd extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Add Row'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListRowInsert extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Insert Row'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListRowUpdate extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update Row'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListRowDelete extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Row'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListRowClear extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Row'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}
export class ListRowMove extends Base {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Move Row'
        this.data = {}
    }
    GetError(): string {
        return `The 'Settings' property must be filled.`
    }
}

const ControlTypes = {
    ConditionsIf, ConditionsSwitch, ErrorHandlingTryCatch, ErrorHandlingRethrow,
    ErrorHandlingThrow, LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow,
    LoopsLabel, LoopsGoTo, LoopsEndLoop, LoopsContinueLoop, OtherAssign,OtherSequence,
    OtherWait, ProcessesStartProcess, ProcessesCloseProcess, WindowsAttachWindow,
    WindowsGetActiveWindow, WindowsCloseWindow, WindowsHideWindow, WindowsShowWindow,
    WindowsMaximizeWindow, WindowsMinimizeWindow, WindowsRestoreWindow, WindowsResizeWindow,
    WindowsMoveWindow, TextSendText, ImageTakeScreenshot, ControlsInvoke, ControlsSetValue,
    ControlsGetValue, ControlsSelectionState, ControlsExpandCollapse, ControlsSetFocus,
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey, OCRSearchTextAndClick,
    OCRSearchTextAndHover, OCRRecognizeAndGetText, OCRWaitForText, VariablesSetVariable,
    KeyboardKeyEvent, KeyboardPressKey, ClipboardSetClipboard, ClipboardGetClipboard,
    ClipboardClearClipboard, FileWriteFile, FileAppendFile, FileDeleteFile, FileCopyFile,
    FileMoveFile, FileFileExists, FileDownloadFile, FileReadFile, FileOpenFile, FileRenameFile,
    FileTouchFile, FileGetFiles, FileArchiveCompress, FileArchiveExtract, FileWaitForFile,
    FileCreateShortcut, FileEmptyRecycleBin, FolderCopyFolder, FolderCreateFolder,
    FolderDeleteFolder, FolderEmptyFolder, FolderFolderExists, FolderMoveFolder, FolderOpenFolder,
    FolderRenameFolder, FolderTouchFolder, FolderGetFolders, FolderWaitForFolder, ListCreate,
    ListUpdate, ListDelete, ListClear, ListSetValue, ListExists, ListDuplicate, ListMerge,
    ListRename, ListReverse, ListShuffle, ListSort, ListSubtract, ListDistinct, ListSave,
    ListGetInfo, ListColumnCreate, ListColumnDelete, ListColumnDuplicate, ListColumnClear,
    ListColumnExists, ListColumnMove, ListColumnRename, ListRowAdd, ListRowInsert, ListRowUpdate,
    ListRowDelete, ListRowClear, ListRowMove,
}

export type ControlClass = ConditionsIf | ConditionsSwitch | ErrorHandlingTryCatch
        | ErrorHandlingRethrow | ErrorHandlingThrow | LoopsWhile | LoopsDoWhile
        | LoopsFor | LoopsForEach | LoopsFlow | LoopsLabel | LoopsGoTo | LoopsEndLoop
        | LoopsContinueLoop | OtherAssign | OtherSequence | OtherWait | ProcessesStartProcess
        | ProcessesCloseProcess | WindowsAttachWindow | WindowsGetActiveWindow
        | WindowsCloseWindow | WindowsHideWindow | WindowsShowWindow | WindowsMaximizeWindow
        | WindowsMinimizeWindow | WindowsRestoreWindow | WindowsResizeWindow | WindowsMoveWindow
        | TextSendText | ImageTakeScreenshot | ControlsInvoke | ControlsSetValue | ControlsGetValue
        | ControlsSelectionState | ControlsExpandCollapse | ControlsSetFocus | MouseClick
        | MouseDoubleClick | MouseMouseMove | MouseMouseKey | OCRSearchTextAndClick
        | OCRSearchTextAndHover | OCRRecognizeAndGetText | OCRWaitForText | VariablesSetVariable
        | KeyboardKeyEvent | KeyboardPressKey | ClipboardSetClipboard | ClipboardGetClipboard
        | ClipboardClearClipboard | FileWriteFile | FileAppendFile | FileDeleteFile | FileCopyFile
        | FileMoveFile | FileFileExists | FileDownloadFile | FileReadFile | FileOpenFile
        | FileRenameFile | FileTouchFile | FileGetFiles | FileArchiveCompress | FileArchiveExtract
        | FileWaitForFile | FileCreateShortcut | FileEmptyRecycleBin | FolderCopyFolder
        | FolderCreateFolder | FolderDeleteFolder | FolderEmptyFolder | FolderFolderExists
        | FolderMoveFolder | FolderOpenFolder | FolderRenameFolder | FolderTouchFolder
        | FolderGetFolders | FolderWaitForFolder | ListCreate | ListUpdate | ListDelete | ListClear
        | ListSetValue | ListExists | ListDuplicate | ListMerge | ListRename | ListReverse | ListShuffle
        | ListSort | ListSubtract | ListDistinct | ListSave | ListGetInfo | ListColumnCreate
        | ListColumnDelete | ListColumnDuplicate | ListColumnClear | ListColumnExists | ListColumnMove
        | ListColumnRename | ListRowAdd | ListRowInsert | ListRowUpdate | ListRowDelete | ListRowClear
        | ListRowMove

export type ControlParentClass = ConditionsIf | ConditionsSwitch | ErrorHandlingTryCatch | LoopsWhile
        | LoopsDoWhile | LoopsFor | LoopsForEach | LoopsFlow | OtherSequence | WindowsAttachWindow
        | WindowsGetActiveWindow | FileGetFiles | FolderGetFolders

export const newControl = (type: string): BaseClass => {
    generateControlIndex()
    const index = store.getState().control.index,
        control = new ControlTypes[type as keyof typeof ControlTypes](index)
    return control
}

export default ControlTypes