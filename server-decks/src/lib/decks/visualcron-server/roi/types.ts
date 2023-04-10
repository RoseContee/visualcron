import Base from '../../base'


type IVisualcronROIAmountData = number

class VisualcronROIAmount extends Base {
    data: IVisualcronROIAmountData
    constructor(index: number) {
        super(index)
        this.title = 'ROI Total amount'
        this.setting = true
        this.data = 0
    }
}


type IVisualcronROITimeData = number

class VisualcronROITime extends Base {
    data: IVisualcronROITimeData
    constructor(index: number) {
        super(index)
        this.title = 'ROI Total time'
        this.setting = true
        this.data = 0
    }
}


export {
    VisualcronROIAmount, VisualcronROITime,
}
export {
    type IVisualcronROIAmountData, type IVisualcronROITimeData,
}