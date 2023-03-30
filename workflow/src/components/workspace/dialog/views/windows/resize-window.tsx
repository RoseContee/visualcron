import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, WindowsResizeWindow, IWindowsResizeWindowValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const ResizeWindow: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as WindowsResizeWindow,
        data = ctrl.data,
        [width, setWidth] = useState(data.width),
        [height, setHeight] = useState(data.height)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setWidth(data.width)
        setHeight(data.height)
    }

    const onValueChange = (which: IWindowsResizeWindowValueField, name: string) => {
        ctrl.UpdateValue(which, name)
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select</span>
            </div>
            <div className="input-group mb-1">
                <span className="input-group-text w-15">Width:</span>
                <input type="text" className="form-control"
                    value={width}
                    onChange={e => onValueChange('width', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-15">Height:</span>
                <input type="text" className="form-control"
                    value={height}
                    onChange={e => onValueChange('height', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}
export default ResizeWindow