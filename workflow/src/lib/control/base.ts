import {
    OtherSequence, ExcelNewExcel, ExcelAttachToExcel,
    newControl,
    IControlType, IControlParent, IControlData,
    IBlockAreaIndex
} from './index'
import { renderDialog } from '../../store'

type INeedAction = 'Flow' | 'Excel' | 'Browser' | 'Instance' | undefined

class Base {
    icon: string
    title: string
    parent: IControlParent | null
    index: number //Unique number
    width?: number //Minimum width of dialog
    type?: string //Type for tooltip
    emptyBody?: true //If true, will show only dialog header
    collapsed: boolean
    error: string
    needAction: INeedAction //need additional control(parent) only when drop in Sequence
    data: IControlData
    constructor(index: number) {
        this.icon =  this.title = ''
        this.parent = null
        this.index = index
        this.collapsed = false
        this.error = ''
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
        this.error = ''
        if ((this.error = this.GetError())) {
            let node = this.parent
            while (node) {
                node.error = 'One or more children have validation errors or warnings.'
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
export { type INeedAction }