import { Base, INeedAction } from '../base'
import {
    LoopsFlow, ExcelAttachToExcel, ExcelNewExcel, WebMacroOpenBrowser,
    WebMacroLaunchNewInstance,
    newAction,
    IActionType
} from '../index'
import Data from './data'

class Other extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IOtherAssignData {
    to: string,
    expression: string
}

class OtherAssign extends Other {
    data: IOtherAssignData
    constructor(index: number) {
        super(index)
        this.width = 395
        this.type = 'Assign'
        this.data = {
            to: '',
            expression: ''
        }
    }
}


interface IOtherSequenceData {
    activities: Array<Base>
}

class OtherSequence extends Other {
    data: IOtherSequenceData
    constructor(index: number) {
        super(index)
        this.type = 'Sequence'
        this.data = {
            activities: []
        }
    }
    AddActivity(which: number, action: Base) {
        if (this.data.activities.find((el: Base) => el.index === action.index)) return
        let newActivity = super.GetNewActivity(action)
        const fabric = new Map<INeedAction, (sequence: OtherSequence, which: number, action: Base) => boolean>([
            ['Flow', this.AddFlowAction],
            ['Excel', this.AddExcelAction],
            ['Browser', this.AddBrowserAction],
            ['Instance', this.AddInstanceAction]
        ])
        if (fabric.get(newActivity.needAction)?.(this, which, action)) return
        this.data.activities.splice(which, 0, newActivity)
        this.data.activities = Array.from(this.data.activities)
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
            (newAttach.data.activity as OtherSequence).AddActivity(0, action)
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
            (newBrowser.data.activity as OtherSequence).AddActivity(0, action)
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
            (newInstance.data.activity as OtherSequence).AddActivity(0, action)
            sequence.AddActivity(which, newInstance)
            return true
        }
        return false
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
        let action: Base | undefined
        for (let i = 0; i < this.data.activities.length; i++) {
            action = this.data.activities[i]
            if ((action = action.Search(index))) return action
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


interface IOtherWaitData {
    hours: number,
    minutes: number,
    seconds: number,
    milliseconds: number
}

class OtherWait extends Other {
    data: IOtherWaitData
    constructor(index: number) {
        super(index)
        this.width = 240
        this.data = {
            hours: 0,
            minutes: 0,
            seconds: 0,
            milliseconds: 0
        }
    }
}


export { OtherAssign, OtherSequence, OtherWait }
export {
    type IOtherAssignData, type IOtherSequenceData, type IOtherWaitData
}