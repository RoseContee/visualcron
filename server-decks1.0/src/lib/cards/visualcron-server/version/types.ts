import Card from '../../base'


interface IVisualcronVersionData {
    version: string,
    date: string
}

class VisualcronVersion extends Card {
    data: IVisualcronVersionData
    constructor(index: number) {
        super(index)
        this.title = 'Server version'
        this.data = {
            version: '',
            date: ''
        }
    }
}


export { VisualcronVersion }
export { type IVisualcronVersionData }