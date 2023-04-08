import { IMenuGroup } from '../../index'

const Menu: IMenuGroup = {
    title: 'MFT',
    items: [
        {
            title: 'Number of MFT servers',
            type: 'VisualCronMFTServers'
        },
        {
            title: 'Number of connected users',
            type: 'VisualCronMFTUsers'
        }
    ]
}
export default Menu