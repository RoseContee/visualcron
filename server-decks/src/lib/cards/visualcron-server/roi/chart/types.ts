import Card from '../../../base'


type IVisualcronROIChartAmountData = null
interface IVisualcronROIChartAmountSettings {
    from: string,
    to: string,
    typeOptions: Array<{text: string, value: string}>
    type: string,
    accumulate: boolean
}

class VisualcronROIChartAmount extends Card {
    data: IVisualcronROIChartAmountData
    settings: IVisualcronROIChartAmountSettings
    constructor(index: number) {
        super(index)
        this.title = 'ROI Amount chart'
        this.data = null
        this.settings = {
            from: '',
            to: '',
            typeOptions: [
                {text: 'None', value: ''},
                {text: 'Job', value: 'job'},
                {text: 'Day', value: 'day'},
                {text: 'Week', value: 'week'},
                {text: 'Month', value: 'month'},
                {text: 'Year', value: 'year'},
            ],
            type: '',
            accumulate: false
        }
    }
}


type IVisualcronROIChartTimeData = null
interface IVisualcronROIChartTimeSettings {
    from: string,
    to: string,
    typeOptions: Array<{text: string, value: string}>
    type: string,
    accumulate: boolean
}

class VisualcronROIChartTime extends Card {
    data: IVisualcronROIChartTimeData
    settings: IVisualcronROIChartTimeSettings
    constructor(index: number) {
        super(index)
        this.title = 'ROI Time chart'
        this.data = null
        this.settings = {
            from: '',
            to: '',
            typeOptions: [
                {text: 'None', value: ''},
                {text: 'Job', value: 'job'},
                {text: 'Day', value: 'day'},
                {text: 'Week', value: 'week'},
                {text: 'Month', value: 'month'},
                {text: 'Year', value: 'year'},
            ],
            type: '',
            accumulate: false
        }
    }
}


export {
    VisualcronROIChartAmount, VisualcronROIChartTime,
}
export {
    type IVisualcronROIChartAmountData, type IVisualcronROIChartTimeData,
}
export {
    type IVisualcronROIChartAmountSettings, type IVisualcronROIChartTimeSettings
}