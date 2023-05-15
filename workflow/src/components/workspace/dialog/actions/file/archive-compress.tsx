import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileArchiveCompress,
    IDialogProps
} from '../../../../../lib/actions'
import store, { updatingProperty } from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveCompress: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileArchiveCompress,
        props = act.props,
        [compressedFilePath, setCompressedFilePath] = useState(props.compressedFilePath)

        useEffect(() => {
            const unsubscribe = store.subscribe(() => {
                const selectedAction = store.getState().actions.selectedAction,
                    updating = store.getState().actions.updatingProperty
                if (updating && updating.where === 'property'
                    && ['compressedFilePath'].includes(updating.which)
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
    }, [props, props.compressedFilePath])

    const resetLayout = () => {
        setCompressedFilePath(props.compressedFilePath)
    }

    const onCompressedFilePathChange = (value: string) => {
        props.compressedFilePath = value
        resetLayout()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Select:</span>
                <div className="input-group-text form-button px-1">
                    File filter
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text me-1">Compressed file path:</span>
                <Form property={properties.compressedFilePath}
                    value={compressedFilePath}
                    onChange={onCompressedFilePathChange}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}

export default ArchiveCompress