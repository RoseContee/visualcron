import React, { FC, ReactElement, useEffect, useState } from 'react'
import { BaseClass } from '../../../../../lib/control'

interface Props {
    control: BaseClass
}

const RecognizeAndGetText: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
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

    const onValueChange = (which: string, value: string | boolean) => {
        control.UpdateValue(which, value)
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
                    onChange={e => onValueChange('text', e.target.value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">OCR language:</span>
                <input type="text" className="form-control"
                    value={language}
                    onChange={e => onValueChange('language', e.target.value)}
                />
            </div>
            <label className="form-check">
                <input type="checkbox" className="form-check-input me-1"
                    checked={caseSensitive}
                    onChange={e => onValueChange('caseSensitive', e.target.checked)}
                />
                <span className="form-check-label">Is Case Sensitive</span>
            </label>
        </>
    )
}
export default RecognizeAndGetText