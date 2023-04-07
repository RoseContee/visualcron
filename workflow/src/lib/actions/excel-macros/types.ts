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
    args: string,
    delimiter: string
}

class ExcelMacrosRunMacro extends ExcelMacros {
    data: IExcelMacrosRunMacroData
    constructor(index: number) {
        super(index)
        this.needAction = 'Excel'
        this.data = {
            macroName: '',
            args: '',
            delimiter: ','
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