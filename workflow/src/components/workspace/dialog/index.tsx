import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'
import DialogComponents from './views'

import store from '../../../store'
import { Base, IControlType, IOtherSequenceData } from '../../../lib/control'
import { DIALOG } from '../../../lib/constants'
import { setDragStart, setDragEnd } from '../../../lib/utils'

import IconFailure from '../../../assets/icons/failure.png'

interface Props {
    control: Base,
    root?: boolean
}

const Dialog: FC<Props> = ({ control, root }: Props): ReactElement => {
    const type: IControlType = control.constructor.name as IControlType,
        View = DialogComponents[type as keyof typeof DialogComponents],
        {icon, index, width: w, showTooltip, emptyBody, data} = control,
        parentErrorMsg = 'One or more children have validation errors or warnings.',
        [collapsed, setCollapsed] = useState(control.collapsed),
        [title, setTitle] = useState(control.title),
        [error, setError] = useState(control.error || (control.errorChild ? parentErrorMsg : null)),
        [editTitle, setEditTitle] = useState(false),
        [rendering, setRendering] = useState(0)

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
        setTitle(control.title)
        setError(control.error || (control.errorChild ? parentErrorMsg : null))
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
            data-dialog={index} draggable={!root}
            onDragStart={onDragStart} onDragEnd={onDragEnd}
        >
            <div className="dialog-header">
                <div className="dialog-title"
                    title={
                        showTooltip ?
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
                        <span className="dialog-icon">
                            <img src={IconFailure} className="icon" alt="Failure" title={error} />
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