import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import {
    Base, FileGetFiles,
    IViewProps, IBlockAreaIndex
} from '../../../../../lib/actions'


const GetFiles: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FileGetFiles,
        data = act.data,
        [filePath, setFilePath] = useState(data.filePath),
        [body, setBody] = useState(data.body)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.body])

    const resetLayout = () => {
        setFilePath(data.filePath)
        setBody(data.body)
    }

    const onFilePathChange = (value: string) => {
        data.filePath = value
        resetLayout()
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">File path variable name:</span>
                <input className="form-control"
                    value={filePath}
                    onChange={e => onFilePathChange(e.target.value)}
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