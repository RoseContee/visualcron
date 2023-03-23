import React, { useState } from 'react'
import BlockArea from '../../components/block-area'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({
    control, type, name, activity, active,
    onActivate, onUpdateName, onAddActivity
}) {
    const [exceptionName, setExceptionName] = useState(name)

    const onExceptionNameChange = e => {
        const name = e.target.value
        setExceptionName(name)
        if (onUpdateName) onUpdateName(name)
    }

    return (
        <div className={!active ? 'border-bottom' : ''}>
            <div className={`d-flex align-items-center justify-content-between ${active ? 'my-1' : ''}`}
                onClick={() => !active && onActivate && onActivate()}
            >
                <span className={['Try', 'Finally'].includes(type) ? 'fw-bold' : ''}
                    title={!['Try', 'Finally'].includes(type) ? type : ''}
                >
                    { type.split('.').pop() }
                </span>
                {
                    active ?
                    <div>
                        {
                            !['Try', 'Finally'].includes(type) &&
                            <div className="input-group">
                                <input type="text" className="form-control"
                                    value={exceptionName} onChange={onExceptionNameChange}
                                />
                                <div className="input-group-text form-button ms-1">
                                    <img src={IconVariables} className="icon" alt="Variables" />
                                </div>
                            </div>
                        }
                    </div>
                    :
                    <span className="text-link" title="Add an activity">
                        Add an activity
                    </span>
                }
            </div>
            {
                active &&
                <BlockArea control={control}
                    activity={activity}
                    onAdd={onAddActivity}
                />
            }
        </div>
    )
}