import { Base } from '../base'

class OCR extends Base {
    constructor(guid: string) {
        super(guid)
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
    constructor(guid: string) {
        super(guid)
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
    constructor(guid: string) {
        super(guid)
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
    constructor(guid: string) {
        super(guid)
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
    constructor(guid: string) {
        super(guid)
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