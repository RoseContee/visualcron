import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    OCRSearchTextAndHover,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'


const SearchTextAndHover: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as OCRSearchTextAndHover,
        props = act.props,
        [searchString, setSearchString] = useState(props.searchString),
        [ocrLang, setOCRLang] = useState(props.ocrLang),
        [isCaseSensitive, setIsCaseSensitive] = useState(props.isCaseSensitive)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const selectedAction = store.getState().actions.selectedAction,
                updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && ['searchString', 'ocrLang', 'isCaseSensitive'].includes(updating.which)
                && action.index === selectedAction
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.searchString, props.ocrLang, props.isCaseSensitive])

    const resetLayout = () => {
        setSearchString(props.searchString)
        setOCRLang(props.ocrLang)
        setIsCaseSensitive(props.isCaseSensitive)
    }

    const onSearchStringChange = (value: string) => {
        props.searchString = value
        resetLayout()
    }

    const onOCRLangChange = (value: string) => {
        props.ocrLang = value
        resetLayout()
    }

    const onIsCaseSensitiveChange = (value: boolean) => {
        props.isCaseSensitive = value
        resetLayout()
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

export default SearchTextAndHover