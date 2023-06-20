import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import { useAppSelector } from '../../../../../store'
import { getRendering } from '../../../../../store/settings'
import {
    getCopyingAction, getIsActionPasting, getSelectedParent
} from '../../../../../store/action'
import {
    Action, FolderGetFolders,
    ActionService, PropertiesService
} from '../../../../../services'
import {
    IActionType,
    IBlockAreaIndex, IDialogProps
} from '../../../../../types'


const GetFolders: FC<IDialogProps> = (
    { action }: IDialogProps
): ReactElement => {
    const act = action as FolderGetFolders,
        props = act.props,
        actionType = act.constructor.name as IActionType,
        rendering = useAppSelector(getRendering),
        selectedParent = useAppSelector(getSelectedParent),
        copyingAction = JSON.parse(JSON.stringify(useAppSelector(getCopyingAction))),
        isActionPasting = useAppSelector(getIsActionPasting),
        [folderPath, setFolderPath] = useState(props.folderPath),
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
        setFolderPath(props.folderPath)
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
                <span className="input-group-text me-1">Folder path variable name:</span>
                <Form property={PropertiesService.property(actionType, 'folderPath')}
                    value={folderPath}
                    onChange={(value: string) => onValueChange('folderPath', value)}
                />
                <div className="input-group-text form-button px-1 ms-1">
                    Folder filter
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

export default GetFolders