import { IActionGroup } from '../index'

import IconTakeScreenshot from '../../../assets/icons/actions/image/take-screenshot.png'

const Menu: IActionGroup = {
    title: 'Image',
    actions: {
        ImageTakeScreenshot: {
            icon: IconTakeScreenshot,
            title: 'Take Screenshot',
            tooltip: 'Take a screenshot of the entire screen, specific monitor, specific window, specific element or by specific rectangle, and save it to Clipboard or the specified file.'
        }
    }
}

export default Menu