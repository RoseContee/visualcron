import {
    OtherSequence, ExcelNewExcel, ExcelAttachToExcel,
    newControl,
    IControlType, IControlParent, IControlData,
    IBlockAreaIndex
} from './index'
import { renderDialog } from '../../store'

class Base {
    icon: string
    title: string
    parent: IControlParent | null
    index: number
    width?: number
    showTooltip: boolean
    emptyBody?: true
    collapsed: boolean
    error: string
    errorChild: number
    needFlow?: true
    needExcel?: true
    data: IControlData
    constructor(index: number) {
        this.icon =  this.title = ''
        this.parent = null
        this.index = index
        this.showTooltip = false
        this.collapsed = false
        this.error = ''
        this.errorChild = 0
        this.data = null
    }
    Root(): Base {
        return this.parent ? this.parent.Root() : this
    }
    ForceRedering() {
        this.Root().CheckError()
        renderDialog()
    }
    GetNewActivity(control: Base, where?: IBlockAreaIndex, oldActivity?: Base | null): Base {
        //Remove control from flow list when moving in flow.
        control.Remove(false)

        let newActivity = control
        if (oldActivity) {
            const newSequence = newControl(OtherSequence.name as IControlType) as OtherSequence
            control.parent = oldActivity.parent = newSequence
            if (where) newSequence.data.activities.push(oldActivity, control)
            else newSequence.data.activities.push(control, oldActivity)
            newActivity = newSequence
        }
        newActivity.parent = this as unknown as IControlParent
        return newActivity
    }
    Remove(needRendering: boolean = true) {
        if (!this.parent) return
        this.parent.RemoveChild(this.index)
        if (needRendering) this.ForceRedering()
    }
    Search(index: number): Base | undefined {
        if (this.index === index) return this
        return undefined
    }
    CheckError() {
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