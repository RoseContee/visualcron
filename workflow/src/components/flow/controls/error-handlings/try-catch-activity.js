import React, { useRef, useState } from 'react'
import DropActivity from '../drop-activity'

export default function App({ which, active, onActivate }) {
    return (
        <div className={active ? `border border-bottom-0 mb-1` : ''}>
            <div className="d-flex justify-content-between" onClick={() => !active && onActivate()}>
                <span className="fw-bold text-dark">{ which }</span>
                {
                    !active &&
                    <span className="text-holder">Add an activity</span>
                }
            </div>
            {
                active &&
                <DropActivity hover={false} label={true} className="py-4" />
            }
        </div>
    )
}