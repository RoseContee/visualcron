import { IMenuItem } from '../../index'

const Menu: IMenuItem = {
    title: 'Clients',
    items: [
        {
            title: 'Clients connections list',
            type: 'VisualcronClientsList'
        },
        {
            title: 'Clients connections count',
            type: 'VisualcronClientsCount'
        }
    ]
}
export default Menu