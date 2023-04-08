import { IMenuGroup } from '../../index'
import { Menu as Chart } from './chart'

const Menu: IMenuGroup = {
    title: 'ROI',
    items: [
        {
            title: 'Total amount',
            type: 'VisualCronROIAmount'
        },
        {
            title: 'Total time',
            type: 'VisualCronROITime'
        },
        Chart
    ]
}
export default Menu