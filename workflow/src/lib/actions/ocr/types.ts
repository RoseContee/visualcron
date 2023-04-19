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
    searchString: string,
    ocrLang: string,
    isCaseSensitive: boolean
}

class OCRSearchTextAndClick extends OCR {
    data: IOCRSearchTextAndClickData
    constructor(index: number) {
        super(index)
        this.data = {
            searchString: '',
            ocrLang: 'eng',
            isCaseSensitive: false
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IOCRSearchTextAndHoverData {
    searchString: string,
    ocrLang: string,
    isCaseSensitive: boolean
}

class OCRSearchTextAndHover extends OCR {
    data: IOCRSearchTextAndHoverData
    constructor(index: number) {
        super(index)
        this.data = {
            searchString: '',
            ocrLang: 'eng',
            isCaseSensitive: false
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IOCRRecognizeAndGetTextData {
    searchString: string,
    ocrLang: string,
    isCaseSensitive: boolean
}

class OCRRecognizeAndGetText extends OCR {
    data: IOCRRecognizeAndGetTextData
    constructor(index: number) {
        super(index)
        this.data = {
            searchString: '',
            ocrLang: 'eng',
            isCaseSensitive: false
        }
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IOCRWaitForTextData {
    searchString: string,
    ocrLang: string,
    isCaseSensitive: boolean
}

class OCRWaitForText extends OCR {
    data: IOCRWaitForTextData
    constructor(index: number) {
        super(index)
        this.data = {
            searchString: '',
            ocrLang: 'eng',
            isCaseSensitive: false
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