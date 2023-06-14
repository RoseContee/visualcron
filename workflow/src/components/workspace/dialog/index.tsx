import React, { FC, ReactElement, useEffect, useState, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'
import ContextMenu from '../context-menu'
import ActionsComponent from './actions'
import { useAppSelector } from '../../../store'
import { getPlayback, getRendering } from '../../../store/settings'
import {
    getDragSource, getSelectingAction, getSelectedAction,
    getOpenContextMenu
} from '../../../store/action'
import {
    Action, OtherSequence,
    ActionService,
    PropertiesService
} from '../../../services'
import { IActionType } from '../../../types'

import IconFailure from '../../../assets/icons/failure.png'


type IContextMenuPos = {x: number, y: number} | null
interface Props {
    action: Action
    width?: number
    isRoot?: boolean
}

const Dialog: FC<Props> = (
    { action, width, isRoot }: Props
): ReactElement => {
    const actionType = action.constructor.name as IActionType,
        View = ActionsComponent[actionType],
        { guid, icon, minWidth, tooltipType, emptyBody } = action,
        dialogRef = useRef<HTMLDivElement>(null),
        rendering = useAppSelector(getRendering),
        playback = useAppSelector(getPlayback),
        properties = PropertiesService.properties(actionType),
        dragSource = useAppSelector(getDragSource),
        selectingAction = useAppSelector(getSelectingAction),
        selectedAction = useAppSelector(getSelectedAction),
        openContextMenu = useAppSelector(getOpenContextMenu),
        [active, setActive] = useState(!!isRoot),
        [menuPos, setMenuPos] = useState<IContextMenuPos>(null),
        [title, setTitle] = useState(action.props.displayName),
        [collapsed, setCollapsed] = useState(action.collapsed),
        [error, setError] = useState(action.error),
        [editTitle, setEditTitle] = useState(false)

    useEffect(() => {
        const active = selectedAction === guid
        setActive(active)
        if (active && playback) {
            dialogRef.current?.scrollIntoView()
        }
        // eslint-disable-next-line
    }, [action, selectedAction, playback])

    useEffect(() => {
        action.InitProps(properties)
        // eslint-disable-next-line
    }, [properties])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setCollapsed(action.collapsed)
        setError(action.error)
        setTitle(action.props.displayName)
    }

    const onActionDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        if (playback || isRoot || dragSource) return
        ActionService.dragStart(e, ActionService.DIALOG, guid)
    }

    const onActionDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        if (playback || isRoot) return
        ActionService.dragEnd(e)
    }

    const onSelectAction = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (playback || selectingAction) return
        ActionService.selectingAction(guid)
    }

    const onSelectedAction = () => {
        ActionService.selectingAction('')
    }

    const onContextMenuOpen = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (playback || openContextMenu) return
        const node = e.target as HTMLElement
        if (node.nodeName !== 'INPUT' && node.nodeName !== 'LI') {
            e.preventDefault()
            ActionService.openContextMenu(true)
            setMenuPos({x: e.clientX, y: e.clientY})
        }
    }

    const onContextMenuClose = () => {
        ActionService.openContextMenu(false)
        setMenuPos(null)
    }

    const onToggleCollapse = () => {
        if (playback) return
        action.ToggleCollapse()
        resetLayout()
    }

    const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (playback) return
        action.SetProp('displayName', e.target.value)
    }

    const onDelete = () => {
        if (playback) return
        action.Remove()
    }

    return (
        <div className={
                'dialog'
                + (collapsed ? ' collapsed' : '')
                + (active ? ' active' : '')
                // + (emptyBody ? ' empty' : '')
            }
            style={{
                minWidth: width ? width
                    //: isRoot && (action as OtherSequence).props.activities.length ? 'auto'
                    : collapsed ? undefined : minWidth
            }}
            ref={dialogRef}
            data-guid={guid}
            draggable={!playback && !isRoot}
            onDragStart={onActionDragStart}
            onDragEnd={onActionDragEnd}
            onContextMenu={onContextMenuOpen}
            onMouseDown={onSelectAction}
            onMouseUp={onSelectedAction}
        >
            {
                menuPos &&
                <ContextMenu x={menuPos.x} y={menuPos.y}
                    action={action}
                    isRoot={isRoot}
                    onCollapse={onToggleCollapse}
                    onClose={onContextMenuClose}
                    onDelete={onDelete}
                />
            }
            <div className="dialog-header">
                <div className="dialog-title"
                    title={
                        tooltipType ? `Type:   ${tooltipType}\n`
                                    + `Name: ${title}`
                                : ''
                    }
                >
                    <div className="dialog-icon">
                        <img src={icon} className="icon" alt="Dialog" />
                    </div>
                    {
                        !playback && editTitle ?
                        <input type="text"
                            className="form-control px-0"
                            autoFocus={true}
                            value={title}
                            onChange={onTitleChange}
                            onBlur={() => setEditTitle(false)}
                        />
                        :
                        <span onClick={() => !playback && setEditTitle(true)}>
                            { title }&nbsp;
                        </span>
                    }
                </div>
                <div className="dialog-toolbox">
                    {
                        error &&
                        <span className="dialog-icon" title={error}>
                            <img src={IconFailure} className="icon" alt="Failure" />
                        </span>
                    }
                    {
                        !emptyBody && !isRoot &&
                        <span className="dialog-button" title={collapsed ? 'Expand' : 'Collapse'}
                            onClick={onToggleCollapse}
                        >
                            <FontAwesomeIcon icon={collapsed ? faAnglesDown : faAnglesUp} />
                        </span>
                    }
                    {
                        !isRoot &&
                        <span className="dialog-button close" title="Delete"
                            onClick={onDelete}
                        >
                            <FontAwesomeIcon icon={faTimes} />
                        </span>
                    }
                </div>
            </div>
            <div className="dialog-body">
                {
                    collapsed && !emptyBody ?
                    <p className="text-center m-0">This is the collapsed view</p>
                    :
                    <View action={action} />
                }
            </div>
        </div>
    )
}

export default Dialog