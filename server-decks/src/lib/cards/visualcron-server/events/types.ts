import Card from '../../base'


type IVisualcronServerEventsData = Array<{
    date: string,
    server: string,
    type: string,
    message: string
}>

class VisualcronServerEvents extends Card {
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