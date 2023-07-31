import Card from '../../base'


type IVisualcronROIAmountData = number
interface IVisualcronROIAmountSettings {
    from: string,
    to: string
}

class VisualcronROIAmount extends Card {
    data: IVisualcronROIAmountData
    settings: IVisualcronROIAmountSettings
    constructor(index: number) {
        super(index)
        this.title = 'ROI Total amount'
        this.data = 0
        this.settings = {
            from: '',
            to: ''
        }
    }
}


type IVisualcronROITimeData = number
interface IVisualcronROITimeSettings {
    from: string,
    to: string
}

class VisualcronROITime extends Card {
    data: IVisualcronROITimeData
    settings: IVisualcronROITimeSettings
    constructor(index: number) {
        super(index)
        this.title = 'ROI Total time'
        this.data = 0
        this.settings = {
            from: '',
            to: ''
        }
    }
}


export {
    VisualcronROIAmount, VisualcronROITime,
}
export {
    type IVisualcronROIAmountData, type IVisualcronROITimeData,
}
export {
    type IVisualcronROIAmountSettings, type IVisualcronROITimeSettings
}