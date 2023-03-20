import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown } from '@fortawesome/free-solid-svg-icons'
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
import store from '../../../store'

import IconFailure from '../../../assets/images/icons/failure.png'

const views = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
}

export default function App({ control, root }) {
    const type = control.constructor.name, View = views[type],
        {icon, index, data} = control, w = control.GetMinWidth(),
        parentErrorMsg = 'One or more children have validation errors or warnings.'
    const [rendering, setRendering] = useState(0),
        [collapsed, setCollapsed] = useState(control.collapsed),
        [width, setWidth] = useState(!control.collapsed && w),
        [title, setTitle] = useState(control.title),
        [error, setError] = useState(control.error || (control.errorChild ? parentErrorMsg : null)),
        [editTitle, setEditTitle] = useState(false)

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
        setWidth(!control.collapsed && w)
        setTitle(control.title)
        setError(control.error || (control.errorChild ? parentErrorMsg : null))
    }

    const onDragStart = e => {
        store.dispatch({
            type: 'drag/Start',
            payload: 'dialog'
        })
        e.dataTransfer.setData('dragging', index)
        e.dataTransfer.effectAllowed = 'copy'
    }

    const onDragEnd = e => {
        store.dispatch({
            type: 'drag/End'
        })
        e.dataTransfer.clearData('dragging')
        e.dataTransfer.effectAllowed = 'none'
        e.dataTransfer.dropEffect = 'none'
    }

    const onTitleChange = e => {
        control.UpdateTitle(e.target.value)
        resetLayout()
    }

    const onToggleCollapse = () => {
        control.ToggleCollapse()
        resetLayout()
    }

    const onChildChange = child => {
        if (root) setWidth(child ? 'auto' : null)
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${data === false ? 'empty' : ''}`}
            dialog={index}
            draggable={!root}
            style={{minWidth: width}}
            onDragStart={e => !root && onDragStart(e)}
            onDragEnd={e => !root && onDragEnd(e)}
        >
            <div className="dialog-header">
                <div className="dialog-title" title={`Type:   ${type}\nName: ${title}`}>
                    <img src={icon} className="icon" alt="Sequence" />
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
                        <img src={IconFailure} className="icon" alt="Failure" title={error} />
                    }
                    {
                        data !== false && !root &&
                        <span className="dialog-tool" title={collapsed ? 'Expand' : 'Collapse'}
                            onClick={onToggleCollapse}
                        >
                            <FontAwesomeIcon icon={collapsed ? faAnglesDown : faAnglesUp} />
                        </span>
                    }
                </div>
            </div>
            <div className="dialog-body">
                {
                    collapsed && data ?
                    <p className="text-center m-0">This is the collapsed view</p>
                    :
                    <View data={data} onChildChange={onChildChange} />
                }
            </div>
        </div>
    )
}