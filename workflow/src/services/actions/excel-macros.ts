import Action from './_action'
import { IExcelMacrosRunMacroProps } from '../../types'


class ExcelMacros extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class ExcelMacrosRunMacro extends ExcelMacros {
    props: IExcelMacrosRunMacroProps
    constructor(guid: string) {
        super(guid)
        this.needAction = 'Excel'
        this.props = {}
    }
    GetError(): string {
        const error = this.props.macroName ? ''
            : `The 'MacroName' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}

export { ExcelMacrosRunMacro }