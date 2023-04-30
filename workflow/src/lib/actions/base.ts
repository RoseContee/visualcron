import {
    OtherSequence, ExcelNewExcel, ExcelAttachToExcel,
    newAction,
    IActionType, IActionParent, IActionProperties,
    IBlockAreaIndex
} from './index'
import { renderDialog } from '../../store'


type INeedAction = 'Flow' | 'Excel' | 'Browser' | 'Instance' | undefined

class Base {
    icon: string
    parent: IActionParent | null
    index: number //Unique number
    width?: number //Minimum width of dialog
    type?: string //Type for tooltip
    emptyBody?: true //If true, will show only dialog header
    collapsed: boolean
    error: string
    needAction: INeedAction //need additional action(parent) only when drop in Sequence
    updated: boolean
    properties: IActionProperties
    constructor(index: number) {
        this.icon = ''
        this.parent = null
        this.index = index
        this.collapsed = false
        this.error = ''
        this.updated = false
        this.properties = null
    }
    Root(): Base {
        return this.parent ? this.parent.Root() : this
    }
    ForceRedering() {
        this.Root().CheckError()
        renderDialog()
    }
    GetNewActivity(action: Base, where?: IBlockAreaIndex, oldActivity?: Base | null): Base {
        //Remove action from flow list when moving in flow.
        action.Remove(false)

        let newActivity = action
        if (oldActivity) {
            const newSequence = newAction(OtherSequence.name as IActionType) as OtherSequence
            action.parent = oldActivity.parent = newSequence
            if (where) newSequence.properties.activities.push(oldActivity, action)
            else newSequence.properties.activities.push(action, oldActivity)
            newActivity = newSequence
        }
        newActivity.parent = this as unknown as IActionParent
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