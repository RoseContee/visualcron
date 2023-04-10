import Base from '../../base'


interface IVisualcronVersionData {
    version: string,
    date: string
}

class VisualcronVersion extends Base {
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