import Base from '../../../base'


type IVisualcronROIChartAmountData = null

class VisualcronROIChartAmount extends Base {
    data: IVisualcronROIChartAmountData
    constructor() {
        super()
        this.title = 'ROI Amount chart'
        this.setting = true
        this.data = null
    }
}


type IVisualcronROIChartTimeData = null

class VisualcronROIChartTime extends Base {
    data: IVisualcronROIChartTimeData
    constructor() {
        super()
        this.title = 'ROI Time chart'
        this.setting = true
        this.data = null
    }
}


export {
    VisualcronROIChartAmount, VisualcronROIChartTime,
}
export {
    type IVisualcronROIChartAmountData, type IVisualcronROIChartTimeData,
}