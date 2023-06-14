import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    OCRRecognizeAndGetText, PropertiesService
} from '../../../../../services'
import {
    IActionType, IDialogProps
} from '../../../../../types'


const RecognizeAndGetText: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as OCRRecognizeAndGetText,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        [searchString, setSearchString] = useState(props.searchString),
        [ocrLang, setOCRLang] = useState(props.ocrLang),
        [isCaseSensitive, setIsCaseSensitive] = useState(props.isCaseSensitive)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setSearchString(props.searchString)
        setOCRLang(props.ocrLang)
        setIsCaseSensitive(props.isCaseSensitive)
    }

    const onValueChange = (key: string, value: string | boolean) => {
        act.SetProp(key, value)
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select a area</span>
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">Search text:</span>
                <Form property={PropertiesService.property(actionType, 'searchString')}
                    value={searchString}
                    onChange={(value: string) => onValueChange('searchString', value)}
                />
            </div>
            <div className="input-group mb-2">
                <span className="input-group-text w-30">OCR language:</span>
                <Form property={PropertiesService.property(actionType, 'ocrLang')}
                    value={ocrLang}
                    onChange={(value: string) => onValueChange('ocrLang', value)}
                />
            </div>
            <label className="form-check">
                <Form property={PropertiesService.property(actionType, 'isCaseSensitive')}
                    value={isCaseSensitive}
                    onChange={(value: boolean) => onValueChange('isCaseSensitive', value)}
                />
                <span className="form-check-label ms-1">Is Case Sensitive</span>
            </label>
        </>
    )
}

export default RecognizeAndGetText