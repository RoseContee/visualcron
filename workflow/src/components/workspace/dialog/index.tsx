import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'
import ActionsComponent from './actions'
import ContextMenu from '../context-menu'

import store, {
    selectingAction, selectAction,
    setContextMenu, clearContextMenu,
    updatingProperty
} from '../../../store'
import {
    Base, OtherSequence, IActionType,
    IPropertyTypes, getProperties
} from '../../../lib/actions'
import { DIALOG } from '../../../lib/constants'
import { setDragStart, setDragEnd } from '../../../lib/utils'

import IconFailure from '../../../assets/icons/failure.png'


type IContextMenuPos = {x: number, y: number} | null
interface Props {
    action: Base
    width?: number
    isRoot?: boolean
}

const Dialog: FC<Props> = ({ action, width, isRoot }: Props): ReactElement => {
    const [properties, setProperties] = useState<IPropertyTypes | null>(store.getState().actions.properties),
        actionType = action.constructor.name as IActionType,
        View = ActionsComponent[actionType as keyof typeof ActionsComponent],
        { activityId, icon, width: w, type, emptyBody } = action,
        [active, setActive] = useState(!!isRoot),
        [menuPos, setMenuPos] = useState<IContextMenuPos>(null),
        [collapsed, setCollapsed] = useState(action.collapsed),
        [error, setError] = useState(action.error),
        [title, setTitle] = useState(action.props.displayName),
        [editTitle, setEditTitle] = useState(false),
        // eslint-disable-next-line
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
        const unsubscribe = store.subscribe(() => {
            const active = store.getState().actions.selectedAction === activityId
            setActive(active)
            setProperties(store.getState().actions.properties)
            const updating = store.getState().actions.updatingProperty
            if (updating && updating.where === 'property'
                && updating.which === 'displayName'
                && active
            ) {
                resetLayout()
                updatingProperty(null)
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [action])

    const resetLayout = () => {
        setCollapsed(action.collapsed)
        setError(action.error)
        let title = action.props.displayName
        if (title === undefined && properties && properties[actionType]) {
            const property = properties[actionType].find(el => el.name === 'displayName')
            if (property && property.default) title = property.default as string
        }
        setTitle(title)
    }

    const onSelect = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (store.getState().actions.selectingAction) return
        selectingAction(true)
        selectAction(activityId)
    }

    const onSelected = () => {
        selectingAction(false)
    }

    const onDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        if (isRoot || store.getState().drag.source) return
        setDragStart(e, DIALOG, activityId)
    }

    const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        if (isRoot) return
        setDragEnd(e)
    }

    const onContextMenu = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (store.getState().actions.contextMenu) return
        const node = e.target as HTMLElement
        if (node.nodeName !== 'INPUT' && node.nodeName !== 'LI') {
            e.preventDefault()
            setContextMenu(activityId)
            setMenuPos({x: e.clientX, y: e.clientY})
        }
    }

    const onContextMenuClose = () => {
        clearContextMenu()
        setMenuPos(null)
    }

    const onToggleCollapse = () => {
        action.collapsed = !action.collapsed
        resetLayout()
    }

    const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        action.props.displayName = e.target.value
        resetLayout()
        updatingProperty({
            where: 'flow',
            which: 'displayName'
        })
    }

    const onDelete = () => {
        action.Remove()
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${active ? 'active' : ''}`} //${emptyBody ? 'empty' : ''}
            style={{
                minWidth: width ? width
                    : isRoot && (action as OtherSequence).props.activities.length ? 'auto'
                    : collapsed ? undefined : w
            }}
            data-uuid={activityId} draggable={!isRoot}
            onMouseDown={onSelect} onMouseUp={onSelected}
            onDragStart={onDragStart} onDragEnd={onDragEnd}
            onContextMenu={onContextMenu}
        >
            {
                menuPos &&
                <ContextMenu x={menuPos.x} y={menuPos.y}
                    activityId={activityId}
                    root={isRoot}
                    collapsed={collapsed}
                    onClose={onContextMenuClose}
                    onDelete={onDelete}
                />
            }
            <div className="dialog-header">
                <div className="dialog-title"
                    title={
                        type ? `Type:   ${type}\n` +
                               `Name: ${title}`
                            : ''
                    }
                >
                    <div className="dialog-icon">
                        <img src={icon} className="icon" alt="Dialog" />
                    </div>
                    {
                        editTitle ?
                        <input type="text"
                            className="form-control px-0"
                            autoFocus={true}
                            value={title}
                            onChange={onTitleChange}
                            onBlur={() => setEditTitle(false)}
                        />
                        :
                        <span onClick={() => setEditTitle(true)}>{ title }&nbsp;</span>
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
                    <View action={action}
                        properties={getProperties(properties && properties[actionType])}
                    />
                }
            </div>
        </div>
    )
}

export default Dialog