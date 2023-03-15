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
// import store from '../../../store'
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
        View = views[name], w = getDialogWidth(name)
    const [collapsed, setCollapsed] = useState(control.collapsed),
        [width, setWidth] = useState(!control.collapsed && w)

    useEffect(() => {
        resizeLayout()
        // eslint-disable-next-line
    }, [control])

    const resizeLayout = () => {
        setCollapsed(control.collapsed)
        setWidth(!control.collapsed && w)
    }

    const onDragStart = e => {
        // e.dataTransfer.setData('control', name)
        // e.dataTransfer.effectAllowed = 'copy'
        // store.dispatch({
        //     type: 'drag/Start',
        //     payload: 'dialog'
        // })
    }

    const onDragEnd = e => {
        // e.dataTransfer.clearData('control')
        // e.dataTransfer.effectAllowed = 'none'
        // e.dataTransfer.dropEffect = 'none'
        // store.dispatch({
        //     type: 'drag/End'
        // })
    }

    const toggleCollapse = () => {
        control.toggleCollapse()
        resizeLayout()
    }

    const onChildChange = child => {
        if (root) setWidth(child ? 'auto' : null)
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${control.data === false ? 'empty' : ''}`}
            draggable={!root}
            style={{minWidth: width}}
            onDragStart={e => !root && onDragStart(e)}
            onDragEnd={e => !root && onDragEnd(e)}
        >
            <div className="dialog-header">
                <div className="dialog-title">
                    <img src={control.icon} className="icon" alt="Sequence" />
                    { control.title }
                </div>
                <div className="dialog-toolbox">
                    {
                        control.error &&
                        <img src={IconFailure} className="icon" alt="Failure" title={control.error} />
                    }
                    {
                        control.data !== false && !root &&
                        <span className="dialog-tool" title={collapsed ? 'Expand' : 'Collapse'}
                            onClick={toggleCollapse}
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