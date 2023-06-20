import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, OtherSequence,
    IDialogProps
} from '../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../store'
import { newActionFromJSON } from '../../../../../lib/utils'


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
        const unsubscribe = store.subscribe(() => {
            const selectedParent = store.getState().actions.selectedParent,
                copyingAction = JSON.parse(JSON.stringify(store.getState().actions.copyingAction))
            if (store.getState().actions.pastingAction
                && selectedParent
                && selectedParent.guid === action.guid
                && copyingAction
            ) {
                pastingAction(false)
                const index = selectedParent.which as number
                onAddActivity(index, newActionFromJSON(copyingAction))
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [action])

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

    const onContextMenu = (which: number) => {
        selectParent({
            guid: action.guid,
            which: which
        })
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
                onContextMenu={() => onContextMenu(0)}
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
                            onContextMenu={() => onContextMenu(index + 1)}
                        />
                    </React.Fragment>
                ))
            }
        </>
    )
}

export default Sequence