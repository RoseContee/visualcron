import { IMenuGroup } from '../../index'

const Menu: IMenuGroup = {
    title: 'Clients',
    items: [
        {
            title: 'Clients connections list',
            type: 'VisualCronClientsList'
        },
        {
            title: 'Clients connections count',
            type: 'VisualCronClientsCount'
        }
    ]
}
export default Menu