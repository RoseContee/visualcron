import { Base } from '../base'
import Data from './data'

class OCR extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class OCRSearchTextAndClick extends OCR {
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
class OCRSearchTextAndHover extends OCR {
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
class OCRRecognizeAndGetText extends OCR {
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
class OCRWaitForText extends OCR {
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
    OCRSearchTextAndClick, OCRSearchTextAndHover,
    OCRRecognizeAndGetText, OCRWaitForText
}