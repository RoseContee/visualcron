import {
    OtherSequence, LoopsLabel, LoopsGoTo, LoopsFlow,
    ExcelNewExcel, ExcelQuitExcel, ExcelSetExcelVisibility,
    ExcelSetExcelInteractivity, ExcelSetDisplayAlerts,
    ExcelSetFullScreenMode, ExcelCellActivateCell,
    ExcelAttachToExcel,
    newControl,
    IControlType, IControlParent, IControlData
} from './index'
import { forceRendering } from '../../store'

class Base {
    icon: string
    title: string
    parent: Base | null
    index: number
    width?: number
    collapsed: boolean
    error: string
    errorChild: number
    data: IControlData
    constructor(index: number) {
        this.icon =  this.title = ''
        this.parent = null
        this.index = index
        this.collapsed = false
        this.error = ''
        this.errorChild = 0
        //this.data = null
    }
    Root(): Base {
        return this.parent ? this.parent.Root() : this
    }
    UpdateValue(which: string, value: string | number | boolean): void {
        this.data[which] = value
    }
    AddActivity(which: string | number | null, where: number | null, control: Base, oldActivity?: Base | null): void {
        //Old Parent
        control.Remove(false)
        //Old Parent

        let newActivity = control
        if (oldActivity) {
            newActivity = newControl(OtherSequence.name as IControlType)
            if (where) newActivity.data.activities.push(oldActivity, control)
            else newActivity.data.activities.push(control, oldActivity)
            control.parent = oldActivity.parent = newActivity
        } else if (this instanceof OtherSequence) {
            if (control instanceof LoopsLabel || control instanceof LoopsGoTo) {
                newActivity = newControl(LoopsFlow.name as IControlType)
                newActivity.data.activities.push(control)
                control.parent = newActivity
            } else if (control instanceof ExcelQuitExcel
                || control instanceof ExcelSetExcelVisibility
                || control instanceof ExcelSetExcelInteractivity
                || control instanceof ExcelSetDisplayAlerts
                || control instanceof ExcelSetFullScreenMode
                || control instanceof ExcelCellActivateCell
            ) {
                newActivity = newControl(ExcelAttachToExcel.name as IControlType)
                const sequence = newActivity.data.activity
                sequence.data.activities.push(control)
                control.parent = newActivity.data.activity
            }
        }
        newActivity.parent = this
        const that: IControlParent = this as unknown as IControlParent
        that.AddNewActivity(which, newActivity)

        this.Root().CheckError()
        forceRendering()
    }
    Remove(needRendering: boolean = true): void {
        if (!this.parent) return
        (this.parent as IControlParent).RemoveChild(this.index)
        if (needRendering) {
            this.Root().CheckError()
            forceRendering()
        }
    }
    Search(index: number): Base | undefined {
        if (this.index === index) return this
        return undefined
    }
    CheckError(): void {
        this.errorChild = 0
        if ((this.error = this.GetError())) {
            let node = this.parent
            while (node) {
                node.errorChild++
                node = node.parent
            }
        }
    }
    GetError(): string {
        return this.error
    }
    GetExcelActionsError(): string {
        let node = this.parent
        while (node
            && !(node instanceof ExcelNewExcel)
            && !(node instanceof ExcelAttachToExcel)
        ) {
            node = node.parent
        }
        return node && (node instanceof ExcelNewExcel || node instanceof ExcelAttachToExcel) ? ''
            : `Excel actions has to be inside a NewExcel or AttachToExcel action.`
    }
    GetProcessNameRequireError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
    GetSettingsRequireError(): string {
        return `The 'Settings' property must be filled.`
    }
}

export { Base }