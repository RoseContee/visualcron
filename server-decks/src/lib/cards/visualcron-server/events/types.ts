import Base from '../../base'


type IVisualcronServerEventsData = Array<{
    date: string,
    server: string,
    type: string,
    message: string
}>

class VisualcronServerEvents extends Base {
    data: IVisualcronServerEventsData
    constructor(index: number) {
        super(index)
        this.title = 'Server events'
        this.height = 90
        this.data = []
    }
}


export { VisualcronServerEvents }
export { type IVisualcronServerEventsData }