import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, FileGetFiles,
    IViewProps, IBlockAreaIndex
} from '../../../../../lib/actions'


const GetFiles: FC<IViewProps> = (
    { action, properties }: IViewProps
): ReactElement => {
    const act = action as FileGetFiles,
        props = act.props,
        [filePath, setFilePath] = useState(props.filePath),
        [body, setBody] = useState(props.body)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.filePath, props.body])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setBody(props.body)
    }

    const onFilePathChange = (value: string) => {
        props.filePath = value
        act.updated = true
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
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