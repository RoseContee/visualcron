import { IMenuGroup } from '../../index'

const Menu: IMenuGroup = {
    title: 'Health',
    items: [
        {
            title: 'Server health',
            type: 'VisualCronServerHealth'
        },
        {
            title: 'Server health chart',
            type: 'VisualCronServerHealthChart'
        },
        {
            title: 'Server health log history',
            type: 'VisualCronServerHealthLog'
        }
    ]
}
export default Menu