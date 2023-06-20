import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../store/action'
import {
    Action, FileGetFiles,
    ActionService, PropertiesService
} from '../../../../../services'
import {
    IActionType,
    IBlockAreaIndex, IDialogProps
} from '../../../../../types'


const GetFiles: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FileGetFiles,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [filePath, setFilePath] = useState(props.filePath),
        [body, setBody] = useState(props.body)

    useEffect(() => {
        if (isActionPasting && copyingAction && selectedParent && selectedParent.guid === act.guid) {
            ActionService.clearPastingAction()
            const where = selectedParent.where as IBlockAreaIndex
            onAddActivity(where, ActionService.newActionFromJSON(copyingAction))
        }
        // eslint-disable-next-line
    }, [isActionPasting])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setFilePath(props.filePath)
        setBody(props.body)
    }

    const onValueChange = (key: string, value: string) => {
        act.SetProp(key, value)
    }

    const onContextMenu = (where: IBlockAreaIndex) => {
        ActionService.selectParent({
            guid: action.guid,
            where: where
        })
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Action) => {
        act.AddActivity(where, activity)
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">File path variable name:</span>
                <Form property={PropertiesService.property(actionType, 'filePath')}
                    value={filePath}
                    onChange={(value: string) => onValueChange('filePath', value)}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    File filter
                </div>
            </div>
            <p className="mb-0">Body:</p>
            <BlockArea action={act}
                placeholder="Drop Sequence Here"
                activity={body}
                onAdd={onAddActivity}
                onContextMenu={onContextMenu}
            />
        </>
    )
}

export default GetFiles