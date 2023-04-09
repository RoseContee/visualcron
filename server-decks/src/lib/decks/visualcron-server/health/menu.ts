import { IMenuItem } from '../../index'

const Menu: IMenuItem = {
    title: 'Health',
    items: [
        {
            title: 'Server health',
            type: 'VisualcronServerHealth'
        },
        {
            title: 'Server health chart',
            type: 'VisualcronServerHealthChart'
        },
        {
            title: 'Server health log history',
            type: 'VisualcronServerHealthLog'
        }
    ]
}
export default Menu