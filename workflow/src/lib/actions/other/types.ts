import { Base, INeedAction } from '../base'
import {
    LoopsFlow, ExcelAttachToExcel, ExcelNewExcel, WebMacroOpenBrowser,
    WebMacroLaunchNewInstance,
    newAction,
    IActionType
} from '../index'

class Other extends Base {
}


interface IOtherAssignProps {
    displayName?: string
    to?: string,
    value?: string
    [key: string]: any
}

class OtherAssign extends Other {
    props: IOtherAssignProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 395
        this.type = 'Assign'
        this.props = {}
    }
}


interface IOtherSequenceProps {
    displayName?: string
    activities: Array<Base>
    [key: string]: any
}

class OtherSequence extends Other {
    props: IOtherSequenceProps
    constructor(activityId: string) {
        super(activityId)
        this.type = 'Sequence'
        this.props = {
            activities: []
        }
    }
    SetProps(props: IOtherSequenceProps) {
        for (const key in props) {
            if (key === 'activities') {
                props[key] = props.activities.map((el: any) => {
                    return this.NewAction(el) as Base
                })
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(which: number, action: Base) {
        if (this.props.activities.find((el: Base) => el.activityId === action.activityId)) return
        let newActivity = super.GetNewActivity(action)
        const fabric = new Map<INeedAction, (sequence: OtherSequence, which: number, action: Base) => boolean>([
            ['Flow', this.AddFlowAction],
            ['Excel', this.AddExcelAction],
            ['Browser', this.AddBrowserAction],
            ['Instance', this.AddInstanceAction]
        ])
        if (fabric.get(newActivity.needAction)?.(this, which, action)) return
        this.props.activities.splice(which, 0, newActivity)
        this.props.activities = Array.from(this.props.activities)
        this.ForceRedering()
    }
    AddFlowAction(sequence: OtherSequence, which: number, action: Base): boolean {
        const newFlow = newAction(LoopsFlow.name as IActionType) as LoopsFlow
        newFlow.AddActivity(0, action)
        sequence.AddActivity(which, newFlow)
        return true
    }
    AddExcelAction(sequence: OtherSequence, which: number, action: Base): boolean {
        let node = sequence.parent
        while (node
            && !(node instanceof ExcelAttachToExcel)
            && !(node instanceof ExcelNewExcel)
        ) {
            node = node.parent
        }
        if (!node) {
            const newAttach = newAction(ExcelAttachToExcel.name as IActionType) as ExcelAttachToExcel
            (newAttach.props.activity as OtherSequence).AddActivity(0, action)
            sequence.AddActivity(which, newAttach)
            return true
        }
        return false
    }
    AddBrowserAction(sequence: OtherSequence, which: number, action: Base): boolean {
        let node = sequence.parent
        while (node
            && !(node instanceof WebMacroOpenBrowser)
        ) {
            node = node.parent
        }
        if (!node) {
            const newBrowser = newAction(WebMacroOpenBrowser.name as IActionType) as WebMacroOpenBrowser
            (newBrowser.props.activity as OtherSequence).AddActivity(0, action)
            sequence.AddActivity(which, newBrowser)
            return true
        }
        return false
    }
    AddInstanceAction(sequence: OtherSequence, which: number, action: Base): boolean {
        let node = sequence.parent
        while (node && !(node instanceof WebMacroLaunchNewInstance)) {
            node = node.parent
        }
        if (!node) {
            const newInstance = newAction(WebMacroLaunchNewInstance.name as IActionType) as WebMacroLaunchNewInstance
            (newInstance.props.activity as OtherSequence).AddActivity(0, action)
            sequence.AddActivity(which, newInstance)
            return true
        }
        return false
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


interface IOtherWaitProps {
    displayName?: string
    hours?: number
    minutes?: number
    seconds?: number
    milliseconds?: number
    [key: string]: any
}

class OtherWait extends Other {
    props: IOtherWaitProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 240
        this.props = {}
    }
}


export { OtherAssign, OtherSequence, OtherWait }
export {
    type IOtherAssignProps, type IOtherSequenceProps, type IOtherWaitProps
}