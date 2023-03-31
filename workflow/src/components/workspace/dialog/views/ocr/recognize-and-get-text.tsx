import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, OCRRecognizeAndGetText
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const RecognizeAndGetText: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as OCRRecognizeAndGetText,
        data = ctrl.data,
        [text, setText] = useState(data.text),
        [language, setLanguage] = useState(data.language),
        [caseSensitive, setCaseSensitive] = useState(data.caseSensitive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setText(data.text)
        setLanguage(data.language)
        setCaseSensitive(data.caseSensitive)
    }

    const onTextChange = (value: string) => {
        data.text = value
        resetLayout()
    }

    const onLanguageChange = (value: string) => {
        data.language = value
        resetLayout()
    }

    const onCaseSensitiveChange = (value: boolean) => {
        data.caseSensitive = value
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
                    value={text}
                    onChange={e => onTextChange(e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">OCR language:</span>
                <input type="text" className="form-control"
                    value={language}
                    onChange={e => onLanguageChange(e.target.value)}
                />
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input"
                    checked={caseSensitive}
                    onChange={e => onCaseSensitiveChange(e.target.checked)}
                />
                <span className="form-check-label ms-1">Is Case Sensitive</span>
            </label>
        </>
    )
}
export default RecognizeAndGetText