import Action from './_action'
import {
    IOCRSearchTextAndClickProps, IOCRSearchTextAndHoverProps,
    IOCRRecognizeAndGetTextProps, IOCRWaitForTextProps
} from '../../types'


class OCR extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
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