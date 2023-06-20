import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../store/action'
import {
    Action, OtherSequence,
    ActionService
} from '../../../../../services'
import {
    IDialogProps
} from '../../../../../types'


const Sequence: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as OtherSequence,
        props = act.props,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [activities, setActivites] = useState(props.activities),
        [maxWidth, setMaxWidth] = useState<number | undefined>()

    useEffect(() => {
        if (isActionPasting && copyingAction && selectedParent && selectedParent.guid === act.guid) {
            ActionService.clearPastingAction()
            const which = selectedParent.which as number
            onAddActivity(which, ActionService.newActionFromJSON(copyingAction))
        }
        // eslint-disable-next-line
    }, [isActionPasting])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        let width: number | undefined
        props.activities.map(el => {
            if (el.minWidth && (width === undefined || width < el.minWidth)) {
                width = el.minWidth
            }
            return el
        })
        setMaxWidth(width)
        setActivites(props.activities)
    }

    const onContextMenu = (which: number) => {
        ActionService.selectParent({
            guid: action.guid,
            which: which
        })
    }

    const onAddActivity = (index: number, activity: Action) => {
        act.AddActivity(index, activity)
    }

    return (
        <>
            <DropActivity action={act}
                hover={true}
                label={!activities.length}
                onAdd={(activity: Action) => {
                    onAddActivity(0, activity)
                }}
                onContextMenu={() => {
                    onContextMenu(0)
                }}
            />
            {
                activities.map((el: Action, index: number) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog action={el} width={maxWidth} />
                        </div>
                        <DropActivity action={act}
                            hover={true}
                            onAdd={(activity: Action) => {
                                onAddActivity(index + 1, activity)
                            }}
                            onContextMenu={() => {
                                onContextMenu(index + 1)
                            }}
                        />
                    </React.Fragment>
                ))
            }
        </>
    )
}

export default Sequence