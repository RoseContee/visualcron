import { Base } from '../base'
import {
    FileGetFiles, FolderGetFolders,
    IBlockAreaIndex
} from '../index'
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


interface ILoopsWhileData {
    leftOp: string,
    operator: string,
    rightOp: string,
    type: string,
    body: Base | null
}

class LoopsWhile extends Loops {
    data: ILoopsWhileData
    constructor(index: number) {
        super(index)
        this.width = 275
        this.data = {
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String',
            body: null
        }
    }
    AddActivity(where: IBlockAreaIndex, control: Base) {
        this.data.body = super.GetNewActivity(control, where, this.data.body)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.body?.CheckError()
    }
}


interface ILoopsDoWhileData {
    body: Base | null,
    leftOp: string,
    operator: string,
    rightOp: string,
    type: string
}

class LoopsDoWhile extends Loops {
    data: ILoopsDoWhileData
    constructor(index: number) {
        super(index)
        this.width = 275
        this.data = {
            body: null,
            leftOp: 'Value 1',
            operator: 'Equal',
            rightOp: 'Value 2',
            type: 'String'
        }
    }
    AddActivity(where: IBlockAreaIndex, control: Base) {
        this.data.body = super.GetNewActivity(control, where, this.data.body)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.body?.CheckError()
    }
}


interface ILoopsForData {
    x: number,
    y: number,
    step: number,
    body: Base | null
}

class LoopsFor extends Loops {
    data: ILoopsForData
    constructor(index: number) {
        super(index)
        this.width = 440
        this.data = {
            x: 1,
            y: 3,
            step: 1,
            body: null
        }
    }
    AddActivity(where: IBlockAreaIndex, control: Base) {
        this.data.body = super.GetNewActivity(control, where, this.data.body)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.body?.CheckError()
    }
}


interface ILoopsForEachData {
    x: string,
    column: number,
    fieldSeparator: string,
    textQualifier: string,
    lineBreak: string,
    startRow: number,
    body: Base | null
}

class LoopsForEach extends Loops {
    data: ILoopsForEachData
    constructor(index: number) {
        super(index)
        this.width = 540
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
    AddActivity(where: IBlockAreaIndex, control: Base) {
        this.data.body = super.GetNewActivity(control, where, this.data.body)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.body?.CheckError()
    }
}


interface ILoopsFlowData {
    activities: Array<Base>
}

class LoopsFlow extends Loops {
    data: ILoopsFlowData
    constructor(index: number) {
        super(index)
        this.data = {
            activities: []
        }
    }
    AddActivity(which: number, control: Base) {
        if (this.data.activities.find((el: Base) => el.index === control.index)) return
        const newActivity = super.GetNewActivity(control)
        this.data.activities.splice(which, 0, newActivity)
        this.data.activities = Array.from(this.data.activities)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        this.data.activities = this.data.activities.filter((el: Base) => {
            return el.index !== index
        })
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.SearchFromActivities(index)
    }
    SearchFromActivities(index: number): Base | undefined {
        let control: Base | undefined
        for (let i = 0; i < this.data.activities.length; i++) {
            control = this.data.activities[i]
            if ((control = control.Search(index))) return control
        }
        return undefined
    }
    CheckError() {
        super.CheckError()
        for (let i = 0; i < this.data.activities.length; i++) {
            this.data.activities[i].CheckError()
        }
    }
}


type ILoopsLabelData = null

class LoopsLabel extends Loops {
    data: ILoopsLabelData
    constructor(index: number) {
        super(index)
        this.needAction = 'Flow'
        this.data = null
    }
    GetError(): string {
        return this.GetGotoLabelError('GotoLabel')
    }
}


interface ILoopsGoToData {
    label: string | null
}

class LoopsGoTo extends Loops {
    data: ILoopsGoToData
    constructor(index: number) {
        super(index)
        this.needAction = 'Flow'
        this.data = {
            label: null
        }
    }
    GetError(): string {
        return this.GetGotoLabelError('GoTo')
    }
}


type ILoopsEndLoopData = null

class LoopsEndLoop extends Loops {
    data: ILoopsEndLoopData
    constructor(index: number) {
        super(index)
        this.data = null
    }
    GetError(): string {
        return this.GetEndContinueLoopError('EndLoop')
    }
}


type ILoopsContinueLoopData = null

class LoopsContinueLoop extends Loops {
    data: ILoopsContinueLoopData
    constructor(index: number) {
        super(index)
        this.data = null
    }
    GetError(): string {
        return this.GetEndContinueLoopError('ContinueLoop')
    }
}


export {
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow,
    LoopsLabel, LoopsGoTo, LoopsEndLoop, LoopsContinueLoop
}
export {
    type ILoopsWhileData, type ILoopsDoWhileData, type ILoopsForData,
    type ILoopsForEachData, type ILoopsFlowData, type ILoopsLabelData,
    type ILoopsGoToData, type ILoopsEndLoopData, type ILoopsContinueLoopData
}