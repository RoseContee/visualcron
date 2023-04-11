import { IDeckData, IDeckSettings } from './index'

class Base {
    index: number
    title: string
    height?: number
    data: IDeckData
    settings?: IDeckSettings
    constructor(index: number) {
        this.index = index
        this.title = ''
        this.data = null
    }
}
export default Base