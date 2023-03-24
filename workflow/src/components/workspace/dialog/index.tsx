import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'
import If from './views/conditions/if'
import Switch from './views/conditions/switch'
import TryCatch from './views/error-handlings/try-catch'
import Rethrow from './views/error-handlings/rethrow'
import Throw from './views/error-handlings/throw'
import While from './views/loops/while'
import DoWhile from './views/loops/do-while'
import For from './views/loops/for'
import ForEach from './views/loops/for-each'
import Flow from './views/loops/flow'
import Label from './views/loops/label'
import GoTo from './views/loops/go-to'
import EndLoop from './views/loops/end-loop'
import ContinueLoop from './views/loops/continue-loop'
import Assign from './views/other/assign'
import Sequence from './views/other/sequence'
import Wait from './views/other/wait'
import StartProcess from './views/processes/start-process'
import CloseProcess from './views/processes/close-process'
import AttachWindow from './views/windows/attach-window'
import GetActiveWindow from './views/windows/get-active-window'
import CloseWindow from './views/windows/close-window'
import HideWindow from './views/windows/hide-window'
import ShowWindow from './views/windows/show-window'
import MaximizeWindow from './views/windows/maximize-window'
import MinimizeWindow from './views/windows/minimize-window'
import RestoreWindow from './views/windows/restore-window'
import ResizeWindow from './views/windows/resize-window'
import MoveWindow from './views/windows/move-window'
import store from '../../../store'
import { Base } from '../../../lib/control-types'
import { DIALOG } from '../../../lib/constants'
import { setDragStart, setDragEnd } from '../../../lib/utils'

import IconFailure from '../../../assets/images/icons/failure.png'

const views = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
    StartProcess, CloseProcess,
    AttachWindow, GetActiveWindow, CloseWindow, HideWindow, ShowWindow, MaximizeWindow, MinimizeWindow, RestoreWindow, ResizeWindow, MoveWindow,
}

export default function Dialog({ control, root = false }: {control: Base, root?: boolean}) {
    const type = control.constructor.name, View = views[type as keyof typeof views],
        {icon, index, data} = control, w = control.GetMinWidth(),
        parentErrorMsg = 'One or more children have validation errors or warnings.',
        [collapsed, setCollapsed] = useState(control.collapsed),
        [width, setWidth] = useState(!control.collapsed ? w : undefined),
        [title, setTitle] = useState(control.title),
        [error, setError] = useState(control.error || (control.errorChild ? parentErrorMsg : null)),
        [editTitle, setEditTitle] = useState(false)

    const [rendering, setRendering] = useState(0)
    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().control.rendering)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [control, rendering])

    const resetLayout = () => {
        setCollapsed(control.collapsed)
        setWidth(!control.collapsed ? w : undefined)
        setTitle(control.title)
        setError(control.error || (control.errorChild ? parentErrorMsg : null))
    }

    const onDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        if (store.getState().drag.source) return
        setDragStart(e, DIALOG, index)
    }

    const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        setDragEnd(e)
    }

    const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        control.UpdateTitle(e.target.value)
        resetLayout()
    }

    const onToggleCollapse = () => {
        control.ToggleCollapse()
        resetLayout()
    }

    const onDelete = () => {
        control.Remove()
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${data === false ? 'empty' : ''}`}
            data-dialog={index}
            draggable={!root}
            style={{minWidth: root && data.activities.length ? 'auto' : width}}
            onDragStart={e => !root && onDragStart(e)}
            onDragEnd={e => !root && onDragEnd(e)}
        >
            <div className="dialog-header">
                <div className="dialog-title" title={`Type:   ${type}\nName: ${title}`}>
                    <div className="dialog-icon">
                        <img src={icon} className="icon" alt="Dialog" />
                    </div>
                    {
                        editTitle ?
                        <input type="text" className="form-control px-0"
                            autoFocus={true}
                            value={title} onChange={onTitleChange}
                            onBlur={() => setEditTitle(false)}
                        />
                        :
                        <span onClick={() => setEditTitle(true)}>{ title }&nbsp;</span>
                    }
                </div>
                <div className="dialog-toolbox">
                    {
                        error &&
                        <span className="dialog-icon">
                            <img src={IconFailure} className="icon" alt="Failure" title={error} />
                        </span>
                    }
                    {
                        data !== false && !root &&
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