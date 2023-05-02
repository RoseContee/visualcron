import { IActionGroup } from '../index'

import IconSetVariable from '../../../assets/icons/actions/variables/set-variable.png'

const Menu: IActionGroup = {
    title: 'Variables',
    actions: {
        VariablesSetVariable: {
            icon: IconSetVariable,
            title: 'Set Variable',
            tooltip: 'Sets the value to specifed variable.'
        }
    }
}

export default Menu