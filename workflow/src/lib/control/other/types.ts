import { Base, INeedAction } from '../base'
import {
    LoopsFlow, ExcelAttachToExcel, ExcelNewExcel, WebMacroOpenBrowser,
    WebMacroLaunchNewInstance,
    newControl,
    IControlType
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
    AddActivity(which: number, control: Base) {
        if (this.data.activities.find((el: Base) => el.index === control.index)) return
        let newActivity = super.GetNewActivity(control)
        const fabric = new Map<INeedAction, (sequence: OtherSequence, which: number, control: Base) => boolean>([
            ['Flow', this.AddFlowAction],
            ['Excel', this.AddExcelAction],
            ['Browser', this.AddBrowserAction],
            ['Instance', this.AddInstanceAction]
        ])
        if (fabric.get(newActivity.needAction)?.(this, which, control)) return
        this.data.activities.splice(which, 0, newActivity)
        this.data.activities = Array.from(this.data.activities)
        this.ForceRedering()
    }
    AddFlowAction(sequence: OtherSequence, which: number, control: Base): boolean {
        const newFlow = newControl(LoopsFlow.name as IControlType) as LoopsFlow
        newFlow.AddActivity(0, control)
        sequence.AddActivity(which, newFlow)
        return true
    }
    AddExcelAction(sequence: OtherSequence, which: number, control: Base): boolean {
        let node = sequence.parent
        while (node
            && !(node instanceof ExcelAttachToExcel)
            && !(node instanceof ExcelNewExcel)
        ) {
            node = node.parent
        }
        if (!node) {
            const newAttach = newControl(ExcelAttachToExcel.name as IControlType) as ExcelAttachToExcel
            (newAttach.data.activity as OtherSequence).AddActivity(0, control)
            sequence.AddActivity(which, newAttach)
            return true
        }
        return false
    }
    AddBrowserAction(sequence: OtherSequence, which: number, control: Base): boolean {
        let node = sequence.parent
        while (node
            && !(node instanceof WebMacroOpenBrowser)
        ) {
            node = node.parent
        }
        if (!node) {
            const newBrowser = newControl(WebMacroOpenBrowser.name as IControlType) as WebMacroOpenBrowser
            (newBrowser.data.activity as OtherSequence).AddActivity(0, control)
            sequence.AddActivity(which, newBrowser)
            return true
        }
        return false
    }
    AddInstanceAction(sequence: OtherSequence, which: number, control: Base): boolean {
        let node = sequence.parent
        while (node && !(node instanceof WebMacroLaunchNewInstance)) {
            node = node.parent
        }
        if (!node) {
            const newInstance = newControl(WebMacroLaunchNewInstance.name as IControlType) as WebMacroLaunchNewInstance
            (newInstance.data.activity as OtherSequence).AddActivity(0, control)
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