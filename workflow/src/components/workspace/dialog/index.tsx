import React, { FC, ReactElement, useEffect, useState, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'
import ActionsComponent from './actions'
import ContextMenu from '../context-menu'

import store, {
    selectingAction, openContextMenu, selectAction, selectParent
} from '../../../store'
import {
    Base, OtherSequence, IActionType,
    IPropertiesType, getProperties
} from '../../../lib/actions'
import { DIALOG } from '../../../lib/constants'
import {
    setDragStart, setDragEnd, defaultPropValue
} from '../../../lib/utils'

import IconFailure from '../../../assets/icons/failure.png'


type IContextMenuPos = {x: number, y: number} | null
interface Props {
    action: Base
    width?: number
    isRoot?: boolean
}

const Dialog: FC<Props> = ({ action, width, isRoot }: Props): ReactElement => {
    const dialogRef = useRef<HTMLDivElement>(null),
        [properties, setProperties] = useState<IPropertiesType | null>(store.getState().actions.properties),
        [playback, setPlayback] = useState(store.getState().settings.playback),
        [rendering, setRendering] = useState(0),
        [active, setActive] = useState(!!isRoot),
        [menuPos, setMenuPos] = useState<IContextMenuPos>(null),
        actionType = action.constructor.name as IActionType,
        View = ActionsComponent[actionType as keyof typeof ActionsComponent],
        { guid, icon, width: w, type, emptyBody } = action,
        [collapsed, setCollapsed] = useState(action.collapsed),
        [error, setError] = useState(action.error),
        [title, setTitle] = useState(action.props.displayName),
        [editTitle, setEditTitle] = useState(false)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setPlayback(store.getState().settings.playback)
            setRendering(store.getState().actions.rendering)
            setProperties(store.getState().actions.properties)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const active = store.getState().actions.selectedAction === guid
            setActive(active)
            if (active && store.getState().settings.playback) {
                dialogRef.current?.scrollIntoView()
            }
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [action])

    useEffect(() => {
        if (properties && properties[actionType]) {
            properties[actionType].map(el => {
                if (action.props[el.name] === undefined) {
                    action.props[el.name] = defaultPropValue(el)
                }
                return el
            })
            action.ForceRendering()
        }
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

    const onDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        if (playback || isRoot || store.getState().drag.source) return
        setDragStart(e, DIALOG, guid)
    }

    const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        if (playback || isRoot) return
        setDragEnd(e)
    }

    const onSelect = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (playback || store.getState().actions.selectingAction) return
        selectingAction(true)
        selectAction(guid)
    }

    const onSelected = () => {
        selectingAction(false)
    }

    const onContextMenu = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (playback || store.getState().actions.openContextMenu) return
        const node = e.target as HTMLElement
        if (node.nodeName !== 'INPUT' && node.nodeName !== 'LI') {
            e.preventDefault()
            openContextMenu(true)
            setMenuPos({x: e.clientX, y: e.clientY})
        }
    }

    const onContextMenuClose = () => {
        openContextMenu(false)
        selectParent(null)
        setMenuPos(null)
    }

    const onToggleCollapse = () => {
        if (playback) return
        action.collapsed = !action.collapsed
        resetLayout()
    }

    const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (playback) return
        action.props.displayName = e.target.value
        action.ForceRendering()
    }

    const onDelete = () => {
        if (playback) return
        action.Remove()
        selectAction(window.root.guid)
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${active ? 'active' : ''}`} //${emptyBody ? 'empty' : ''}
            style={{
                minWidth: width ? width
                    : isRoot && (action as OtherSequence).props.activities.length ? 'auto'
                    : collapsed ? undefined : w
            }}
            ref={dialogRef} data-guid={guid} draggable={!isRoot && !playback}
            onDragStart={onDragStart} onDragEnd={onDragEnd}
            onContextMenu={onContextMenu}
            onMouseDown={onSelect} onMouseUp={onSelected}
        >
            {
                menuPos &&
                <ContextMenu x={menuPos.x} y={menuPos.y}
                    isRoot={isRoot} action={action}
                    onCollapse={onToggleCollapse}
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
                    <View action={action}
                        properties={getProperties(properties && properties[actionType])}
                    />
                }
            </div>
        </div>
    )
}

export default Dialog