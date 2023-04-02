import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'
import DialogComponents from './views'
import ContextMenu from '../context-menu'

import store, { openContextMenu, closeContextMenu } from '../../../store'
import { Base, IControlType, IOtherSequenceData } from '../../../lib/control'
import { DIALOG } from '../../../lib/constants'
import { setDragStart, setDragEnd } from '../../../lib/utils'

import IconFailure from '../../../assets/icons/failure.png'

interface Props {
    control: Base,
    root?: boolean
}
type IContextMenuPos = {x: number, y: number} | null

const Dialog: FC<Props> = ({ control, root }: Props): ReactElement => {
    const classType = control.constructor.name as IControlType,
        View = DialogComponents[classType as keyof typeof DialogComponents],
        {icon, index, width: w, type, emptyBody, data} = control,
        [menuPos, setMenuPos] = useState<IContextMenuPos>(null),
        [collapsed, setCollapsed] = useState(control.collapsed),
        [title, setTitle] = useState(control.title),
        [error, setError] = useState(control.error),
        [editTitle, setEditTitle] = useState(false),
        [rendering, setRendering] = useState(0)

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideDialog)
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().control.rendering)
        })
        return () => {
            document.removeEventListener('mousedown', onClickOutsideDialog)
            unsubscribe()
        }
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [control, rendering])

    const onClickOutsideDialog = () => {
        closeContextMenu()
        setMenuPos(null)
    }

    const onContextMenu = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (store.getState().control.contextMenu) return
        const node = e.target as HTMLElement
        if (node.nodeName !== 'INPUT' && node.nodeName !== 'LI') {
            e.preventDefault()
            onOpenContextMenu({x: e.clientX, y: e.clientY})
        }
    }

    const onOpenContextMenu = (pos: IContextMenuPos) => {
        openContextMenu(index)
        setMenuPos(pos)
    }

    const resetLayout = () => {
        setCollapsed(control.collapsed)
        setTitle(control.title)
        setError(control.error)
    }

    const onDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        if (root || store.getState().drag.source) return
        setDragStart(e, DIALOG, index)
    }

    const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        if (root) return
        setDragEnd(e)
    }

    const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        control.title = e.target.value
        resetLayout()
    }

    const onToggleCollapse = () => {
        control.collapsed = !control.collapsed
        resetLayout()
    }

    const onDelete = () => {
        control.Remove()
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${emptyBody ? 'empty' : ''}`}
            style={{
                minWidth: root && (data as IOtherSequenceData).activities.length ? 'auto'
                            : collapsed ? undefined : w
            }}
            onContextMenu={onContextMenu}
            data-dialog={index} draggable={!root}
            onDragStart={onDragStart} onDragEnd={onDragEnd}
        >
            {
                menuPos &&
                <ContextMenu x={menuPos.x} y={menuPos.y} />
            }
            <div className="dialog-header">
                <div className="dialog-title"
                    title={
                        type ?
                            `Type:   ${type}\n` +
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
                        data && !emptyBody && !root &&
                        <span className="dialog-button" title={collapsed ? 'Expand' : 'Collapse'}
                            onClick={onToggleCollapse}
                        >
                            <FontAwesomeIcon icon={collapsed ? faAnglesDown : faAnglesUp} />
                        </span>
                    }
                    {
                        !root &&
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
                    collapsed && data ?
                    <p className="text-center m-0">This is the collapsed view</p>
                    :
                    <View control={control} />
                }
            </div>
        </div>
    )
}
export default Dialog