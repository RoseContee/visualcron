import {
    OtherSequence, ExcelAttachToExcel, ExcelNewExcel,
    AppService, ActionService, PropertiesService, MenuService
} from '..'
import {
    IActionProps,
    IActionParent, IActionType,
    INeedAction, IBlockAreaIndex,
    IFlowType,
    IPropertyType
} from '../../types'


class Action {
    parent: IActionParent | null
    guid: string
    icon?: string
    minWidth?: number
    tooltipType?: string
    emptyBody?: true
    collapsed: boolean
    error: string
    needAction?: INeedAction //need additional action(parent) only when drop in Sequence
    props: IActionProps
    constructor(guid: string) {
        const actionType = this.constructor.name as IActionType
        this.parent = null
        this.guid = guid
        this.icon = MenuService.getIcon(actionType)
        this.collapsed = false
        this.error = ''
        this.props = {}
        this.InitProps(PropertiesService.properties(actionType), false)
    }
    NewAction(flow: IFlowType | null) {
        if (flow) {
            const action = ActionService.newAction(flow.type)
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
        if (props instanceof Action) {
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
    ForceRendering() {
        AppService.root().CheckError()
        AppService.render()
    }
    InitProps(properties?: Array<IPropertyType>, needRendering: boolean = true) {
        if (!properties) return
        properties.forEach(el => {
            if (this.props[el.name] === undefined) {
                this.props[el.name] = PropertiesService.defaultValue(el)
            }
        })
        if (needRendering) this.ForceRendering()
    }
    GetProp(key: string) {
        return this.props[key]
    }
    SetProp(key: string, value?: string | number | boolean | null) {
        this.props[key] = value
        this.ForceRendering()
    }
    ToggleCollapse() {
        this.collapsed = !this.collapsed
    }
    GetNewActivity(action: Action, where?: IBlockAreaIndex, oldActivity?: Action | null): Action {
        //Remove action from flow list when moving in flow.
        action.Remove(false)

        let newActivity = action
        if (oldActivity) {
            const newSequence = ActionService.newAction(OtherSequence.name as IActionType) as OtherSequence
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
        if (needRendering) {
            ActionService.selectAction(AppService.root().guid)
            this.ForceRendering()
        }
    }
    Search(guid: string): Action | undefined {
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


export default Action