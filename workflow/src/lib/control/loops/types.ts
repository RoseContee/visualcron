import { Base } from '../base'
import { FileGetFiles, FolderGetFolders } from '../index'
import Data from './data'

class Loops extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
    GetGotoLabelError(which: string): string {
        let node = this.parent
        while (node && !(node instanceof LoopsFlow)) {
            node = node.parent
        }
        return node ? ''
            : `${which} has to be inside a Flow action.`
    }
    GetEndContinueLoopError(which: string): string {
        let node = this.parent
        while (node && !(node instanceof LoopsWhile) && !(node instanceof LoopsDoWhile)
            && !(node instanceof LoopsFor) && !(node instanceof LoopsForEach)
            && !(node instanceof FileGetFiles) && !(node instanceof FolderGetFolders)
        ) {
            node = node.parent
        }
        return node ? ''
            : `${which} has to be inside a Loop (While, Do While, For, For Each, Get Files, Get Folders) action.`
    }
}
class LoopsWhile extends Loops {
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
    AddActivity(which: null, where: number, control: Base) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.body?.CheckError()
    }
}
class LoopsDoWhile extends Loops {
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
    AddActivity(which: null, where: number, control: Base) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.body?.CheckError()
    }
}
class LoopsFor extends Loops {
    constructor(index: number) {
        super(index)
        this.data = {
            x: 1,
            y: 3,
            step: 1,
            body: null
        }
    }
    AddActivity(which: null, where: number, control: Base) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.body?.CheckError()
    }
}
class LoopsForEach extends Loops {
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
    AddActivity(which: null, where: number, control: Base) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.body?.CheckError()
    }
}
class LoopsFlow extends Loops {
    constructor(index: number) {
        super(index)
        this.data = {
            activities: []
        }
    }
    AddActivity(which: number, where: null, control: Base) {
        if (this.data.activities.find((el: Base) => el.index === control.index)) return
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.activities.splice(which, 0, activity)
        this.data.activities = Array.from(this.data.activities)
    }
    RemoveChild(index: number): void {
        this.data.activities = this.data.activities.filter((el: Base) => {
            return el.index !== index
        })
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.SearchFromActivities(index)
    }
    SearchFromActivities(index: number): Base | null {
        for (let i = 0; i < this.data.activities.length; i++) {
            let control = this.data.activities[i]
            if ((control = control.Search(index))) return control
        }
        return null
    }
    CheckError(): void {
        super.CheckError()
        for (let i = 0; i < this.data.activities.length; i++) {
            this.data.activities[i].CheckError()
        }
    }
}
class LoopsLabel extends Loops {
    GetError(): string {
        return this.GetGotoLabelError('GotoLabel')
    }
}
class LoopsGoTo extends Loops {
    constructor(index: number) {
        super(index)
        this.data = {
            label: null
        }
    }
    GetError(): string {
        return this.GetGotoLabelError('GoTo')
    }
}
class LoopsEndLoop extends Loops {
    GetError(): string {
        return this.GetEndContinueLoopError('EndLoop')
    }
}
class LoopsContinueLoop extends Loops {
    GetError(): string {
        return this.GetEndContinueLoopError('ContinueLoop')
    }
}

export {
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach,
    LoopsFlow, LoopsLabel, LoopsGoTo, LoopsEndLoop,
    LoopsContinueLoop
}