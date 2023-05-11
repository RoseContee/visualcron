import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, WindowsGetActiveWindow,
    IDialogProps
} from '../../../../../lib/actions'


const GetActiveWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as WindowsGetActiveWindow,
        props = act.props,
        [activity, setActivity] = useState(props.activity)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [props, props.activity])

    const resetLayout = () => {
        setActivity(props.activity)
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

export default GetActiveWindow