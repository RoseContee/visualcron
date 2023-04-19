import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    OCRSearchTextAndHover,
    IViewProps
} from '../../../../../lib/actions'


const SearchTextAndHover: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as OCRSearchTextAndHover,
        data = act.data,
        [searchString, setSearchString] = useState(data.searchString),
        [ocrLang, setOCRLang] = useState(data.ocrLang),
        [isCaseSensitive, setIsCaseSensitive] = useState(data.isCaseSensitive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setSearchString(data.searchString)
        setOCRLang(data.ocrLang)
        setIsCaseSensitive(data.isCaseSensitive)
    }

    const onSearchStringChange = (value: string) => {
        data.searchString = value
        resetLayout()
    }

    const onOCRLangChange = (value: string) => {
        data.ocrLang = value
        resetLayout()
    }

    const onIsCaseSensitiveChange = (value: boolean) => {
        data.isCaseSensitive = value
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select a area</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Search text:</span>
                <input type="text" className="form-control"
                    value={searchString}
                    onChange={e => onSearchStringChange(e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">OCR language:</span>
                <input type="text" className="form-control"
                    value={ocrLang}
                    onChange={e => onOCRLangChange(e.target.value)}
                />
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input"
                    checked={isCaseSensitive}
                    onChange={e => onIsCaseSensitiveChange(e.target.checked)}
                />
                <span className="form-check-label ms-1">Is Case Sensitive</span>
            </label>
        </>
    )
}

export default SearchTextAndHover