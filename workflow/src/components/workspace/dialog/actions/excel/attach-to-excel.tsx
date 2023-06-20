import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../store/action'
import {
    Action, ExcelAttachToExcel,
    ActionService
} from '../../../../../services'
import { IDialogProps } from '../../../../../types'


const AttachToExcel: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as ExcelAttachToExcel,
        props = act.props,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [activity, setActivity] = useState(props.activity)

    useEffect(() => {
        if (isActionPasting && copyingAction && selectedParent && selectedParent.guid === act.guid) {
            ActionService.clearPastingAction()
            onAddActivity(ActionService.newActionFromJSON(copyingAction))
        }
        // eslint-disable-next-line
    }, [isActionPasting])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setActivity(props.activity)
    }

    const onContextMenu = () => {
        ActionService.selectParent({
            guid: action.guid
        })
    }

    const onAddActivity = (activity: Action) => {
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
                    onContextMenu={onContextMenu}
                />
            }
        </>
    )
}

export default AttachToExcel