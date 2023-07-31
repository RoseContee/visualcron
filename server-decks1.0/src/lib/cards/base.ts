import { ICardData, ICardSettings } from './index'

class Base {
    index: number
    title: string
    height?: number
    collapsed: boolean
    data: ICardData
    settings?: ICardSettings
    constructor(index: number) {
        this.index = index
        this.title = ''
        this.collapsed = false
        this.data = null
    }
    ToggleCollapse() {
        this.collapsed = !this.collapsed
    }
}

export default Base