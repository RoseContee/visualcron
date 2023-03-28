import IconAttachWindow from '../../../assets/icons/controls/windows/attach-window.png'
import IconGetActiveWindow from '../../../assets/icons/controls/windows/get-active-window.png'
import IconCloseWindow from '../../../assets/icons/controls/windows/close-window.png'
import IconHideWindow from '../../../assets/icons/controls/windows/hide-window.png'
import IconShowWindow from '../../../assets/icons/controls/windows/show-window.png'
import IconMaximizeWindow from '../../../assets/icons/controls/windows/maximize-window.png'
import IconMinimizeWindow from '../../../assets/icons/controls/windows/minimize-window.png'
import IconRestoreWindow from '../../../assets/icons/controls/windows/restore-window.png'
import IconResizeWindow from '../../../assets/icons/controls/windows/resize-window.png'
import IconMoveWindow from '../../../assets/icons/controls/windows/move-window.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    WindowsAttachWindow: {
        icon: IconAttachWindow,
        title: 'Attach Window',
        tooltip: 'Find the specified window, and provide it to the body of action. For example, in action body we can use other window actions, and in the case not need search a window, will be used the window of provided by parent. Specify the search properties to override and search specific window. If the specified window is not found, the action will throw an exception.'
    },
    WindowsGetActiveWindow: {
        icon: IconGetActiveWindow,
        title: 'Get Active Window',
        tooltip: 'Gets the active window and provide it to the body of action. For example, in action body we can use other window actions, and in this case not need search a window, will be used the window of provided by parent. If the specified window is not found, the action will throw an exception.'
    },
    WindowsCloseWindow: {
        icon: IconCloseWindow,
        title: 'Close Window',
        tooltip: 'Find the specifed window, and close it. If the specified window is not found, the action will throw an exception.'
    },
    WindowsHideWindow: {
        icon: IconHideWindow,
        title: 'Hide Window',
        tooltip: 'Find the specifed window, and hide it. If the specified window is not found, the action will throw an exception.'
    },
    WindowsShowWindow: {
        icon: IconShowWindow,
        title: 'Show Window',
        tooltip: 'Find the specifed window, and show it. If the specified window is not found, the action will throw an exception.'
    },
    WindowsMaximizeWindow: {
        icon: IconMaximizeWindow,
        title: 'Maximize Window',
        tooltip: 'Find the specifed window, and maximize it. If the specified window is not found, the action will throw an exception.'
    },
    WindowsMinimizeWindow: {
        icon: IconMinimizeWindow,
        title: 'Minimize Window',
        tooltip: 'Find the specifed window, and minimize it. If the specified window is not found, the action will throw an exception.'
    },
    WindowsRestoreWindow: {
        icon: IconRestoreWindow,
        title: 'Restore Window',
        tooltip: 'Find the specifed window, and restore it. If the specified window is not found, the action will throw an exception.'
    },
    WindowsResizeWindow: {
        icon: IconResizeWindow,
        title: 'Resize Window',
        tooltip: 'Find the specifed window, and resize it to the specified size. If the specified window is not found, the action will throw an exception.'
    },
    WindowsMoveWindow: {
        icon: IconMoveWindow,
        title: 'Move Window',
        tooltip: 'Find the specifed window, and move it to the specified position. If the specified window is not found, the action will throw an exception.'
    }
}

export default Data