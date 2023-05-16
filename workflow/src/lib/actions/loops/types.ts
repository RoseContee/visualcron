import { Base } from '../base'
import {
    FileGetFiles, FolderGetFolders,
    IBlockAreaIndex
} from '../index'

class Loops extends Base {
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


interface ILoopsWhileProps {
    displayName?: string
    leftOperand?: string
    operatorType?: string
    rightOperand?: string
    valueType?: string
    body: Base | null
    [key: string]: any
}

class LoopsWhile extends Loops {
    props: ILoopsWhileProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 275
        this.props = {
            body: null
        }
    }
    SetProps(props: ILoopsWhileProps) {
        for (const key in props) {
            if (['body'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(where: IBlockAreaIndex, action: Base) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.body?.activityId === activityId) this.props.body = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.body?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}


interface ILoopsDoWhileProps {
    displayName?: string
    body: Base | null
    leftOperand?: string
    operatorType?: string
    rightOperand?: string
    valueType?: string
    [key: string]: any
}

class LoopsDoWhile extends Loops {
    props: ILoopsDoWhileProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 275
        this.props = {
            body: null
        }
    }
    SetProps(props: ILoopsDoWhileProps) {
        for (const key in props) {
            if (['body'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(where: IBlockAreaIndex, action: Base) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.body?.activityId === activityId) this.props.body = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.body?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}


interface ILoopsForProps {
    displayName?: string
    from?: number
    to?: number
    step?: number
    body: Base | null
    [key: string]: any
}

class LoopsFor extends Loops {
    props: ILoopsForProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 440
        this.props = {
            body: null
        }
    }
    SetProps(props: ILoopsForProps) {
        for (const key in props) {
            if (['body'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(where: IBlockAreaIndex, action: Base) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.body?.activityId === activityId) this.props.body = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.body?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}


interface ILoopsForEachProps {
    displayName?: string
    values?: string
    column?: number
    fieldSeparator?: string
    textQualifier?: string
    lineBreak?: string
    startRow?: number
    body: Base | null
    [key: string]: any
}

class LoopsForEach extends Loops {
    props: ILoopsForEachProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 540
        this.props = {
            body: null
        }
    }
    SetProps(props: ILoopsForEachProps) {
        for (const key in props) {
            if (['body'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(where: IBlockAreaIndex, action: Base) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.body?.activityId === activityId) this.props.body = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.body?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}


interface ILoopsFlowProps {
    displayName?: string
    activities: Array<Base>
    [key: string]: any
}

class LoopsFlow extends Loops {
    props: ILoopsFlowProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {
            activities: []
        }
    }
    SetProps(props: ILoopsFlowProps) {
        for (const key in props) {
            if (['activities'].includes(key)) {
                props[key] = props.activities.map((el: any) => {
                    return this.NewAction(el) as Base
                })
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(which: number, action: Base) {
        if (this.props.activities.find((el: Base) => el.activityId === action.activityId)) return
        const newActivity = super.GetNewActivity(action)
        this.props.activities.splice(which, 0, newActivity)
        this.props.activities = Array.from(this.props.activities)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        this.props.activities = this.props.activities.filter((el: Base) => {
            return el.activityId !== activityId
        })
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.SearchFromActivities(activityId)
    }
    SearchFromActivities(activityId: string): Base | undefined {
        let action: Base | undefined
        for (let i = 0; i < this.props.activities.length; i++) {
            action = this.props.activities[i]
            if ((action = action.Search(activityId))) return action
        }
        return undefined
    }
    CheckError() {
        super.CheckError()
        for (let i = 0; i < this.props.activities.length; i++) {
            this.props.activities[i].CheckError()
        }
    }
}


interface ILoopsLabelProps {
    displayName?: string
    [key: string]: any
}

class LoopsLabel extends Loops {
    props: ILoopsLabelProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Flow'
        this.props = {}
    }
    GetError(): string {
        return this.GetGotoLabelError('GotoLabel')
    }
}


interface ILoopsGoToProps {
    displayName?: string
    labelName?: string
    [key: string]: any
}

class LoopsGoTo extends Loops {
    props: ILoopsGoToProps
    constructor(activityId: string) {
        super(activityId)
        this.needAction = 'Flow'
        this.props = {}
    }
    GetError(): string {
        return this.GetGotoLabelError('GoTo')
    }
}


interface ILoopsEndLoopProps {
    displayName?: string
    [key: string]: any
}

class LoopsEndLoop extends Loops {
    props: ILoopsEndLoopProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetEndContinueLoopError('EndLoop')
    }
}


interface ILoopsContinueLoopProps {
    displayName?: string
    [key: string]: any
}

class LoopsContinueLoop extends Loops {
    props: ILoopsContinueLoopProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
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
    type ILoopsWhileProps, type ILoopsDoWhileProps, type ILoopsForProps,
    type ILoopsForEachProps, type ILoopsFlowProps, type ILoopsLabelProps,
    type ILoopsGoToProps, type ILoopsEndLoopProps, type ILoopsContinueLoopProps
}