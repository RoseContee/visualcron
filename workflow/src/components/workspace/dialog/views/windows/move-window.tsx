import React, { FC, ReactElement, useEffect, useState } from 'react'
import {
    Base, WindowsMoveWindow, IWindowsMoveWindowValueField
} from '../../../../../lib/control'

import IconVariables from '../../../../../assets/icons/variables.png'

interface Props {
    control: Base
}

const MoveWindow: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as WindowsMoveWindow,
        data = ctrl.data,
        [x, setX] = useState(data.x),
        [y, setY] = useState(data.y)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data])

    const resetLayout = () => {
        setX(data.x)
        setY(data.y)
    }

    const onValueChange = (which: IWindowsMoveWindowValueField, name: string) => {
        ctrl.UpdateValue(which, name)
        resetLayout()
    }

    return (
        <>
            <div className="text-center mb-2">
                <span className="text-link">Click to select</span>
            </div>
            <div className="input-group mb-1">
                <span className="input-group-text w-5">X:</span>
                <input type="text" className="form-control"
                    value={x}
                    onChange={e => onValueChange('x', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
            <div className="input-group">
                <span className="input-group-text w-5">Y:</span>
                <input type="text" className="form-control"
                    value={y}
                    onChange={e => onValueChange('y', e.target.value)}
                />
                <div className="input-group-text form-button ms-1">
                    <img src={IconVariables} className="icon" alt="Variables" />
                </div>
            </div>
        </>
    )
}
export default MoveWindow