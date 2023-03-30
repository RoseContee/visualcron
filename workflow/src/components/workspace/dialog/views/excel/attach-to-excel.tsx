import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, ExcelAttachToExcel
} from '../../../../../lib/control'

interface Props {
    control: Base
}

const AttachToExcel: FC<Props> = ({ control }: Props): ReactElement => {
    const ctrl = control as ExcelAttachToExcel,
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
            {
                activity ?
                <div className="d-flex align-items-center justify-content-center">
                    <Dialog control={activity} />
                </div>
                :
                <DropActivity control={ctrl}
                    hover={false}
                    label={true}
                    placeholder="Drop Activities Here"
                    onAdd={(activity: Base) => onAddActivity(activity)}
                />
            }
        </>
    )
}
export default AttachToExcel