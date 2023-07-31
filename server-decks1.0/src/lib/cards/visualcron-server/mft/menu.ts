import { IMenuItem } from '../../index'

const Menu: IMenuItem = {
    title: 'MFT',
    items: [
        {
            title: 'Number of MFT servers',
            type: 'VisualcronMFTServers'
        },
        {
            title: 'Number of connected users',
            type: 'VisualcronMFTUsers'
        }
    ]
}
export default Menu