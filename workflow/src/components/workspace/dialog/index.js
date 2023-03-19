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
import { getDialogWidth } from '../../../lib/utils'

import IconFailure from '../../../assets/images/icons/failure.png'

const views = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
}

export default function App({ control, root }) {
    const name = control.constructor.name,
        View = views[name],
        w = getDialogWidth(name),
        parentErrorMsg = 'One or more children have validation errors or warnings.'
    const [collapsed, setCollapsed] = useState(control.collapsed),
        [width, setWidth] = useState(!control.collapsed && w),
        [title, setTitle] = useState(control.title),
        [editTitle, setEditTitle] = useState(false),
        [error, setError] = useState(control.error || (control.errorChild ? parentErrorMsg : null))

    useEffect(() => {
        resizeLayout()
        setTitle(control.title)
        setError(control.error || (control.errorChild ? parentErrorMsg : null))
        // eslint-disable-next-line
    }, [control.collapsed, control.title, control.error, control.errorChild])

    const resizeLayout = () => {
        setCollapsed(control.collapsed)
        setWidth(!control.collapsed && w)
    }

    const onDragStart = e => {
        store.dispatch({
            type: 'drag/Start',
            payload: 'dialog'
        })
        e.dataTransfer.setData('dragging', control.index)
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
        const title = e.target.value
        control.UpdateTitle(title)
        setTitle(title)
    }

    const onToggleCollapse = () => {
        control.ToggleCollapse()
        resizeLayout()
    }

    const onChildChange = child => {
        if (root) setWidth(child ? 'auto' : null)
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${control.data === false ? 'empty' : ''}`}
            dialog={control.index}
            draggable={!root}
            style={{minWidth: width}}
            onDragStart={e => !root && onDragStart(e)}
            onDragEnd={e => !root && onDragEnd(e)}
        >
            <div className="dialog-header">
                <div className="dialog-title" title={`Type:   ${name}\nName: ${title}`}>
                    <img src={control.icon} className="icon" alt="Sequence" />
                    {
                        editTitle ?
                        <input type="text" className="form-control"
                            autoFocus={true}
                            value={title} onChange={onTitleChange}
                            onBlur={() => setEditTitle(false)}
                        />
                        :
                        <span onClick={() => setEditTitle(true)}>{ title }</span>
                    }
                </div>
                <div className="dialog-toolbox">
                    {
                        error &&
                        <img src={IconFailure} className="icon" alt="Failure" title={error} />
                    }
                    {
                        control.data !== false && !root &&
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
                    collapsed && control.data ?
                    <p className="text-center m-0">This is the collapsed view</p>
                    :
                    <View data={control.data} onChildChange={onChildChange} />
                }
            </div>
        </div>
    )
}