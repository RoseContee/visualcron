import React, { FC, ReactElement, useEffect, useState } from 'react'
import BlockArea from '../../components/block-area'
import Form from '../../../../form'
import {
    Base, FolderGetFolders,
    IDialogProps, IBlockAreaIndex
} from '../../../../../lib/actions'
import store, {
    selectParent, pastingAction
} from '../../../../../store'
import { newActionFromJSON } from '../../../../../lib/utils'


const GetFolders: FC<IDialogProps> = (
    { action, properties }: IDialogProps
): ReactElement => {
    const act = action as FolderGetFolders,
        props = act.props,
        [folderPath, setFolderPath] = useState(props.folderPath),
        [body, setBody] = useState(props.body),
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
                const where = selectedParent.where as IBlockAreaIndex
                onAddActivity(where, newActionFromJSON(copyingAction))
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
        setFolderPath(props.folderPath)
        setBody(props.body)
    }

    const onFolderPathChange = (value: string) => {
        props.folderPath = value
        act.ForceRendering()
    }

    const onContextMenu = (where: IBlockAreaIndex) => {
        selectParent({
            guid: action.guid,
            where: where
        })
    }

    const onAddActivity = (where: IBlockAreaIndex, activity: Base) => {
        act.AddActivity(where, activity)
        act.ForceRendering()
    }

    return (
        <>
            <div className="input-group mb-2">
                <span className="input-group-text me-1">Folder path variable name:</span>
                <Form property={properties.folderPath}
                    value={folderPath}
                    onChange={onFolderPathChange}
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