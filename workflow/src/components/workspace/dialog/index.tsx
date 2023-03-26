import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'

import { If, Switch } from './views/conditions'
import { TryCatch, Rethrow, Throw } from './views/error-handlings'
import { While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop } from './views/loops'
import { Assign, Sequence, Wait } from './views/other'
import { StartProcess, CloseProcess } from './views/processes'
import { AttachWindow, GetActiveWindow, CloseWindow, HideWindow, ShowWindow, MaximizeWindow, MinimizeWindow, RestoreWindow, ResizeWindow, MoveWindow } from './views/windows'
import { SendText } from './views/text'
import { TakeScreenshot } from './views/image'
import { Invoke, SetValue, GetValue, SelectionState, ExpandCollapse, SetFocus } from './views/controls'
import { Click, DoubleClick, MouseMove, MouseKey } from './views/mouse'

import store from '../../../store'
import { BaseClass } from '../../../lib/control'
import { DIALOG } from '../../../lib/constants'
import { setDragStart, setDragEnd } from '../../../lib/utils'

import IconFailure from '../../../assets/images/icons/failure.png'

interface Props {
    control: BaseClass,
    root?: boolean
}

const views = {
    If, Switch,
    TryCatch, Rethrow, Throw,
    While, DoWhile, For, ForEach, Flow, Label, GoTo, EndLoop, ContinueLoop,
    Assign, Sequence, Wait,
    StartProcess, CloseProcess,
    AttachWindow, GetActiveWindow, CloseWindow, HideWindow, ShowWindow,
        MaximizeWindow, MinimizeWindow, RestoreWindow, ResizeWindow, MoveWindow,
    SendText,
    TakeScreenshot,
    Invoke, SetValue, GetValue, SelectionState, ExpandCollapse, SetFocus,
    Click, DoubleClick, MouseMove, MouseKey,
}

const Dialog: FC<Props> = ({ control, root = false }: Props): ReactElement => {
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
        setDragStart(e, DIALOG, index.toString())
    }

    const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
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
export default Dialog