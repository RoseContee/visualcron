import { Base } from '../base'
import Data from './data'

class ExcelMacros extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IExcelMacrosRunMacroData {
    macroName: string,
    arguments: string,
    argumentDelimiter: string
}

class ExcelMacrosRunMacro extends ExcelMacros {
    data: IExcelMacrosRunMacroData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            macroName: '',
            arguments: '',
            argumentDelimiter: ','
        }
    }
    GetError(): string {
        const error = this.data.macroName ? ''
            : `The 'MacroName' field must be filled.`
        return `${error ? `${error}\n` : ''}${this.GetExcelActionsError()}`
    }
}


export { ExcelMacrosRunMacro }
export { type IExcelMacrosRunMacroData }