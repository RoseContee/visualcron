import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import {
    Base, FolderGetFolders,
    IBlockAreaIndex
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const GetFolders: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as FolderGetFolders,
        data = ctrl.data,
        [name, setName] = useState(data.name),
        [body, setBody] = useState(data.body)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.body])

    const resetLayout = () => {
        setName(data.name)
        setBody(data.body)
    }

    const onNameChange = (value: string) => {
        data.name = value
        resetLayout()
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        ctrl.AddActivity(where, activity)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Folder path variable name:</span>
                <input className="form-control"
                    value={name}
                    onChange={e => onNameChange(e.target.value)}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    Folder filter
                </div>
            </div>
            <p className="mb-0">Body:</p>
            <BlockArea control={ctrl}
                placeholder="Drop Sequence Here"
                activity={body}
                onAdd={onAddActivity}
            />
        </>
    )
}
export default GetFolders