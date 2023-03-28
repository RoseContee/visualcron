import IconClick from '../../../assets/icons/controls/mouse/click.png'
import IconDoubleClick from '../../../assets/icons/controls/mouse/double-click.png'
import IconMouseMove from '../../../assets/icons/controls/mouse/mouse-move.png'
import IconMouseKey from '../../../assets/icons/controls/mouse/mouse-key.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    MouseClick: {
        icon: IconClick,
        title: 'Click',
        tooltip: `Find the specified element, and simulate a mouse click. Check 'ClickManually' to simulate a mouse click by specific position. If the specified element is no found, the action will throw an exception.`
    },
    MouseDoubleClick: {
        icon: IconDoubleClick,
        title: 'Double Click',
        tooltip: `Find the specified element, and simulate a mouse double click. Check 'ClickManually' to simulate a mouse double click by specific position. If the specified element is not found, the action will throw an exception.`
    },
    MouseMouseMove: {
        icon: IconMouseMove,
        title: 'Mouse Move',
        tooltip: `Find the specified element, and simulate a mouse move. Check 'UseManual' to simulate a mouse move by specific position. If the specified element is not found, the action will throw an exception.`
    },
    MouseMouseKey: {
        icon: IconMouseKey,
        title: 'Mouse Key',
        tooltip: `Find the specified element, and simulate a mouse key pressing. Check 'ClickManually' to simulate a mouse key pressing by specific position. If the specified element is not found, the action will throw an exception.`
    }
}

export default Data