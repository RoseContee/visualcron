import { IDeckData } from './index'

class Base {
    title: string
    setting: boolean
    height?: number
    data: IDeckData
    constructor() {
        this.title = ''
        this.setting = false
        this.data = null
    }
}
export default Base