import { Base } from '../base'
import { IBlockAreaIndex } from '../index'
import Data from './data'

class Conditions extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IConditionsIfProperties {
    leftOperand: string,
    operatorType: string,
    rightOperand: string,
    valueType: string,
    then: Base | null,
    else: Base | null,
    [key: string]: any
}
type IConditionsIfBodyField = 'then' | 'else'

class ConditionsIf extends Conditions {
    data: IConditionsIfProperties
    properties: IConditionsIfProperties
    constructor(index: number) {
        super(index)
        this.width = 275
        this.data = {
            leftOperand: 'Value 1',
            operatorType: 'Equal',
            rightOperand: 'Value 2',
            valueType: 'String',
            then: null,
            else: null
        }
        this.properties = {
            leftOperand: 'Value 1',
            operatorType: 'Equal',
            rightOperand: 'Value 2',
            valueType: 'String',
            then: null,
            else: null
        }
    }
    AddActivity(which: IConditionsIfBodyField, where: IBlockAreaIndex, action: Base) {
        this.data[which] = super.GetNewActivity(action, where, this.data[which])
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.then?.index === index) this.data.then = null
        else if (this.data.else?.index === index) this.data.else = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.then?.Search(index)
            ?? this.data.else?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.then?.CheckError()
        this.data.else?.CheckError()
    }
}


interface IConditionsSwitchCaseItem {
    value: string, activity: Base | null
}
interface IConditionsSwitchData {
    expression: string,
    default: Base | null
    cases: Array<IConditionsSwitchCaseItem>
}

class ConditionsSwitch extends Conditions {
    data: IConditionsSwitchData
    constructor(index: number) {
        super(index)
        this.width = 400
        this.type = 'Switch<String>'
        this.data = {
            expression: '"value"',
            default: null,
            cases: []
        }
    }
    AddNewCase(value: string) {
        this.data.cases.push({value: value, activity: null})
        this.data.cases = Array.from(this.data.cases)
    }
    UpdateCaseValue(index: number, value: string) {
        this.data.cases[index].value = value
    }
    AddActivity(which: number, where: IBlockAreaIndex, action: Base) {
        const activity = !which ? this.data.default
                    : this.data.cases[which - 1]?.activity
        const newActivity = super.GetNewActivity(action, where, activity)
        if (!which) this.data.default = newActivity
        else {
            this.data.cases = this.data.cases.map((el: IConditionsSwitchCaseItem, index: number) => {
                if (index === which - 1) el.activity = newActivity
                return el
            })
        }
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.default?.index === index) this.data.default = null
        else this.RemoveChildFromCases(index)
    }
    RemoveChildFromCases(index: number) {
        this.data.cases = this.data.cases.map((el: IConditionsSwitchCaseItem) => {
            if (el.activity?.index === index) el.activity = null
            return el
        })
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.default?.Search(index)
            ?? this.SearchFromCases(index)
    }
    SearchFromCases(index: number): Base | undefined {
        let action: Base | undefined
        for (let i = 0; i < this.data.cases.length; i++) {
            if ((action = this.data.cases[i].activity?.Search(index))) return action
        }
        return undefined
    }
    CheckError() {
        super.CheckError()
        this.data.default?.CheckError()
        for (let i = 0; i < this.data.cases.length; i++) {
            this.data.cases[i].activity?.CheckError()
        }
    }
}


export { ConditionsIf, ConditionsSwitch }
export {
    type IConditionsIfProperties, type IConditionsSwitchData
}
export {
    type IConditionsIfBodyField
}