import Base from '../../base'


type IVisualcronServerHealthData = number

class VisualcronServerHealth extends Base {
    data: IVisualcronServerHealthData
    constructor(index: number) {
        super(index)
        this.title = 'Server health'
        this.data = 0
    }
}


type IVisualcronServerHealthChartData = Array<{
    x: string,
    y: number
}>

class VisualcronServerHealthChart extends Base {
    data: IVisualcronServerHealthChartData
    constructor(index: number) {
        super(index)
        this.title = 'Server health chart'
        this.data = []
    }
}


type IVisualcronServerHealthLogData = Array<{
    date: string,
    health: 1 | 2 | 3 | 4 | 5,
    server: string,
    reason: string
}>

class VisualcronServerHealthLog extends Base {
    data: IVisualcronServerHealthLogData
    constructor(index: number) {
        super(index)
        this.title = 'Server health log history'
        this.height = 90
        this.data = []
    }
}


export {
    VisualcronServerHealth, VisualcronServerHealthChart,
    VisualcronServerHealthLog
}
export {
    type IVisualcronServerHealthData, type IVisualcronServerHealthChartData,
    type IVisualcronServerHealthLogData
}