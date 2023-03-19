import React from 'react'
import BlockArea from '../../components/block-area'

import IconVariables from '../../../../../assets/images/icons/variables.png'

export default function App({ type, name, activity, active, onActivate, onUpdateName, onAddActivity }) {
    return (
        <>
            <div className={
                active ? `border border-bottom-0 mb-1 ${!['Try', 'Finally'].includes(type) ? 'border-top-0' : ''}`
                : ''
            }>
                <div className={`d-flex align-items-center justify-content-between ${active ? 'pt-1' : ''}`}
                    onClick={() => !active && onActivate && onActivate()}
                >
                    <span className={['Try', 'Finally'].includes(type) ? 'fw-bold' : ''}
                        title={!['Try', 'Finally'].includes(type) ? type : ''}
                    >
                        { type.split('.').pop() }
                    </span>
                    {
                        active ?
                        !['Try', 'Finally'].includes(type) &&
                        <div className="">
                            <div className="input-group">
                                <input type="text" className="form-control"
                                    value={name}
                                    onChange={e => onUpdateName && onUpdateName(e.target.value)}
                                />
                                <div className="input-group-text form-button ms-1">
                                    <img src={IconVariables} className="icon" alt="Variables" />
                                </div>
                            </div>
                        </div>
                        :
                        <span className="text-holder" title="Add an activity">
                            Add an activity
                        </span>
                    }
                </div>
                {
                    active &&
                    <BlockArea className="py-5"
                        activity={activity} onAdd={onAddActivity}
                    />
                }
            </div>
            {
                type !== 'Finally' &&
                <hr className="my-0" />
            }
        </>
    )
}