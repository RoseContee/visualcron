import React, { useState } from 'react'
import BlockArea from '../../components/block-area'

export default function App({ type, name, activity, active, onActivate, onUpdateName, onAddActivity }) {
    return (
        <>
            <div className={
                active ? `border border-bottom-0 mb-1 ${!['Try', 'Finally'].includes(type) ? 'border-top-0' : ''}`
                : ''
            }>
                <div className="d-flex align-items-center justify-content-between"
                    onClick={() => !active && onActivate()}
                >
                    <span className={['Try', 'Finally'].includes(type) ? 'text-dark fw-bold' : ''}
                        title={!['Try', 'Finally'].includes(type) ? type : ''}
                    >
                        { type.split('.').pop() }
                    </span>
                    {
                        active ?
                        !['Try', 'Finally'].includes(type) &&
                        <input type="text" className="exception-control mt-1"
                            value={name} onChange={({ target: { value } }) => onUpdateName(value)}
                        />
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