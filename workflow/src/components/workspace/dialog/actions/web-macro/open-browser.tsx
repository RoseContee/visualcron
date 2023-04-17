import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, WebMacroOpenBrowser,
    IViewProps
} from '../../../../../lib/actions'


const OpenBrowser: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as WebMacroOpenBrowser,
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
                    placeholder="Drop Sequence Here"
                    onAdd={onAddActivity}
                />
            }
        </>
    )
}

export default OpenBrowser