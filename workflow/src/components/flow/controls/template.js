import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown } from '@fortawesome/free-solid-svg-icons'
import If from './conditions/if'
import Switch from './conditions/switch'
import TryCatch from './error-handlings/try-catch'
import Rethrow from './error-handlings/rethrow'
import Throw from './error-handlings/throw'
import While from './loops/while'
import DoWhile from './loops/do-while'
import For from './loops/for'
import ForEach from './loops/for-each'
import Flow from './loops/flow'
import Label from './loops/label'
import GoTo from './loops/go-to'
import EndLoop from './loops/end-loop'
import ContinueLoop from './loops/continue-loop'
import Assign from './other/assign'
import Sequence from './other/sequence'
import Wait from './other/wait'

const components = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
}

export default function App({ control, disableDraggable }) {
    const type = control.constructor.name,
        Component = components[type]
    const [collapsed, setCollapsed] = useState(control.collapsed)

    const toggleCollapse = () => {
        setCollapsed(control.collapsed = !control.collapsed)
    }

    return (
        <div className={`control ${collapsed ? 'collapsed' : ''}`} draggable={!disableDraggable}
            style={!collapsed && control.width ? {minWidth: control.width} : {}}
        >
            <div className={`control-header ${control.noBody ? 'border-bottom-0' : ''}`}>
                <div className="control-title">
                    <img src={control.icon} alt="Sequence" />
                    { control.title }
                </div>
                <div className="control-toolbox">
                    {
                        !control.hideCollapse &&
                        <span className="control-tool" onClick={toggleCollapse} title="Collapse">
                            <FontAwesomeIcon icon={collapsed ? faAnglesDown : faAnglesUp} />
                        </span>
                    }
                </div>
            </div>
            {
                !control.noBody &&
                <div className="control-body">
                    <Component control={control} collapsed={collapsed} />
                </div>
            }
        </div>
    )
}