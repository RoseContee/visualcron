import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import { BaseClass } from '../../../../../lib/control'

interface Props {
    control: BaseClass
}

const GetActiveWindow: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [activity, setActivity] = useState(data.activity)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activity])

    const resetLayout = () => {
        setActivity(data.activity)
    }

    const onAddActivity = (activity: BaseClass) => {
        control.AddActivity(null, null, activity)
    }

    return (
        <>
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
                    onAdd={(activity: BaseClass) => onAddActivity(activity)}
                />
            }
        </>
    )
}
export default GetActiveWindow