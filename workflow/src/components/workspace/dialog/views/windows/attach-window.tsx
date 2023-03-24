import React, { useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import { Base } from '../../../../../lib/control-types'

export default function AttachWindow({ control }: {control: Base}) {
    const data = control.data,
        [activity, setActivity] = useState(data.activity)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activity])

    const resetLayout = () => {
        setActivity(data.activity)
    }

    const onAddActivity = (activity: Base) => {
        control.AddActivity(activity)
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
                <DropActivity control={control}
                    hover={false}
                    label={true}
                    placeholder="Drop Sequence Here"
                    onAdd={(activity: Base) => onAddActivity(activity)}
                />
            }
        </>
    )
}