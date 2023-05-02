import { IActionGroup } from '../index'

import IconRunMacro from '../../../assets/icons/actions/excel-macros/run-macro.png'

const Menu: IActionGroup = {
    title: 'Excel Macros',
    actions: {
        ExcelMacrosRunMacro: {
            icon: IconRunMacro,
            title: 'Run Macro',
            tooltip: 'Run excel macro with arguments.'
        }
    }
}

export default Menu