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


interface IOCRSearchTextAndClickData {
    text: string,
    language: string,
    caseSensitive: boolean
}

class OCRSearchTextAndClick extends OCR {
    data: IOCRSearchTextAndClickData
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


interface IOCRSearchTextAndHoverData {
    text: string,
    language: string,
    caseSensitive: boolean
}

class OCRSearchTextAndHover extends OCR {
    data: IOCRSearchTextAndHoverData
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


interface IOCRRecognizeAndGetTextData {
    text: string,
    language: string,
    caseSensitive: boolean
}

class OCRRecognizeAndGetText extends OCR {
    data: IOCRRecognizeAndGetTextData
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


interface IOCRWaitForTextData {
    text: string,
    language: string,
    caseSensitive: boolean
}

class OCRWaitForText extends OCR {
    data: IOCRWaitForTextData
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
export {
    type IOCRSearchTextAndClickData, type IOCRSearchTextAndHoverData,
    type IOCRRecognizeAndGetTextData, type IOCRWaitForTextData
}