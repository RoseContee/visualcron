import { Base } from '../base'

class OCR extends Base {
    constructor(index: number) {
        super(index)
        this.width = 320
    }
}


interface IOCRSearchTextAndClickProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}

class OCRSearchTextAndClick extends OCR {
    props: IOCRSearchTextAndClickProps
    constructor(index: number) {
        super(index)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IOCRSearchTextAndHoverProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}

class OCRSearchTextAndHover extends OCR {
    props: IOCRSearchTextAndHoverProps
    constructor(index: number) {
        super(index)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IOCRRecognizeAndGetTextProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}

class OCRRecognizeAndGetText extends OCR {
    props: IOCRRecognizeAndGetTextProps
    constructor(index: number) {
        super(index)
        this.props = {}
    }
    GetError(): string {
        return this.GetProcessNameRequireError()
    }
}


interface IOCRWaitForTextProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}

class OCRWaitForText extends OCR {
    props: IOCRWaitForTextProps
    constructor(index: number) {
        super(index)
        this.props = {}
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
    type IOCRSearchTextAndClickProps, type IOCRSearchTextAndHoverProps,
    type IOCRRecognizeAndGetTextProps, type IOCRWaitForTextProps
}