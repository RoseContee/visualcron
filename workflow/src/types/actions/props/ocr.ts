interface IOCRSearchTextAndClickProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}

interface IOCRSearchTextAndHoverProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}

interface IOCRRecognizeAndGetTextProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}

interface IOCRWaitForTextProps {
    displayName?: string
    searchString?: string,
    ocrLang?: string,
    isCaseSensitive?: boolean
    [key: string]: any
}


export {
    type IOCRSearchTextAndClickProps, type IOCRSearchTextAndHoverProps,
    type IOCRRecognizeAndGetTextProps, type IOCRWaitForTextProps
}