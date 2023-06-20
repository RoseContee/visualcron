import React, { FC, ReactElement, useEffect, useState } from 'react'
import Form from '../../../../form'
import {
    FileArchiveCompress,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'

import IconVariables from '../../../../../assets/icons/variables.png'


const ArchiveCompress: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileArchiveCompress,
        props = act.props,
        [compressedFilePath, setCompressedFilePath] = useState(props.compressedFilePath),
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
        setCompressedFilePath(props.compressedFilePath)
    }

    const onCompressedFilePathChange = (value: string) => {
        props.compressedFilePath = value
        act.ForceRendering()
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