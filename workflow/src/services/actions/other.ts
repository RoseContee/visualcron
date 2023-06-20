import Action from './_action'
import {
    LoopsFlow, ExcelAttachToExcel, ExcelNewExcel,
    WebMacroLaunchNewInstance, WebMacroOpenBrowser,
    ActionService
} from '..'
import {
    IOtherAssignProps, IOtherSequenceProps, IOtherWaitProps,
    IActionType,
    INeedAction,
} from '../../types'


class Other extends Action {
}


class OtherAssign extends Other {
    props: IOtherAssignProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 395
        this.tooltipType = 'Assign'
        this.props = {}
    }
}

class OtherSequence extends Other {
    props: IOtherSequenceProps
    constructor(guid: string) {
        super(guid)
        this.tooltipType = 'Sequence'
        this.props = {
            activities: []
        }
    }
    SetProps(props: IOtherSequenceProps) {
        for (const key in props) {
            if (key === 'activities') {
                props[key] = props.activities.map((el: any) => {
                    return this.NewAction(el) as Action
                })
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(which: number, action: Action) {
        const index = this.props.activities.findIndex((el: Action) => el.guid === action.guid)
        if (index > -1 && (index === which || index + 1 === which)) return
        let newActivity = this.GetNewActivity(action)
        const fabric = new Map<INeedAction, (sequence: OtherSequence, which: number, action: Action) => boolean>([
            ['Flow', this.AddFlowAction],
            ['Excel', this.AddExcelAction],
            ['Browser', this.AddBrowserAction],
            ['Instance', this.AddInstanceAction]
        ])
        if (newActivity.needAction && fabric.get(newActivity.needAction)?.(this, which, action)) return
        this.props.activities.splice(which, 0, newActivity)
        this.props.activities = Array.from(this.props.activities)
        this.ForceRendering()
    }
    AddFlowAction(sequence: OtherSequence, which: number, action: Action): boolean {
        const newFlow = ActionService.newAction(LoopsFlow.name as IActionType) as LoopsFlow
        newFlow.AddActivity(0, action)
        sequence.AddActivity(which, newFlow)
        return true
    }
    AddExcelAction(sequence: OtherSequence, which: number, action: Action): boolean {
        let node = sequence.parent
        while (node
            && !(node instanceof ExcelAttachToExcel)
            && !(node instanceof ExcelNewExcel)
        ) {
            node = node.parent
        }
        if (!node) {
            const newAttach = ActionService.newAction(ExcelAttachToExcel.name as IActionType) as ExcelAttachToExcel
            (newAttach.props.activity as OtherSequence).AddActivity(0, action)
            sequence.AddActivity(which, newAttach)
            return true
        }
        return false
    }
    AddBrowserAction(sequence: OtherSequence, which: number, action: Action): boolean {
        let node = sequence.parent
        while (node
            && !(node instanceof WebMacroOpenBrowser)
        ) {
            node = node.parent
        }
        if (!node) {
            const newBrowser = ActionService.newAction(WebMacroOpenBrowser.name as IActionType) as WebMacroOpenBrowser
            (newBrowser.props.activity as OtherSequence).AddActivity(0, action)
            sequence.AddActivity(which, newBrowser)
            return true
        }
        return false
    }
    AddInstanceAction(sequence: OtherSequence, which: number, action: Action): boolean {
        let node = sequence.parent
        while (node && !(node instanceof WebMacroLaunchNewInstance)) {
            node = node.parent
        }
        if (!node) {
            const newInstance = ActionService.newAction(WebMacroLaunchNewInstance.name as IActionType) as WebMacroLaunchNewInstance
            (newInstance.props.activity as OtherSequence).AddActivity(0, action)
            sequence.AddActivity(which, newInstance)
            return true
        }
        return false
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

class OtherWait extends Other {
    props: IOtherWaitProps
    constructor(guid: string) {
        super(guid)
        this.minWidth = 240
        this.props = {}
    }
}

export { OtherAssign, OtherSequence, OtherWait }