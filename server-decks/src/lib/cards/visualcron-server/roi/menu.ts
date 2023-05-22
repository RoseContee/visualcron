import { IMenuItem } from '../../index'
import { Menu as Chart } from './chart'

const Menu: IMenuItem = {
    title: 'ROI',
    items: [
        {
            title: 'Total amount',
            type: 'VisualcronROIAmount'
        },
        {
            title: 'Total time',
            type: 'VisualcronROITime'
        },
        Chart
    ]
}
export default Menu