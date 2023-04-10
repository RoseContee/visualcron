import Base from '../../../base'


type IVisualcronROIChartAmountData = null

class VisualcronROIChartAmount extends Base {
    data: IVisualcronROIChartAmountData
    constructor(index: number) {
        super(index)
        this.title = 'ROI Amount chart'
        this.setting = true
        this.data = null
    }
}


type IVisualcronROIChartTimeData = null

class VisualcronROIChartTime extends Base {
    data: IVisualcronROIChartTimeData
    constructor(index: number) {
        super(index)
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