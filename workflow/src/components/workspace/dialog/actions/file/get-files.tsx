import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, FileGetFiles,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store from '../../../../../store'


const GetFiles: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FileGetFiles,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath),
        [body, setBody] = useState(props.body),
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
        setFilePath(props.filePath)
        setBody(props.body)
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        act.ForceRendering()
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
        act.ForceRendering()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">File path variable name:</span>
                <Form property={properties.filePath}
                    value={filePath}
                    onChange={onFilePathChange}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    File filter
                </div>
            </div>
            <p className="mb-0">Body:</p>
            <BlockArea action={act}
                placeholder="Drop Sequence Here"
                activity={body}
                onAdd={onAddActivity}
            />
        </>
    )
}

export default GetFiles