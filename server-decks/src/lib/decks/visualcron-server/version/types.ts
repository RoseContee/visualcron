import Base from '../../base'


interface IVisualcronVersionData {
    version: string,
    date: string
}

class VisualcronVersion extends Base {
    data: IVisualcronVersionData
    constructor() {
        super()
        this.title = 'Server version'
        this.data = {
            version: '',
            date: ''
        }
    }
}


export { VisualcronVersion }
export { type IVisualcronVersionData }