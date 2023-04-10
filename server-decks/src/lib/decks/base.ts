import { IDeckData } from './index'

class Base {
    index: number
    title: string
    setting: boolean
    height?: number
    data: IDeckData
    constructor(index: number) {
        this.index = index
        this.title = ''
        this.setting = false
        this.data = null
    }
}
export default Base