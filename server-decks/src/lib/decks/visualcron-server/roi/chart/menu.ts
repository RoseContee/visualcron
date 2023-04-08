import { IMenuGroup } from '../../../index'

const Menu: IMenuGroup = {
    title: 'Chart',
    items: [{
        title: 'Amount',
        type: 'VisualCronROIChartAmount'
    }, {
        title: 'Time',
        type: 'VisualCronROIChartTime'
    }]
}
export default Menu