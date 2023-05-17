import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, WebMacroLaunchNewInstance,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const LaunchNewInstance: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as WebMacroLaunchNewInstance,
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
                New Instance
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

export default LaunchNewInstance