import Action from './_action'
import { FileGetFiles, FolderGetFolders } from '..'
import {
    ILoopsWhileProps, ILoopsDoWhileProps, ILoopsForProps,
    ILoopsForEachProps, ILoopsFlowProps, ILoopsLabelProps,
    ILoopsGoToProps, ILoopsEndLoopProps, ILoopsContinueLoopProps,
    IBlockAreaIndex
} from '../../types'


class Loops extends Action {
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
    props: ILoopsWhileProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 275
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
    AddActivity(where: IBlockAreaIndex, action: Action) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.body?.guid === guid) this.props.body = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.body?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}

class LoopsDoWhile extends Loops {
    props: ILoopsDoWhileProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 275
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
    AddActivity(where: IBlockAreaIndex, action: Action) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.body?.guid === guid) this.props.body = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.body?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}

class LoopsFor extends Loops {
    props: ILoopsForProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 440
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
    AddActivity(where: IBlockAreaIndex, action: Action) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.body?.guid === guid) this.props.body = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.body?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}

class LoopsForEach extends Loops {
    props: ILoopsForEachProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 540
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
    AddActivity(where: IBlockAreaIndex, action: Action) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.body?.guid === guid) this.props.body = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.body?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}

class LoopsFlow extends Loops {
    props: ILoopsFlowProps
    constructor(guid: string) {
        super(guid)
        this.props = {
            activities: []
        }
    }
    SetProps(props: ILoopsFlowProps) {
        for (const key in props) {
            if (['activities'].includes(key)) {
                props[key] = props.activities.map((el: any) => {
                    return this.NewAction(el) as Action
                })
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(which: number, action: Action) {
        if (this.props.activities.find((el: Action) => el.guid === action.guid)) return
        const newActivity = super.GetNewActivity(action)
        this.props.activities.splice(which, 0, newActivity)
        this.props.activities = Array.from(this.props.activities)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        this.props.activities = this.props.activities.filter((el: Action) => {
            return el.guid !== guid
        })
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.SearchFromActivities(guid)
    }
    SearchFromActivities(guid: string): Action | undefined {
        let action: Action | undefined
        for (let i = 0; i < this.props.activities.length; i++) {
            action = this.props.activities[i]
            if ((action = action?.Search(guid))) return action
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

class LoopsLabel extends Loops {
    props: ILoopsLabelProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Flow'
        this.props = {}
    }
    GetError(): string {
        return this.GetGotoLabelError('GotoLabel')
    }
}

class LoopsGoTo extends Loops {
    props: ILoopsGoToProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Flow'
        this.props = {}
    }
    GetError(): string {
        return this.GetGotoLabelError('GoTo')
    }
}

class LoopsEndLoop extends Loops {
    props: ILoopsEndLoopProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetEndContinueLoopError('EndLoop')
    }
}

class LoopsContinueLoop extends Loops {
    props: ILoopsContinueLoopProps
    constructor(guid: string) {
        super(guid)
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