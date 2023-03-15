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

const isEmpty = dialog => {
    return ['Rethrow', 'Throw'].includes(dialog)
}

const isNoBody = dialog => {
    return ['Rethrow', 'Throw', 'EndLoop', 'ContinueLoop'].includes(dialog)
}

export default function App({ data, draggable = true, collapsable = true }) {
    const name = data.constructor.name, View = views[name]
    const [collapsed, setCollapsed] = useState(data.collapsed),
        [empty, setEmpty] = useState(isEmpty(name)),
        [noBody, setNoBody] = useState(isNoBody(name)),
        [width, setWidth] = useState(data.width)
    
    useEffect(() => {
        resetState()
    }, [data])

    const resetState = () => {
        setCollapsed(data.collapsed)
        setEmpty(isEmpty(name))
        setNoBody(isNoBody(name))
        setWidth(data.width)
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
        data.toggleCollapse()
        resetState()
    }

    const onResize = w => {
        setWidth(w + 8 + 2) //2 = border width
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${empty ? 'empty' : ''}`}
            draggable={draggable}
            style={{minWidth: width}}
            onDragStart={e => draggable && onDragStart(e)}
            onDragEnd={e => draggable && onDragEnd(e)}
        >
            <div className="dialog-header">
                <div className="dialog-title">
                    <img src={data.icon} className="icon" alt="Sequence" />
                    { data.title }
                </div>
                <div className="dialog-toolbox">
                    {
                        data.error &&
                        <img src={IconFailure} className="icon" alt={data.error} />
                    }
                    {
                        !empty && collapsable &&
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
                    collapsed && !noBody ?
                    <p className="text-center m-0">This is the collapsed view</p>
                    :
                    <View data={data} onResize={onResize} />
                }
            </div>
        </div>
    )
}