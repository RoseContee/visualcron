import {
    ActionsboxMenu,
    OtherSequence, ExcelNewExcel, ExcelAttachToExcel,
    IActionType, IActionParent, IActionProps,
    IBlockAreaIndex,
    IFlowType
} from './index'
import { renderDialog } from '../../store'
import { newAction } from '../utils'


type INeedAction = 'Flow' | 'Excel' | 'Browser' | 'Instance' | undefined

class Base {
    parent: IActionParent | null
    guid: string
    icon?: string
    width?: number //Minimum width of dialog
    type?: string //Type for tooltip
    emptyBody?: true //If true, will show only dialog header
    collapsed: boolean
    error: string
    needAction: INeedAction //need additional action(parent) only when drop in Sequence
    updated: boolean
    props: IActionProps
    constructor(guid: string) {
        this.parent = null
        this.guid = guid
        this.collapsed = false
        this.error = ''
        this.updated = false
        this.props = {}
        const type = this.constructor.name as IActionType
        ActionsboxMenu.forEach(menu => {
            if (menu.actions[type]) this.icon = menu.actions[type]?.icon
        })
    }
    NewAction(flow: IFlowType | null) {
        if (flow) {
            const action = newAction(flow.type)
            if (flow.activityId) {
                action.guid = flow.activityId
            }
            action.SetProps(flow.properties)
            action.parent = this as unknown as IActionParent
            return action
        }
        return null
    }
    GetProps(props: IActionProps, copying?: true): any {
        if (props instanceof Base) {
            return props.ToJSON(copying)
        } else if (Array.isArray(props)) {
            return props.map(el => {
                return this.GetProps(el, copying)
            })
        } else if (props instanceof Object) {
            const prop: any = {}
            for (const key in props) {
                prop[key] = this.GetProps(props[key], copying)
            }
            return prop
        }
        return props
    }
    SetProps(props: IActionProps) {
        for (const key in props) {
            this.props[key] = props[key]
        }
    }
    ToJSON(copying?: true): IFlowType {
        return {
            type: this.constructor.name as IActionType,
            ...(copying ? {} : {activityId: this.guid}),
            properties: this.GetProps(this.props, copying) as IActionProps,
        }
    }
    Root(): Base {
        return this.parent ? this.parent.Root() : this
    }
    ForceRendering() {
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
            if (where) newSequence.props.activities.push(oldActivity, action)
            else newSequence.props.activities.push(action, oldActivity)
            newActivity = newSequence
        }
        newActivity.parent = this as unknown as IActionParent
        return newActivity
    }
    Remove(needRendering: boolean = true) {
        if (!this.parent) return
        this.parent.RemoveChild(this.guid)
        if (needRendering) this.ForceRendering()
    }
    Search(guid: string): Base | undefined {
        if (this.guid === guid) return this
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