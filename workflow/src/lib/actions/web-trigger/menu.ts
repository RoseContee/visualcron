import { IActionGroup } from '../index'

import IconElementAttributeChanged from '../../../assets/icons/actions/web-trigger/element-attribute-changed.png'

const Menu: IActionGroup = {
    title: 'Web Trigger',
    actions: {
        WebTriggerElementAttributeChanged: {
            icon: IconElementAttributeChanged,
            title: 'Element attribute changed',
            tooltip: 'Wait for the specified web element\'s attribute to change.'
        }
    }
}

export default Menu