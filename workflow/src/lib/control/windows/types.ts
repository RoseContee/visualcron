import { Base, OtherSequence, newControl } from '../index'
import Data from './data'

class Windows extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class AttachWindow extends Windows {
    constructor(index: number) {
        super(index)
        const activity = newControl(OtherSequence.name)
        activity.title = 'Do'
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(which: null, where: null, control: Base) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.activity = activity
    }
    RemoveChild(index: number): void {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.activity?.CheckError()
    }
}
class GetActiveWindow extends Windows {
    constructor(index: number) {
        super(index)

        const activity = newControl(OtherSequence.name)
        activity.title = 'Do'
        activity.parent = this
        this.data = {
            activity: activity
        }
    }
    AddActivity(which: null, where: null, control: Base) {
        super.AddActivity(which, where, control)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.activity = activity
    }
    RemoveChild(index: number): void {
        if (this.data.activity?.index === index) this.data.activity = null
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.activity?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.activity?.CheckError()
    }
}
class CloseWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class HideWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ShowWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class MaximizeWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class MinimizeWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class RestoreWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}
class ResizeWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {
            width: 0,
            height: 0
        }
    }
}
class MoveWindow extends Windows {
    constructor(index: number) {
        super(index)
        this.data = {
            x: 0,
            y: 0
        }
    }
}

export {
    AttachWindow, GetActiveWindow, CloseWindow, HideWindow, ShowWindow,
    MaximizeWindow, MinimizeWindow, RestoreWindow, ResizeWindow, MoveWindow
}