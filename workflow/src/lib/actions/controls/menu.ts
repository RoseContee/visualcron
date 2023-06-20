import { IActionGroup } from '../index'

import IconInvoke from '../../../assets/icons/actions/controls/invoke.png'
import IconSetValue from '../../../assets/icons/actions/controls/set-value.png'
import IconGetValue from '../../../assets/icons/actions/controls/get-value.png'
import IconSelectionSate from '../../../assets/icons/actions/controls/selection-state.png'
import IconExpandCollapse from '../../../assets/icons/actions/controls/expand-collapse.png'
import IconSetFocus from '../../../assets/icons/actions/controls/set-focus.png'

const Menu: IActionGroup = {
    title: 'Controls',
    actions: {
        ControlsInvoke: {
            icon: IconInvoke,
            title: 'Invoke',
            tooltip: `Find the specified element, and do Invoke action. If the specified element is not found or don't support Invoke patter, the action will throw an exception.`
        },
        ControlsSetValue: {
            icon: IconSetValue,
            title: 'Set Value',
            tooltip: `Find the specified element, and set the value to the element. If the specified element is not found or don't support Value pattern or element value is ReadOnly, the action will throw an exception.`
        },
        ControlsGetValue: {
            icon: IconGetValue,
            title: 'Get Value',
            tooltip: `Find the specified element, get the value of the element, and save to the specified variable. If the specified element is not found or don't support Value pattern, the action will throw an exception.`
        },
        ControlsSelectionState: {
            icon: IconSelectionSate,
            title: 'Selection State',
            tooltip: `Find the specified element, and set the selection to the element. If the specified element is not found, or don't support SelectionItem pattern, the action will throw an exception.`
        },
        ControlsExpandCollapse: {
            icon: IconExpandCollapse,
            title: 'Expand/Collapse',
            tooltip: `Find the specified element, and do Expand or Collapse action. If the specified element is not found or don't support Expand/Collapse pattern, the action will throw an exception.`
        },
        ControlsSetFocus: {
            icon: IconSetFocus,
            title: 'Set Focus',
            tooltip: 'Get the element, window provided by parent, and set focus to it.'
        }
    }
}

export default Menu