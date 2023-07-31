import { IMenuItem } from './index'
import { Menu as ServerComputer } from './server-computer'
import { Menu as VisualcronServer } from './visualcron-server'

const Menu: IMenuItem = {
    title: '',
    items: [ServerComputer, VisualcronServer]
}
export default Menu