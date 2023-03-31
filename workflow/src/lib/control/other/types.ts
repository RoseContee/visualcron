import { Base } from '../base'
import {
    LoopsFlow, ExcelAttachToExcel, ExcelNewExcel,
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
        this.data = {
            activities: []
        }
    }
    AddActivity(which: number, control: Base) {
        if (this.data.activities.find((el: Base) => el.index === control.index)) return
        let newActivity = super.GetNewActivity(control)
        if (newActivity.needFlow) {
            const newFlow = newControl(LoopsFlow.name as IControlType) as LoopsFlow
            newActivity.parent = newFlow
            newFlow.data.activities.push(newActivity)
            newFlow.parent = this
            newActivity = newFlow
        } else if (newActivity.needExcel) {
            let node = this.parent
            while (node
                && !(node instanceof ExcelAttachToExcel)
                && !(node instanceof ExcelNewExcel)
            ) {
                node = node.parent
            }
            if (!node) {
                const newAttach = newControl(ExcelAttachToExcel.name as IControlType) as ExcelAttachToExcel
                const sequence = newAttach.data.activity as OtherSequence
                newActivity.parent = sequence
                sequence.data.activities.push(newActivity)
                newAttach.parent = this
                newActivity = newAttach
            }
        }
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