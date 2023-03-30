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
type IOCRSearchTextAndClickValueField = 'text' | 'language' | 'caseSensitive'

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
type IOCRSearchTextAndHoverValueField = 'text' | 'language' | 'caseSensitive'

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
type IOCRRecognizeAndGetTextValueField = 'text' | 'language' | 'caseSensitive'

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
type IOCRWaitForTextValueField = 'text' | 'language' | 'caseSensitive'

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
export {
    type IOCRSearchTextAndClickValueField, type IOCRSearchTextAndHoverValueField,
    type IOCRRecognizeAndGetTextValueField, type IOCRWaitForTextValueField
}