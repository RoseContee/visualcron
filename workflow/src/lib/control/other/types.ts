import { Base } from '../base'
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
type IOtherAssignValueField = 'to' | 'expression'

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
    CheckError(): void {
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
type IOtherWaitValueField = 'hours' | 'minutes' | 'seconds' | 'millisenconds'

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
export {
    type IOtherAssignValueField, type IOtherWaitValueField
}