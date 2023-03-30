import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, WindowsAttachWindow
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const AttachWindow: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as WindowsAttachWindow,
        data = ctrl.data,
        [activity, setActivity] = useState(data.activity)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activity])

    const resetLayout = () => {
        setActivity(data.activity)
    }

    const onAddActivity = (activity: Base) => {
        ctrl.AddActivity(null, null, activity)
    }

    return (
        <>
            <div className="text-center mb-1">
                <span className="text-link">Click to select</span>
            </div>
            {
                activity ?
                <div className="d-flex align-items-center justify-content-center">
                    <Dialog control={activity} />
                </div>
                :
                <DropActivity control={ctrl}
                    hover={false}
                    label={true}
                    placeholder="Drop Sequence Here"
                    onAdd={(activity: Base) => onAddActivity(activity)}
                />
            }
        </>
    )
}
export default AttachWindow