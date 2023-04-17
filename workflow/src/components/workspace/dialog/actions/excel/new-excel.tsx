import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, ExcelNewExcel,
    IViewProps
} from '../../../../../lib/actions'


const NewExcel: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as ExcelNewExcel,
        data = act.data,
        [activity, setActivity] = useState(data.activity)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activity])

    const resetLayout = () => {
        setActivity(data.activity)
    }

    const onAddActivity = (activity: Base) => {
        act.AddActivity(activity)
    }

    return (
        <>
            {
                activity ?
                <div className="d-flex align-items-center justify-content-center">
                    <Dialog action={activity} />
                </div>
                :
                <DropActivity action={act}
                    hover={false}
                    label={true}
                    placeholder="Drop Activities Here"
                    onAdd={onAddActivity}
                />
            }
        </>
    )
}

export default NewExcel