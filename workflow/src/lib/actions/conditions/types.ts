import { Base } from '../base'
import { IBlockAreaIndex } from '../index'

class Conditions extends Base {
}


interface IConditionsIfProps {
    displayName?: string
    leftOperand?: string
    operatorType?: string
    rightOperand?: string
    valueType?: string
    then: Base | null
    else: Base | null
    [key: string]: any
}
type IConditionsIfBodyField = 'then' | 'else'

class ConditionsIf extends Conditions {
    props: IConditionsIfProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 275
        this.props = {
            then: null,
            else: null
        }
    }
    SetProps(props: IConditionsIfProps) {
        for (const key in props) {
            if (['then', 'else'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(which: IConditionsIfBodyField, where: IBlockAreaIndex, action: Base) {
        this.props[which] = super.GetNewActivity(action, where, this.props[which])
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.then?.activityId === activityId) this.props.then = null
        else if (this.props.else?.activityId === activityId) this.props.else = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.then?.Search(activityId)
            ?? this.props.else?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.then?.CheckError()
        this.props.else?.CheckError()
    }
}


interface IConditionsSwitchCaseItem {
    value: string
    activity: Base | null
}
interface IConditionsSwitchProps {
    displayName?: string
    expression?: string
    default: Base | null
    cases: Array<IConditionsSwitchCaseItem>
    [key: string]: any
}

class ConditionsSwitch extends Conditions {
    props: IConditionsSwitchProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 400
        this.type = 'Switch<String>'
        this.props = {
            default: null,
            cases: []
        }
    }
    SetProps(props: IConditionsSwitchProps) {
        for (const key in props) {
            if (['default'].includes(key)) {
                props[key] = this.NewAction(props[key])
            } else if (['cases'].includes(key)) {
                props[key] = props.cases.map((el: any) => {
                    return {
                        value: el.value,
                        activity: this.NewAction(el.activity)
                    }
                })
            }
            this.props[key] = props[key]
        }
    }
    AddNewCase(value: string) {
        this.props.cases.push({value: value, activity: null})
        this.props.cases = Array.from(this.props.cases)
    }
    UpdateCaseValue(index: number, value: string) {
        this.props.cases[index].value = value
    }
    AddActivity(which: number, where: IBlockAreaIndex, action: Base) {
        const activity = !which ? this.props.default
                    : this.props.cases[which - 1]?.activity
        const newActivity = super.GetNewActivity(action, where, activity)
        if (!which) this.props.default = newActivity
        else {
            this.props.cases = this.props.cases.map((el: IConditionsSwitchCaseItem, index: number) => {
                if (index === which - 1) el.activity = newActivity
                return el
            })
        }
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.default?.activityId === activityId) this.props.default = null
        else this.RemoveChildFromCases(activityId)
    }
    RemoveChildFromCases(activityId: string) {
        this.props.cases = this.props.cases.map((el: IConditionsSwitchCaseItem) => {
            if (el.activity?.activityId === activityId) el.activity = null
            return el
        })
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.default?.Search(activityId)
            ?? this.SearchFromCases(activityId)
    }
    SearchFromCases(activityId: string): Base | undefined {
        let action: Base | undefined
        for (let i = 0; i < this.props.cases.length; i++) {
            if ((action = this.props.cases[i].activity?.Search(activityId))) return action
        }
        return undefined
    }
    CheckError() {
        super.CheckError()
        this.props.default?.CheckError()
        for (let i = 0; i < this.props.cases.length; i++) {
            this.props.cases[i].activity?.CheckError()
        }
    }
}


export { ConditionsIf, ConditionsSwitch }
export {
    type IConditionsIfProps, type IConditionsSwitchProps
}
export {
    type IConditionsIfBodyField
}