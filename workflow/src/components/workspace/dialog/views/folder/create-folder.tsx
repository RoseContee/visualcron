import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, FolderCreateFolder, IFolderCreateFolderValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const CreateFolder: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as FolderCreateFolder,
        data = ctrl.data,
        [path, setPath] = useState(data.path)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setPath(data.path)
    }

    const onValueChange = (which: IFolderCreateFolderValueField, value: string) => {
        ctrl.UpdateValue(which, value)
        resetLayout()
    }

    return (
        <div className="input-group">
            <span className="input-group-text me-1">Folder path:</span>
            <input className="form-control"
                value={path}
                onChange={e => onValueChange('path', e.target.value)}
            />
            <div className="input-group-text form-button ms-1">
                <img src={IconVariables} className="icon" alt="Variables" />
            </div>
        </div>
    )
}
export default CreateFolder