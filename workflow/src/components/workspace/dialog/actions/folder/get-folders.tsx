import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import {
    Base, FolderGetFolders,
    IViewProps, IBlockAreaIndex
} from '../../../../../lib/actions'


const GetFolders: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as FolderGetFolders,
        data = act.data,
        [folderPath, setFolderPath] = useState(data.folderPath),
        [body, setBody] = useState(data.body)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.body])

    const resetLayout = () => {
        setFolderPath(data.folderPath)
        setBody(data.body)
    }

    const onFolderPathChange = (value: string) => {
        data.folderPath = value
        resetLayout()
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Folder path variable name:</span>
                <input className="form-control"
                    value={folderPath}
                    onChange={e => onFolderPathChange(e.target.value)}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    Folder filter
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

export default GetFolders