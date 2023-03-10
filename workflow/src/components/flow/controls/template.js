import React from 'react'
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

export default ({ control }) => {
    const type = control.name,
        Component = components[type]

    return (
        <div className="control">
            <div className="control-header">
                {/* <img src={icon} alt="Sequence" /> */}
                <span className="control-title">
                    { type }
                </span>
            </div>
            <div className="control-body">
                <Component />
            </div>
        </div>
    )
}