import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, WindowsAttachWindow,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const AttachWindow: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as WindowsAttachWindow,
        props = act.props,
        [activity, setActivity] = useState(props.activity),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().actions.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setActivity(props.activity)
    }

    const onAddActivity = (activity: Base) => {
        act.AddActivity(activity)
        act.ForceRendering()
    }

    return (
        <>
            <div className="text-center mb-1">
                <span className="text-link">Click to select</span>
            </div>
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

export default AttachWindow