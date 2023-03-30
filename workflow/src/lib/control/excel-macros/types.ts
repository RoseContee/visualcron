import { Base } from '../base'
import Data from './data'

class ExcelMacros extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IExcelMacrosRunMacroData {}

class ExcelMacrosRunMacro extends ExcelMacros {
    data: IExcelMacrosRunMacroData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
}


export { ExcelMacrosRunMacro }
export { type IExcelMacrosRunMacroData }