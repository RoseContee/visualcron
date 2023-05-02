import { Base } from '../base'

class ExcelMacros extends Base {
    constructor(index: number) {
        super(index)
        this.width = 320
    }
}


interface IExcelMacrosRunMacroProps {
    displayName?: string
    macroName?: string
    arguments?: string
    argumentDelimiter?: string
    [key: string]: any
}

class ExcelMacrosRunMacro extends ExcelMacros {
    props: IExcelMacrosRunMacroProps
    constructor(index: number) {
        super(index)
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
export { type IExcelMacrosRunMacroProps }