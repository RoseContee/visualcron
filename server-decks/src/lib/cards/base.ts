import { ICardData, ICardSettings } from './index'

class Base {
    index: number
    title: string
    height?: number
    data: ICardData
    settings?: ICardSettings
    constructor(index: number) {
        this.index = index
        this.title = ''
        this.data = null
    }
}
export default Base