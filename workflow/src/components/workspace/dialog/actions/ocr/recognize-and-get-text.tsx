import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    OCRRecognizeAndGetText,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const RecognizeAndGetText: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as OCRRecognizeAndGetText,
        props = act.props,
        [searchString, setSearchString] = useState(props.searchString),
        [ocrLang, setOCRLang] = useState(props.ocrLang),
        [isCaseSensitive, setIsCaseSensitive] = useState(props.isCaseSensitive),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSearchString(props.searchString)
        setOCRLang(props.ocrLang)
        setIsCaseSensitive(props.isCaseSensitive)
    }

    const onSearchStringChange = (value: string) => {
        props.searchString = value
        act.ForceRendering()
    }

    const onOCRLangChange = (value: string) => {
        props.ocrLang = value
        act.ForceRendering()
    }

    const onIsCaseSensitiveChange = (value: boolean) => {
        props.isCaseSensitive = value
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select a area</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Search text:</span>
                <Form property={properties.searchString}
                    value={searchString}
                    onChange={onSearchStringChange}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">OCR language:</span>
                <Form property={properties.ocrLang}
                    value={ocrLang}
                    onChange={onOCRLangChange}
                />
            </div>
            <label className="form-check">
                <Form property={properties.isCaseSensitive}
                    value={isCaseSensitive}
                    onChange={onIsCaseSensitiveChange}
                />
                <span className="form-check-label ms-1">Is Case Sensitive</span>
            </label>
        </>
    )
}

export default RecognizeAndGetText