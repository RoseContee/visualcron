import Base from '../../base'


type IVisualcronROIAmountData = null

class VisualcronROIAmount extends Base {
    data: IVisualcronROIAmountData
    constructor() {
        super()
        this.title = 'ROI Total amount'
        this.setting = true
        this.data = null
    }
}


type IVisualcronROITimeData = null

class VisualcronROITime extends Base {
    data: IVisualcronROITimeData
    constructor() {
        super()
        this.title = 'ROI Total time'
        this.setting = true
        this.data = null
    }
}


export {
    VisualcronROIAmount, VisualcronROITime,
}
export {
    type IVisualcronROIAmountData, type IVisualcronROITimeData,
}