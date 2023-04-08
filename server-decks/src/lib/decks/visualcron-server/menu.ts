import { IMenuGroup } from '../index'
import { Menu as Clients } from './clients'
import { Menu as Version } from './version'
import { Menu as Events } from './events'
import { Menu as Jobs } from './jobs'
import { Menu as MFT } from './mft'
import { Menu as Health } from './health'
import { Menu as ROI } from './roi'

const Menu: IMenuGroup = {
    title: 'Version',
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
            type: 'VisualCronCPUUsage'
        },
        {
            title: 'Memory usage',
            type: 'VisualCronMemoryUsage'
        }, {
            title: 'Uptime',
            type: 'VisualCronUptime'
        }, {
            title: 'Database statistics',
            type: 'VisualCronDatabase'
        }, {
            title: 'Messages sent/received',
            type: 'VisualCronMessages'
        }, {
            title: 'Data sent/received',
            type: 'VisualCronData'
        }, {
            title: 'Roles',
            type: 'VisualCronRoles'
        }, {
            title: 'Server license',
            type: 'VisualCronLicense'
        }
    ]
}
export default Menu