import { Base } from '../index'
import Data from './data'

class OCR extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class SearchTextAndClick extends OCR {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class SearchTextAndHover extends OCR {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class RecognizeAndGetText extends OCR {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}
class WaitForText extends OCR {
    constructor(index: number) {
        super(index)
        this.data = {
            text: '',
            language: 'eng',
            caseSensitive: false
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}

export {
    SearchTextAndClick, SearchTextAndHover, RecognizeAndGetText, WaitForText
}