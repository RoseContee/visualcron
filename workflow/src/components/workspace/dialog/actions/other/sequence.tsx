import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, OtherSequence,
    IDialogProps
} from '../../../../../lib/actions'
import store from '../../../../../store'


const Sequence: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as OtherSequence,
        props = act.props,
        [activities, setActivites] = useState(props.activities),
        [maxWidth, setMaxWidth] = useState<number | undefined>(),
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
        let width: number | undefined
        props.activities.map(el => {
            if (el.width && (width === undefined || width < el.width)) width = el.width
            return el
        })
        setMaxWidth(width)
        setActivites(props.activities)
    }

    const onAddActivity = (index: number, activity: Base) => {
        act.AddActivity(index, activity)
        act.ForceRendering()
    }

    return (
        <>
            <DropActivity action={act}
                hover={true}
                label={!activities.length}
                onAdd={(activity: Base) => onAddActivity(0, activity)}
            />
            {
                activities.map((el: Base, index: number) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog action={el} width={maxWidth} />
                        </div>
                        <DropActivity action={act}
                            hover={true}
                            onAdd={(activity: Base) => onAddActivity(index + 1, activity)}
                        />
                    </React.Fragment>
                ))
            }
        </>
    )
}

export default Sequence