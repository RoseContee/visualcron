import { IMenuItem } from '../index'
import { Menu as Clients } from './clients'
import { Menu as Version } from './version'
import { Menu as Events } from './events'
import { Menu as Jobs } from './jobs'
import { Menu as MFT } from './mft'
import { Menu as Health } from './health'
import { Menu as ROI } from './roi'

import IconVisualcronServer from '../../../assets/icons/visualcron-server.png'

const Menu: IMenuItem = {
    icon: IconVisualcronServer,
    title: 'Visualcron Server',
    items: [
        Clients,
        Version,
        Events,
        Jobs,
        MFT,
        Health,
        ROI,
        {
            title: 'CPU usage',
            type: 'VisualcronCPUUsage'
        },
        {
            title: 'Memory usage',
            type: 'VisualcronMemoryUsage'
        }, {
            title: 'Uptime',
            type: 'VisualcronUptime'
        }, {
            title: 'Database statistics',
            type: 'VisualcronDatabase'
        }, {
            title: 'Messages sent/received',
            type: 'VisualcronMessages'
        }, {
            title: 'Data sent/received',
            type: 'VisualcronData'
        }, {
            title: 'Roles',
            type: 'VisualcronRoles'
        }, {
            title: 'Server license',
            type: 'VisualcronLicense'
        }
    ]
}
export default Menu