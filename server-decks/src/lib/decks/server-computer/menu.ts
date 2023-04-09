import { IMenuItem } from '../index'
import { Menu as OperatingSystem } from './operating-system'
import { Menu as Network } from './network'

import IconServerComputer from '../../../assets/icons/server-computer.png'

const Menu: IMenuItem = {
    icon: IconServerComputer,
    title: 'Server Computer',
    items: [
        OperatingSystem,
        Network,
        {
            title: 'CPU usage',
            type: 'ServerCPUUsage'
        },
        {
            title: 'Memory usage',
            type: 'ServerMemoryUsage'
        },
        {
            title: 'Uptime',
            type: 'ServerUptime'
        },
        {
            title: 'Computer info',
            type: 'ServerComputerInfo'
        }
    ]
}
export default Menu